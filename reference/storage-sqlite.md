# SQLite: хранение истории и дедупликация

Этот раздел помогает хранить карточки и снимки так, чтобы повторный прогон не плодил дубли, а отчёт «что изменилось» считался одним запросом.

## Когда применять

- Нужна история цен, наличия или статусов, а не только последнее состояние.
- Данных десятки тысяч строк, писатель один.
- Нужен один файл, который легко скопировать и передать клиенту.
- Нужен отчёт «что изменилось за период» без выгрузки всего в Python.

## Когда не применять

- Несколько процессов пишут одновременно и спорят за файл. Берите Postgres.
- База лежит на NFS или SMB. WAL (журнал упреждающей записи) там не работает.
- Нужны права на уровне строк, репликация или сетевой доступ. Это не задача SQLite.
- Данные не переживут потерю файла, а бэкапа нет. Сначала бэкап, потом схема.

## Как работает

### 1. Версии

Возможности появились в разное время. Проверьте свою версию до того, как обещать клиенту фичу.

| Возможность | Минимум | Источник |
|---|---|---|
| `INSERT … ON CONFLICT … DO UPDATE` с target | 3.24.0 (2018-06-04) | SQLite, UPSERT |
| Несколько `ON CONFLICT` или `DO UPDATE` без target | 3.35.0 (2021-03-12) | SQLite, UPSERT |
| Оконные функции, включая `LAG` | 3.25.0 (2018-09-15) | SQLite, window functions |
| WAL-режим | 3.7.0 (2010-07-21) | SQLite, WAL |
| Чтение WAL-базы только на чтение (если `-wal` и `-shm` уже есть или база immutable) | 3.22.0 (2018-01-22) | SQLite, WAL |
| WAL без WAL-reset bug | **3.51.3 (2026-03-13)**; бэкпорты — 3.44.6 и 3.50.7 | SQLite, WAL |

Версию в Python показывает `sqlite3.sqlite_version`. Это версия библиотеки, а не пакета `sqlite3` из pip. Они разные.

### 2. WAL

`PRAGMA journal_mode = WAL` включает журнал упреждающей записи. Читатели не блокируют писателя, писатель не блокирует читателей.

Ограничений два.

- **Один писатель.** В WAL всё равно один писатель за раз. Это свойство формата, а не настройки.
- **Один хост.** Все процессы должны быть на одной машине. WAL не работает по сетевой ФС.

**WAL-reset bug.** Документация говорит: баг «likely present» в версиях с 3.7.0 по 3.51.2, исправлен в 3.51.3. Слово «likely» в источнике есть. Для прода берите 3.51.3 или новее. Это единственный факт в разделе, который может испортить данные клиента.

### 3. Две таблицы

- `items` — стабильная карточка: источник, внешний id, URL, название.
- `snapshots` — история: ссылка на карточку, время, цена, наличие.

Ключи:

- `UNIQUE (source, external_id)` для карточек. Один товар — одна строка.
- `UNIQUE (item_id, captured_at)` для снимков. Повторный прогон в ту же секунду перезапишет снимок, а не добавит второй.

Уникальный ключ — основа идемпотентности. Без него ретрай создаёт дубль.

### 4. Upsert

`INSERT … ON CONFLICT … DO UPDATE` заменяет связку «SELECT, потом INSERT». Между этими двумя запросами успевает влезть второй прогон.

Пример с target:

```sql
INSERT INTO snapshots (item_id, captured_at, price, in_stock)
VALUES (?, ?, ?, ?)
ON CONFLICT (item_id, captured_at)
DO UPDATE SET
  price = excluded.price,
  in_stock = excluded.in_stock;
```

`excluded` — строка, которую вы пытались вставить. Берёте из неё новые значения.

### 5. `LAG`

Разницу с предыдущим снимком считает оконная функция:

```sql
SELECT
  item_id,
  captured_at,
  price,
  LAG(price) OVER (
    PARTITION BY item_id
    ORDER BY captured_at
  ) AS prev_price
FROM snapshots;
```

`LAG` — встроенная оконная функция. У первой строки группы `prev_price` равен `NULL`. Это нормально: предыдущего снимка нет.

### 6. Индекс

`CREATE INDEX idx_snapshots_item_time ON snapshots (item_id, captured_at DESC)` сильно ускоряет отчёт. Проверьте `EXPLAIN QUERY PLAN` на своих данных: индекс ускоряет чтение, но замедляет вставки.

### 7. Бэкап

Три штатных пути для живой базы:

1. **Online Backup API.** Функция в коде, копирует базу на ходу.
2. **`.backup`.** Обёртка над этим API в CLI: `sqlite3 db ".backup copy.db"`.
3. **`VACUUM INTO`.** Делает вакуумированную копию в отдельный файл.

В Python путь первый: `source.backup(target)`.

Почему не `cp`:

- клиенты, которые пишут, ждут, пока снимется разделяемая блокировка (shared lock);
- при сбое питания во время копирования копия может остаться битой.

Бэкап без проверки восстановления — не бэкап. Проверяйте `PRAGMA integrity_check` и `SELECT count(*)` на копии.

### 8. Ретеншн

История растёт. Решите заранее: хранить всё, удалять старше года или агрегировать до одного снимка в день. Решение фиксируйте в README, иначе через год клиент спросит «а где май?».

## Минимальный рабочий пример

Пример создаёт базу во временном каталоге, дважды вставляет снимок с одним ключом, считает изменение через `LAG` и проверяет копию.

```python
import sqlite3
import tempfile
from pathlib import Path

work = Path(tempfile.mkdtemp())
db = work / "source.db"

con = sqlite3.connect(db)
con.executescript(
    """
    PRAGMA journal_mode = WAL;

    CREATE TABLE items (
      id INTEGER PRIMARY KEY,
      source TEXT NOT NULL,
      external_id TEXT NOT NULL,
      UNIQUE (source, external_id)
    );

    CREATE TABLE snapshots (
      item_id INTEGER NOT NULL REFERENCES items(id),
      captured_at TEXT NOT NULL,
      price NUMERIC NOT NULL,
      UNIQUE (item_id, captured_at)
    );
    """
)

con.execute(
    "INSERT INTO items (source, external_id) VALUES (?, ?) "
    "ON CONFLICT (source, external_id) "
    "DO UPDATE SET external_id = excluded.external_id",
    ("books", "b-1"),
)
item_id = con.execute(
    "SELECT id FROM items WHERE source = ? AND external_id = ?",
    ("books", "b-1"),
).fetchone()[0]

for ts, price in [("2026-12-07", 100.0), ("2026-12-08", 112.0)]:
    con.execute(
        "INSERT INTO snapshots (item_id, captured_at, price) VALUES (?, ?, ?) "
        "ON CONFLICT (item_id, captured_at) DO UPDATE SET price = excluded.price",
        (item_id, ts, price),
    )

# Тот же ключ ещё раз: строка не должна удвоиться.
con.execute(
    "INSERT INTO snapshots (item_id, captured_at, price) VALUES (?, ?, ?) "
    "ON CONFLICT (item_id, captured_at) DO UPDATE SET price = excluded.price",
    (item_id, "2026-12-08", 112.0),
)
con.commit()

rows = con.execute(
    """
    SELECT captured_at, price,
           LAG(price) OVER (PARTITION BY item_id ORDER BY captured_at) AS prev
    FROM snapshots
    ORDER BY captured_at
    """
).fetchall()

print("journal_mode:", con.execute("PRAGMA journal_mode").fetchone()[0])
print("items:", con.execute("SELECT count(*) FROM items").fetchone()[0])
print("snapshots:", con.execute("SELECT count(*) FROM snapshots").fetchone()[0])
for ts, price, prev in rows:
    delta = price - prev if prev is not None else 0.0
    print(f"{ts}: {prev} -> {price} ({delta:+.1f})")

copy = work / "copy.db"
with sqlite3.connect(copy) as backup:
    con.backup(backup)

print("backup integrity:", sqlite3.connect(copy).execute("PRAGMA integrity_check").fetchone()[0])
print("backup rows:", sqlite3.connect(copy).execute("SELECT count(*) FROM snapshots").fetchone()[0])
con.close()
```

Ожидаемый вывод:

```text
journal_mode: wal
items: 1
snapshots: 2
2026-12-07: None -> 100 (+0.0)
2026-12-08: 100 -> 112 (+12.0)
backup integrity: ok
backup rows: 2
```

## Ошибки и ограничения

1. **Хранить только `last_price`.** Симптом: клиент просит «что изменилось», а данных нет. Причина: снимков нет, есть одна карточка.
2. **`INSERT` без уникального ключа.** Симптом: после ретрая две одинаковые строки. Причина: нечем отличить дубль.
3. **Двадцать потоков на запись.** Симптом: `database is locked`. Причина: в SQLite один писатель; нужна очередь или Postgres.
4. **Копирование файла на живой базе.** Симптом: битая копия после сбоя. Причина: `cp` не учитывает блокировки и журнал.
5. **Старая версия SQLite.** Симптом: редкие зависания или `syntax error` на upsert. Причина: WAL-reset bug до 3.51.3 или отсутствие синтаксиса до 3.24.0.

**Не подтверждено.** Какие версии `libsqlite3` стоят в конкретных дистрибутивах Debian и Ubuntu. Документация SQLite этого не описывает; проверяйте `sqlite3.sqlite_version` на своей машине.

## Как проверить

1. `python3 -c "import sqlite3; print(sqlite3.sqlite_version)"` — версия не ниже 3.51.3, если база в WAL.
2. `PRAGMA journal_mode` — возвращает `wal`.
3. `PRAGMA integrity_check` — возвращает `ok`.
4. Запустите пример. Ожидаемый вывод — семь строк из блока выше.
5. Проверьте, что повторный upsert не увеличил `snapshots`.
6. Сделайте копию через `.backup` или `backup()`, откройте её и выполните `SELECT count(*)`.
7. Убедитесь, что каталог с базой не смонтирован по NFS или SMB.

## Источники

| Что | URL | Дата | Пометка |
|---|---|---|---|
| SQLite: UPSERT | https://www.sqlite.org/lang_upsert.html | 08.12.2026 | `[офиц.]` |
| SQLite: оконные функции | https://www.sqlite.org/windowfunctions.html | 08.12.2026 | `[офиц.]` |
| SQLite: WAL | https://www.sqlite.org/wal.html | 08.12.2026 | `[офиц.]` |
| SQLite: Online Backup API | https://www.sqlite.org/backup.html | 08.12.2026 | `[офиц.]` |
| SQLite: CLI, `.backup` | https://www.sqlite.org/cli.html | 08.12.2026 | `[офиц.]` |
| SQLite: транзакции | https://www.sqlite.org/lang_transaction.html | 08.12.2026 | `[офиц.]` |
| Журнал источников C | `research/2026-12-08-sources-C.md` | 08.12.2026 | `[офиц.]`/`[расчёт]` |
