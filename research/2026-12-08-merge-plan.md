# План слияния: 08.12.2026

**Фаза:** 4 из 8 (`PROMPTS.md:153-177`).
**Вход:** `research/2026-12-08-audit-current.md` + `research/2026-12-08-sources-A.md`, `-B.md`, `-C.md`, `-D.md`.
**Режим:** только анализ. Ни один файл курса не редактировался.
**Правило:** каждое решение имеет источник или явную причину. Удаление — только с ID и причиной (`PROMPTS.md:167-171`).

---

## 1. Статусы, решения и сокращения

| Статус | Что значит |
|---|---|
| **подтв.** | Новый источник подтверждает тезис; можно оставить |
| **уточнить** | Суть верна, но формулировка/цифра/условие неполные |
| **опровергнут** | Новый источник противоречит тезису; оставлять нельзя |
| **устарел** | Тезис был верен, но срок/версия/цена сменились |
| **не подтв.** | Официального источника нет; в основной текст не идёт |
| **вне скоупа** | Противоречит `MISSION.md:20-24` |

| Решение | Что значит |
|---|---|
| **оставить** | Не менять |
| **править** | Изменить формулировку/цифру в том же месте |
| **добавить** | Дописать факт, условие или предупреждение |
| **удалить** | Убрать тезис; причина и ID обязательны |
| **отложить** | Уходит в Gaps; в основной текст не попадает |

**Сокращения целевых файлов:**

- `PM` — `reference/pricing-market.md`
- `HTTP` — `reference/http-retries.md`
- `SRC` — `reference/open-data-sources.md`
- `BROWSER` — `reference/browser-playwright.md`
- `SQLITE` — `reference/storage-sqlite.md`
- `TG` — `reference/reports-telegram.md`
- `SCHED` — `reference/scheduling-idempotency.md`
- `DEPLOY` — `reference/deploy-observability.md`
- `LEGAL` — `reference/legal-rf.md`
- `CONTRACT` — `reference/contract-and-acceptance.md`
- `ROBOTS` — `reference/robots-and-tos.md`

**Правила разрешения конфликтов:** первичный источник сильнее вторичного; более свежий — более старого; если конфликт не разрешается — статус «не подтв.», тезис уходит в Gaps; удаление — только с ID и причиной (`PROMPTS.md:167-171`).

---

## 2. Ledger тезисов

### 2.1. Скоуп и стратегия

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M01 | RAG-бот — ниша №1 (`research/2026-12-07-parttime-ai-telegram-niches.md:14`); «куда расти — LLM/эмбеддинги» (`research/2026-12-07-action-plan-parsers-ru.md:152`) | **вне скоупа** | `MISSION.md:21`; аудит C1 | **удалить** из рекомендаций, оставить только в «не входит» | `parttime-ai` / `action-plan` (пометка «вне скоупа») | blocker |
| M02 | Основной трек — парсеры и мониторинг (`research/2026-12-07-action-plan-parsers-ru.md:13`) | **подтв.** | `MISSION.md:1-11`; аудит C1 | **оставить** | — | minor |
| M03 | Сайт публикуется на GitHub Pages (`site/README.md:58-61`) | **уточнить** | `MISSION.md:16`; аудит C9 | **править**: локальный сайт или явное исключение; MISSION не менять | `site/README.md` | major |
| M04 | Нетехнический отчёт советует начинать с аналитики маркетплейсов (`research/2026-12-07-non-coding-freelance-niches-ru.md:227-233`) | **уточнить** | конкурентная рекомендация, аудит C6 | **править**: пометить как альтернативу для другого профиля | `research/2026-12-07-non-coding-freelance-niches-ru.md` | minor |

### 2.2. Цены, сроки, доход

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M05 | Поток «3–5 источников» — 30–60 тыс. ₽ (`research/2026-12-07-action-plan-parsers-ru.md:29`) | **не подтв.** | D-18…D-22: FL.ru 4 активных заказа без бюджета, закрытые 1–18 тыс. ₽; Kwork 500–5 тыс. ₽ (08.12.2026) | **править**: датированный снимок + пометка «прямой чек — оценка» | PM | blocker |
| M06 | Парсеры — 30–90 тыс. ₽ (`research/2026-12-07-programming-parttime-niches-ru.md:15`) | **уточнить** | D-18…D-22; расхождение с M05 | **править**: один диапазон с ярлыками «биржа / прямой» | PM | major |
| M07 | Пилот 5–10 тыс. ₽ (`research/2026-12-07-action-plan-parsers-ru.md:28`, `:189`) против «ниже 30 тыс. бессмысленно» (`research/2026-12-07-parttime-ai-telegram-niches.md:48`) | **опровергнут** как единая цена | D-18…D-22; аудит C4 | **править**: пилот = платная диагностика/вход, а не «цена рынка» | PM + `site/lessons/08` | blocker |
| M08 | Первый мониторинг — 6–10 ч (`research/2026-12-07-action-plan-parsers-ru.md:160`) против 12–20 ч (`research/2026-12-07-parttime-ai-telegram-niches.md:154`) | **опровергнут** | арифметика аудита C3; состав работ `action-plan:123-124` | **править**: 12–20 ч первая сборка, 6–10 ч копия | PM + action plan | major |
| M09 | Прогноз дохода: 60–120 / 150–250; 40–80 / 120–250; 30–70 / 80–150; 10–20 / 60–90 тыс. ₽ (`parttime-ai:24`; `programming:18`; `non-coding:18`; `action-plan:146-148`) | **опровергнут** как единый | аудит C5; `MISSION.md:6` | **править**: один консервативный и один оптимистичный сценарий, оба — «оценка» | PM | major |
| M10 | 510 активных фрилансеров в парсинге (`research/2026-12-07-programming-parttime-niches-ru.md:30`) | **не подтв.** | D-20: 108 072 по всему FL.ru; число в нише не подтверждено | **удалить** | PM | major |
| M11 | «109 ₽ на исполнителя» (`research/2026-12-07-parttime-ai-telegram-niches.md:47`) | **опровергнут** | D-22: 4 878 карточек; 5,05 млн / 46 410 ≈ 109 ₽ **на кворк** | **править**: «на выставленный кворк» | PM | major |
| M12 | 46 410 кворков / 5,05 млн ₽ (`research/2026-12-07-programming-parttime-niches-ru.md:38`) | **уточнить** | D-22: 4 878 карточек в категории «Парсеры» (08.12.2026) | **править**: указать категорию и дату, не смешивать с парсингом | PM | minor |

### 2.3. Источники и демо-проекты

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M13 | hh.ru: «публичный поиск без авторизации, легальный демо-источник» (`reference/portfolio-projects.html:43`) | **опровергнут** | A S07 `https://hh.ru/terms` (08.12.2026): п. 6.1.38 запрещает скрапинг; A S08/S09: API только через приложение и для найма | **удалить** тезис, заменить демо или переписать легенду | SRC + `reference/portfolio-projects.html` + `site/portfolio.html` | blocker |
| M14 | books.toscrape.com: 1000 книг, учебный полигон (`reference/portfolio-projects.html:74`) | **подтв.** | A S11/S12/S14 `https://books.toscrape.com/` (08.12.2026): 1000 / 50×20, «desperately wants to be scraped», `robots.txt` 404 | **оставить**, добавить цитату владельца | SRC + portfolio | minor |
| M15 | Overpass API «легально, с политикой использования» (`reference/portfolio-projects.html:130`) | **опровергнут** | A S17 `https://operations.osmfoundation.org/policies/api/` (08.12.2026): это editing API, не Overpass; A S18: публичный инстанс «community only», коммерческое использование против политики; A S19: ODbL | **править**: свой/коммерческий инстанс + атрибуция ODbL | SRC + portfolio | blocker |
| M16 | ЦБ РФ XML: `windows-1251` (`reference/portfolio-projects.html:157`) | **подтв.** | C C5-S1/S2 `https://www.cbr.ru/scripts/XML_daily.asp` (08.12.2026): 200, `windows-1251`, `Value=54,7620` | **добавить**: запятая, `Nominal`, `VunitRate`, `date_req` | SRC + portfolio | major |
| M17 | hh.ru `per_page` и глубина (`reference/portfolio-projects.html:43`) | **не подтв.** | A S10: только архив 10.07.2019 (`per_page ≤ 100`, глубина ≤ 2000); текущая спека не читается | **отложить** в Gaps; числа не публиковать | SRC | major |
| M18 | «robots.txt — конвенция, а не закон» (`site/lessons/08-scope-and-legal.html:102`; `RESOURCES.md:58`) | **уточнить** | A S15 `https://www.rfc-editor.org/rfc/rfc9309.txt` (08.12.2026): Standards Track, «not a form of access authorization» | **править**: «стандарт IETF, но не закон и не авторизация» | ROBOTS + `site/lessons/08` + `RESOURCES.md` | major |

### 2.4. HTTP и повторы

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M19 | «400/401/403/404 не повторяются; повторяем 429/5xx» (`site/lessons/02-browser-and-limits.html:102-104`) | **опровергнут** как общее правило | A S03/S05 `https://www.rfc-editor.org/rfc/rfc9110.txt`, `rfc6585` (08.12.2026): 408 повторяем, 429 — 4xx, 404 не объявлен постоянным, 403 — не с теми же данными | **править**: таблица по кодам | HTTP + `site/lessons/02` | blocker |
| M20 | `Retry-After` обрабатывается через `ra.isdigit()` (`site/reference.html:74-97`) | **уточнить** | A S02b: формат — HTTP-дата **или** секунды | **править**: парсить оба формата | `site/reference.html` | major |
| M21 | `429` описан в RFC 9110 (неявно) | **уточнить** | A S05: 429 — только RFC 6585 §4; в 9110 нет вхождений | **править**: ссылаться на оба RFC | HTTP | minor |
| M22 | `RETRY = {429, 500, 502, 503, 504}` (`site/reference.html:74`) | **уточнить** | A S04: 501/505 не повторять; 503 — с `Retry-After` | **добавить** комментарий-эвристику | `site/reference.html` | minor |

### 2.5. Браузер и Playwright

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M23 | «`sleep` не нужен в 90% случаев» (`site/lessons/02-browser-and-limits.html:69`) | **не подтв.** | B B-05 `https://playwright.dev/python/docs/api/class-page#page-wait-for-timeout` (08.12.2026): «Never wait for timeout in production» | **править**: цитата вместо «90%» | BROWSER + `site/lessons/02` | major |
| M24 | «Можно дождаться ответа API и забрать JSON» без имени метода (`site/lessons/02-browser-and-limits.html:70`) | **уточнить** | B B-02/B-03/B-13: в Python — `page.expect_response()`, не `wait_for_response()` | **добавить** точное имя и пример | BROWSER + `site/lessons/02` | major |
| M25 | «Один Chromium — сотни МБ памяти; на VPS 1–2 ГБ — 1–2 контекста» (`site/lessons/02-browser-and-limits.html:71`) | **не подтв.** | B B-07: `281M` — это **диск**, не RAM; B B-14: PSS 167–192 МБ на холостой браузер | **править**: убрать цифру как факт, дать методику замера | BROWSER + `site/lessons/02` | major |
| M26 | «Headless легко отличить; антиботы регулярно ловят» (`site/lessons/02-browser-and-limits.html:72`) | **уточнить** | B B-12 `https://developer.mozilla.org/.../Navigator/webdriver` (08.12.2026): свойство истинно при `--headless`; статистики детекта нет | **править**: механизм без процентов | BROWSER + `site/lessons/02` | major |

### 2.6. Хранение и SQLite

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M27 | UPSERT — 3.24, `LAG` — 3.25 (`site/lessons/03-storage-and-dedup.html:71-72`; `site/reference.html:127-164`) | **подтв.** | C C1-S1/S2/S3 `https://www.sqlite.org/lang_upsert.html`, `windowfunctions.html` (08.12.2026) | **добавить** 3.35 для нескольких `ON CONFLICT` | SQLITE + `site/lessons/03` | major |
| M28 | WAL безопасен, достаточно 3.25+ (`site/lessons/03-storage-and-dedup.html:68`) | **уточнить** | C C1-S8 `https://www.sqlite.org/wal.html` (08.12.2026): WAL-reset bug «likely present» до 3.51.3; C C1-S7: не работает на сетевой ФС | **править**: ≥3.51.3, проверка `sqlite3.sqlite_version`, не NFS | SQLITE + `site/lessons/03` + DEPLOY | blocker |
| M29 | Бэкап через `sqlite3 .backup` (`site/lessons/03-storage-and-dedup.html:74`) | **подтв.** | C C1-S9/S10/S11 `https://www.sqlite.org/backup.html` (08.12.2026): Online Backup API, `.backup`, `VACUUM INTO`; `cp` опасен | **добавить** `VACUUM INTO` и проверку восстановления | SQLITE + `site/lessons/03` | major |
| M30 | Семантический дедуп через эмбеддинги (`site/lessons/03-storage-and-dedup.html:104`) | **вне скоупа** | `MISSION.md:21`; аудит C1 | **отложить**: либо убрать, либо пометить как опциональный v2 вне основного трека | `site/lessons/03` | major |

### 2.7. Telegram

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M31 | `sendMessage` — до 4096 символов (`site/lessons/06-reports-and-handover.html:70`; `site/reference.html:212`) | **подтв.** | C C2-S1 `https://core.telegram.org/bots/api` (Wayback 06.12.2026): 1–4096 после entities | **добавить** 50 МБ на файл, 20 МБ `getFile`, 1 сообщение/с, `retry_after` | TG + `site/lessons/06` | major |
| M32 | `text[:4096]` (`site/reference.html:208`) | **опровергнут** | C C2-S1: обрезка ломает entities; для длинного — `sendDocument` | **удалить** обрезку, заменить веткой «сообщение/файл» | `site/reference.html` | blocker |
| M33 | `disable_web_page_preview` (`site/reference.html:209`) | **устарел** | C C2-S12: в текущем `sendMessage` параметра нет, есть `link_preview_options` | **удалить**, заменить на `link_preview_options` | `site/reference.html` | major |
| M34 | Telegram Stars: только `XTR`, пустой `provider_token`, один `prices`, подписка 30 дней / 10 000 Stars (`research/2026-12-07-parttime-ai-telegram-niches.md:243`) | **подтв.** | C C3-S1…S6 `https://core.telegram.org/bots/payments-stars` (Wayback 06.12.2026) | **добавить** раздел «Платежи» | TG | major |
| M35 | Порог платных рассылок — 10 000 Stars | **уточнить** | C C2-S8/S9: Bot API — 10 000, FAQ/ToS — 100 000 + 100 000 MAU; официальные источники расходятся | **отложить** точное число в Gaps; в тексте — «порог изменился, проверяйте перед запуском» | TG | major |
| M36 | Комиссия Stars и 15% за топики в личных чатах | **подтв.** | C C3-S9 `https://telegram.org/tos/bot-developers` (Wayback 29.11.2026): 15% | **добавить** оговорку в экономику | TG | minor |

### 2.8. Расписание и деплой

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M37 | «Пропущенный запуск догоняется один раз» (`site/lessons/04-validation-and-scheduler.html:104`) | **не подтв.** | C C4-S6 `https://apscheduler.readthedocs.io/...` (Wayback 09.11.2026): это `coalesce=True`, не поведение по умолчанию | **править**: включить `coalesce` и `misfire_grace_time` | SCHED + `site/lessons/04` | major |
| M38 | APScheduler в нескольких воркерах (`site/lessons/04-validation-and-scheduler.html:100`) | **подтв.** | C C4-S4/S5: общий job store между процессами не поддерживается | **оставить**, добавить цитату | SCHED | minor |
| M39 | Таймзона cron (`site/lessons/04-validation-and-scheduler.html:103`) | **уточнить** | C C4-S1/S3 `man7.org/.../crontab.5.html` (08.12.2026): `CRON_TZ`, DST-пропуски/дубли | **добавить** DST-риск | SCHED + `site/lessons/04` | major |
| M40 | «`healthcheck` + `restart` = самовосстановление» (`site/lessons/05-deploy-and-observability.html:69-73`) | **уточнить** | C C6-S1/S2 `https://docs.docker.com/...` (08.12.2026): healthcheck — статус, restart — при завершении | **править**: разделить понятия | DEPLOY + `site/lessons/05` | major |
| M41 | Caddy сам делает HTTPS (`site/lessons/05-deploy-and-observability.html:71`) | **уточнить** | C C6-S4 `https://caddyserver.com/docs/automatic-https` (08.12.2026): нужны A/AAAA, 80/443, записываемый `/data` | **добавить** условия | DEPLOY + `site/lessons/05` | minor |

### 2.9. Юридика, налоги, договор

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M42 | «ИП отвечает как юрлицо» — общее правило (`site/lessons/08-scope-and-legal.html:101`) | **уточнить** | D-06/D-10 `https://www.zakonrf.info/koap/13.11/`, `2.4` (08.12.2026): как юрлицо — только ч. 1.1, 8–18; ч. 1–2 — как должностное лицо; ч. 2.1, 3–6 — отдельные санкции | **править**: таблица по частям | LEGAL + `site/lessons/08` | blocker |
| M43 | Штрафы 13.11: 1–6 млн и 6–18 млн (`site/lessons/08-scope-and-legal.html:101`) | **уточнить** | D-06/D-07: таблица ч. 1–18; ч. 8–9 — 405-ФЗ 2019, ч. 10–18 — 420-ФЗ 2024; в ч. 18 минимум 25 млн | **править**: полная таблица + атрибуция | LEGAL + `site/lessons/08` | blocker |
| M44 | «420-ФЗ ввёл штрафы за локализацию» (план D2; `sources-legal:23`) | **опровергнут** | D-07: ч. 8–9 — 405-ФЗ от 02.12.2019; 420-ФЗ — ч. 10–18 | **править** атрибуцию | LEGAL + `research/sources-legal-and-global.md` | major |
| M45 | НПД: «нельзя нанимать работников» (`site/lessons/08-scope-and-legal.html:99`) | **уточнить** | D-13 `https://zakonrf.info/doc-35517666/st4/` (08.12.2026): запрет — работники **по трудовым договорам**; агентские схемы отдельно | **править** формулировку | LEGAL + `site/lessons/08` | major |
| M46 | ГК 1334: «база от 10 000 элементов охраняется» (`site/lessons/08-scope-and-legal.html:103`) | **уточнить** | D-16 `https://www.zakonrf.info/gk/1334/` (08.12.2026): опровержимая презумпция существенных затрат; у «существенной части» нет количественного порога | **править**: презумпция, а не порог охраны | LEGAL + `site/lessons/08` | major |
| M47 | Ответственность ограничена суммой договора (`research/2026-12-07-action-plan-parsers-ru.md:217`) | **подтв.** с оговорками | D-36/D-37 `https://www.zakonrf.info/gk/400/`, `401/` (08.12.2026): в B2B допустимо; при умысле ничтожно; в потребительском — ничтожно | **добавить** оговорки | CONTRACT + `site/lessons/08` | major |
| M48 | «Доступность источника вне контроля» как отказ от ответственности (`action-plan:217`) | **уточнить** | D-37: «сайт упал» — не форс-мажор; нужно распределение риска | **править**: риск-аллокация, а не отказ | CONTRACT | major |
| M49 | «Передача прав после полной оплаты» (`action-plan:217`) | **уточнить** | D-39 `https://www.zakonrf.info/gk/1296/` (08.12.2026): по умолчанию права на заказной результат у заказчика | **добавить** carve-out для переиспользуемого ядра | CONTRACT | blocker |
| M50 | 152-ФЗ: редакция и локализация (`site/lessons/08-scope-and-legal.html:101`) | **подтв.** | D-01…D-03 `http://publication.pravo.gov.ru/document/0001202607260024`; `zakonrf.info/.../18/` (08.12.2026): ред. 26.07.2026, ст. 18 ч. 5 не менялась | **добавить** дату и различие ст. 12 / ст. 18 | LEGAL | minor |
| M51 | НПД: 4/6%, лимит 2,4 млн (`site/lessons/08-scope-and-legal.html:99`) | **подтв.** | D-11…D-14 `http://publication.pravo.gov.ru/document/0001201811270056`; `zakonrf.info/doc-35517666/st10/` (08.12.2026) | **добавить** дату проверки | LEGAL | minor |

### 2.10. Цены LLM

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M52 | YandexGPT Pro 5.1 — 0,80 ₽, Lite — 0,20 ₽ за 1000 токенов (`research/sources-api-and-small-deals.md:38-40`) | **устарел / не подтв.** | D-26: архив 23.02.2026 даёт 0,82 / 0,2033; D-27: на 08.12.2026 капча и 301, свежего снимка нет | **удалить** из рабочих смет; оставить историческую справку; расхождение 0,80/0,82 — в Gaps | PM + `RESOURCES.md` | blocker |
| M53 | Старые тарифы GigaChat (Lite 0,065 и т. д.) (`research/sources-api-and-small-deals.md:92-101`) | **устарел** | D-23/D-24 `https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs` (08.12.2026): новые клиенты — нет; обслуживание до 30.11.2026; эндпоинт до 24.12.2026 | **удалить** из новых проектов | PM | blocker |
| M54 | Цены cloud.ru за 1 млн токенов (`research/sources-api-and-small-deals.md:109-120`) | **подтв.** | D-25 `https://cdn.cloud.ru/docs/legal/tariffs/evolution/future-version/foundation-models.pdf` (08.12.2026, v261127) | **добавить** НДС и предупреждение о единицах 1000 vs 1 млн | PM | major |
| M55 | «LLM — 20–1600 ₽/мес на чек 30 тыс.» (`research/2026-12-07-parttime-ai-telegram-niches.md:106`) | **уточнить** | D-25: GigaChat3-10B — 20 ₽/1 млн; D-26: YandexGPT не подтверждён | **править**: пересчитать по cloud.ru; Yandex — «не подтв.» | PM | major |

### 2.11. Реестр источников и дубли

| ID | Тезис (файл:строка) | Статус | Доказательство (URL, дата) | Решение | Целевой файл | Риск |
|---|---|---|---|---|---|---|
| M56 | `RESOURCES.md` без дат и пометок (`RESOURCES.md:5-59`) | **уточнить** | аудит O9; `PROMPTS.md:43-45` | **добавить** дату и `[офиц.]/[вторичный]` к каждому пункту | `RESOURCES.md` | major |
| M57 | `RESOURCES.md:58` — robots «конвенция» | **уточнить** | A S15: Standards Track | **править** аннотацию | `RESOURCES.md` | minor |
| M58 | `RESOURCES.md:54` — 152-ФЗ только через zakonrf | **уточнить** | D-01/D-02: официальное опубликование + справочник | **добавить** pravo.gov.ru, zakonrf оставить как сверку | `RESOURCES.md` | minor |
| M59 | `RESOURCES.md` и `site/resources.html` расходятся | **опровергнут** как единый список | аудит D2; фактические различия (`RESOURCES.md:50` vs `site/resources.html:78`) | **править**: `RESOURCES.md` — эталон, сайт — производный | оба | major |
| M60 | `reference/portfolio-projects.html` и `site/portfolio.html` дублируются | **опровергнут** как два источника | аудит D1; совпадающие таблицы и текст | **править**: один источник, второй — ссылка/удаление | оба | major |
| M61 | В `reference/` нет тематических `.md` | **не подтв.** (отсутствие) | `PROMPTS.md:25`, `:229`; аудит G9 | **добавить** в фазе 6 по целям PM/HTTP/SRC/BROWSER/SQLITE/TG/SCHED/DEPLOY/LEGAL/CONTRACT/ROBOTS | `reference/` | blocker для фазы 6 |
| M62 | Нет артефактов пилота: демо, скоуп, договор, акт, прайс, лиды | **не подтв.** (отсутствие) | аудит G1–G8; `action-plan:105-113` | **отложить** в отдельный backlog, не текстовое слияние | новые файлы | major |

---

## 3. Удаления: что и почему уходит

Правило `PROMPTS.md:291`: удалённый тезис без строки в coverage = дефект. Здесь фиксируем удаления до coverage-матрицы.

| ID | Что удаляется | Причина |
|---|---|---|
| M01 | RAG/LLM-рекомендации из основного трека | `MISSION.md:21`; аудит C1 |
| M10 | «510 активных фрилансеров в парсинге» | D-20: цифра по всему каталогу, не по нише |
| M13 | «hh.ru — публичный и легальный демо-источник» | A S07/S08/S09: ToS запрещает скрапинг, API ограничен наймом |
| M32 | `text[:4096]` | C C2-S1: молчаливая обрезка ломает entities |
| M33 | `disable_web_page_preview` | C C2-S12: параметра нет в текущей документации |
| M43 | Общее «ИП отвечает как юрлицо» | D-06/D-10: только ч. 1.1, 8–18 |
| M46 | «База от 10 000 элементов охраняется» | D-16: это презумпция затрат, не порог охраны |
| M52 | YandexGPT 0,80/0,20 из рабочих смет | D-26/D-27: не подтверждено на декабрь 2026; расхождение 0,80/0,82 |
| M53 | Старые тарифы GigaChat из новых проектов | D-23/D-24: API закрыт для новых клиентов |
| M37 | «Пропущенный запуск догоняется один раз» как поведение по умолчанию | C C4-S6: это `coalesce=True` |

**Ничего не удаляется «молча»:** каждая строка выше имеет ID и причину. В фазе 6 эти ID должны попасть в coverage-матрицу.

---

## 4. Не подтверждено → Gaps

Эти тезисы не идут в основной текст. Они остаются в разделе «Открытые вопросы» соответствующего reference-файла.

| ID | Вопрос | Почему не решён | Куда |
|---|---|---|---|
| G1 | Цены YandexGPT на декабрь 2026 | D-27: капча и 301, свежий снимок отсутствует | PM |
| G2 | Актуальные `per_page` и лимиты hh.ru | A: только архив 2019; спека не читается | SRC |
| G3 | Единая политика Overpass от OSMF | A S17/S18: политика на уровне инстанса | SRC |
| G4 | Число активных исполнителей в нише парсинга | D-20: 108 072 по всему каталогу; 4 878 — карточки Kwork | PM |
| G5 | Порог платных рассылок Telegram: 10 000 или 100 000 Stars | C C2-S8/S9: Bot API против FAQ/ToS | TG |
| G6 | ПДн в спарсенных публичных ФИО/телефонах | D: нет разъяснения РКН именно про скрапинг | LEGAL |
| G7 | Продажа базы как «перепродажа» для НПД | D: ст. 4 422-ФЗ не даёт однозначного ответа | LEGAL |
| G8 | Публичные ToS books.toscrape | A: только заявление владельца, юридических условий нет | SRC |
| G9 | Количественный порог «существенной части» базы | D-16: в законе нет | LEGAL |
| G10 | WAL-reset bug в дистрибутивах | C: документация SQLite не говорит, какие версии `libsqlite3` в Debian/Ubuntu | SQLITE |
| G11 | Лимиты и атрибуция XML ЦБ РФ | C C5-S4: официальной политики на странице нет | SRC |

---

## 5. План правок по файлам

### 5.1. Сводка

Счётчики ориентировочные: «добавить» — новые абзацы/таблицы/факты, «править» — изменение существующего текста, «удалить» — удаление тезиса/кода.

| Файл | Добавить | Править | Удалить | Порядок | Фаза |
|---|---:|---:|---:|---|---|
| `reference/legal-rf.md` | 7 | 0 | 2 | 1 | 6 |
| `reference/pricing-market.md` | 8 | 0 | 4 | 1 | 6 |
| `reference/contract-and-acceptance.md` | 13 | 0 | 0 | 1 | 6 |
| `reference/http-retries.md` | 5 | 0 | 1 | 2 | 6 |
| `reference/open-data-sources.md` | 6 | 0 | 1 | 2 | 6 |
| `reference/robots-and-tos.md` | 5 | 0 | 1 | 2 | 6 |
| `reference/browser-playwright.md` | 6 | 0 | 1 | 3 | 6 |
| `reference/storage-sqlite.md` | 5 | 0 | 0 | 3 | 6 |
| `reference/reports-telegram.md` | 8 | 0 | 2 | 3 | 6 |
| `reference/scheduling-idempotency.md` | 5 | 0 | 1 | 4 | 6 |
| `reference/deploy-observability.md` | 4 | 0 | 0 | 4 | 6 |
| `RESOURCES.md` | 10 | 8 | 0 | 1 | 5 |
| `site/resources.html` | 0 | 5 | 0 | 1 | 5 |
| `site/lessons/08-scope-and-legal.html` | 1 | 3 | 0 | 1 | 5 |
| `site/lessons/02-browser-and-limits.html` | 0 | 4 | 1 | 2 | 5 |
| `site/lessons/03-storage-and-dedup.html` | 1 | 3 | 0 | 2 | 5 |
| `site/lessons/04-validation-and-scheduler.html` | 1 | 2 | 0 | 3 | 5 |
| `site/lessons/05-deploy-and-observability.html` | 1 | 2 | 0 | 3 | 5 |
| `site/lessons/06-reports-and-handover.html` | 0 | 2 | 0 | 3 | 5 |
| `site/reference.html` | 0 | 3 | 0 | 2 | 5 |
| `site/portfolio.html` + `reference/portfolio-projects.html` | 0 | 3 | 1 | 2 | 5 |
| `site/README.md` | 0 | 1 | 0 | 1 | 5 |

### 5.2. Порядок применения

**Фаза 5 — существующие файлы, минимальные правки:**

1. **Юридика и цены (blockers).** `RESOURCES.md`, `site/resources.html`, `site/lessons/08`. Сначала убрать общие «ИП как юрлицо», старые цены YandexGPT и GigaChat, затем добавить датированные таблицы.
2. **Демо и источники.** `site/portfolio.html`, `reference/portfolio-projects.html`: убрать hh.ru как «легальный», переписать Overpass, усилить books.toscrape, добавить ловушки ЦБ.
3. **Код и лимиты.** `site/lessons/02`, `site/lessons/03`, `site/reference.html`, `site/lessons/06`: `Retry-After`, `expect_response`, SQLite 3.51.3, Telegram 4096/50 МБ, `text[:4096]`, `disable_web_page_preview`.
4. **Расписание и деплой.** `site/lessons/04`, `site/lessons/05`: `coalesce`, DST, `healthcheck` vs `restart`, условия Caddy.
5. **Публичность.** `site/README.md`: решить R2 — локальный сайт или явное исключение.

**Фаза 6 — переписывание `reference/` по одному разделу:**

1. `PM`, `LEGAL`, `CONTRACT` — потому что они меняют цифры и обещания.
2. `HTTP`, `SRC`, `ROBOTS` — потому что они меняют правила доступа и повторов.
3. `BROWSER`, `SQLITE`, `TG` — потому что они меняют код и лимиты.
4. `SCHED`, `DEPLOY` — потому что они меняют эксплуатацию.

**Правило фазы 5:** не переписывать `reference/` целиком — это фаза 6 (`PROMPTS.md:199`). В фазе 5 только точечные правки существующих `site/`, `RESOURCES.md`, портфолио и перекрёстных ссылок.

### 5.3. Что не входит в это слияние

- Создание демо-репозитория, шаблона скоупа, договора, акта, прайса и таблицы лидов — это G1–G8 и отдельный backlog, а не текстовое слияние.
- Новые исследования (RAG, ML, фронтенд, DevOps 24/7) — вне `MISSION.md:20-24`.
- Переписывание `MISSION.md` — запрещено `PROMPTS.md:46`.

---

## 6. Проверка приёмки фазы 4

| Критерий (`PROMPTS.md:177`) | Статус |
|---|---|
| У каждого решения есть источник или явная причина | да: 62 ID, у каждого source-ID/строка или причина |
| Нет пункта «переписать всё» | да: правки разбиты по файлам и приоритетам |
| Конфликты разрешены по правилам | да: первичный > вторичный, свежий > старый; нерешённое — в Gaps |
| Удаления с ID и причиной | да: раздел 3, 10 удалений |
| Ничего не отредактировано | да: создан только этот файл |

**Следующий шаг по плану:** фаза 5 — применить раздел 5 к существующим файлам. По `PROMPTS.md:4` нужна приёмка этого плана.
