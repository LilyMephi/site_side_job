# Playwright: браузер для динамических страниц

Этот раздел помогает понять, когда браузер нужен, как забрать JSON без парсинга DOM и почему «headless = незаметный» — плохая ставка.

## Когда применять

- Данные появляются только после выполнения JavaScript.
- В Network нет JSON-эндпоинта, который можно вызвать напрямую.
- Нужно повторить действие пользователя: клик, скролл, ввод.
- Нужно проверить, как страница выглядит в реальном браузере.

## Когда не применять

- В Network уже есть JSON-эндпоинт. Берите `httpx`, а не браузер.
- Данные лежат в исходном HTML или JSON-LD. Браузер не нужен.
- Нужно собрать тысячи страниц на слабом VPS. Браузер съест память и время.
- Сайт запрещает автоматический доступ. Браузер не отменяет ToS.

## Как работает

### 1. Иерархия

`browser` → `context` → `page`.

**Browser** — процесс Chromium. **Context** — изолированная сессия с cookies и storage. **Page** — вкладка.

Контекст переиспользуется для десятков страниц. Документация называет контексты быстрыми и дешёвыми в создании. Это не значит «бесплатными».

### 2. Когда браузер оправдан

Порядок проверки:

1. Откройте DevTools → Network → Fetch/XHR.
2. Найдите JSON, который рисует страницу.
3. Проверьте, можно ли вызвать его напрямую.
4. Проверьте, есть ли JSON-LD или встроенные данные.
5. Только потом берите Playwright.

Если JSON-эндпоинт есть, браузер добавляет память, время и хрупкость без пользы.

### 3. Actionability

**Actionability** — набор проверок перед действием. Playwright ждёт, пока элемент станет видимым, стабильным, получит события, будет включён и не инертен.

Если проверки не прошли за таймаут, действие падает с `TimeoutError`. Поэтому `sleep(5)` не нужен: он делает код медленным и всё равно ненадёжным.

Документация прямо говорит: «Never wait for timeout in production». `wait_until="networkidle"` тоже помечен как DISCOURAGED.

### 4. Перехват сети

В Python ответ ждут через `page.expect_response()`. Метода `wait_for_response` в Python нет; не придумывайте его по якорю документации.

Схема:

1. Подпишитесь на ответ.
2. Выполните действие, которое вызывает запрос.
3. Получите `response`.
4. Разберите `response.json()`.

`response.json()` бросает исключение, если тело не JSON. Это нормально: ошибку надо поймать, а не игнорировать.

### 5. Память

Официальной цифры про оперативную память Chromium нет. На `playwright.dev` есть только цифра про диск: около 281 МБ на Chromium.

Локальный замер на холостой странице дал ~170–190 МБ PSS. **PSS** (proportional set size) — доля процесса с учётом разделяемых страниц. **RSS** (resident set size) суммирует их целиком и завышает итог. Мерьте PSS.

Chromium — это несколько процессов: браузер, GPU и рендерер на вкладку. Поэтому память растёт не линейно от числа страниц, а от числа живых вкладок.

Контексты дешевле браузера, но не бесплатны. В Docker документация рекомендует `--ipc=host`, иначе Chromium может упасть из-за нехватки памяти.

### 6. Детект

В Chrome `navigator.webdriver` истинно при `--headless`, `--enable-automation` или `--remote-debugging-port=0`.

Поэтому «headless = незаметный» неверно как минимум для этого признака. Насколько эффективен детект в целом — официально не документировано. Не утверждайте проценты и «регулярность».

### 7. Юридическая рамка

Браузер не отменяет `robots.txt` и ToS. Если сайт запрещает автоматический доступ, техническая возможность не делает сбор законным.

## Минимальный рабочий пример

Пример поднимает локальный сервер, открывает страницу в Playwright и забирает JSON через `expect_response`. Внешние сайты не нужны.

Предусловия: `pip install playwright` и браузер. Либо `playwright install chromium` и `launch()` без канала, либо установленный Google Chrome и `channel="chrome"`, как ниже. `playwright install chromium` не заменяет Google Chrome для `channel="chrome"`.

```python
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

from playwright.sync_api import sync_playwright

PAGE = """<!doctype html><html><body>
<button id="load" onclick="fetch('/api/items').then(r => r.json()).then(d => {
  document.getElementById('out').textContent = 'total=' + d.total;
})">Загрузить</button>
<div id="out"></div></body></html>""".encode()


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/api/items":
            body = json.dumps({"total": 3, "items": ["a", "b", "c"]}).encode()
            ctype = "application/json"
        else:
            body = PAGE
            ctype = "text/html; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


server = HTTPServer(("127.0.0.1", 0), Handler)
port = server.server_address[1]
threading.Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.goto(f"http://127.0.0.1:{port}/")
    with page.expect_response("**/api/items") as info:
        page.get_by_role("button", name="Загрузить").click()
    response = info.value
    print("status:", response.status)
    print("json:", response.json())
    print("text:", page.locator("#out").inner_text())
    browser.close()

server.shutdown()
```

Ожидаемый вывод:

```text
status: 200
json: {'total': 3, 'items': ['a', 'b', 'c']}
text: total=3
```

## Ошибки и ограничения

1. **`sleep(5)` вместо ожидания условия.** Симптом: на быстрой машине работает, на VPS падает. Причина: нет привязки к событию.
2. **Новый браузер на каждую страницу.** Симптом: память течёт, прогон замедляется. Причина: контекст надо переиспользовать.
3. **`wait_for_response` в Python.** Симптом: `AttributeError`. Причина: метода нет, есть `expect_response`.
4. **`networkidle` как замена `sleep`.** Симптом: нестабильные тесты. Причина: документация помечает его DISCOURAGED.
5. **«Сотни МБ RAM» как факт.** Симптом: неверная оценка VPS. Причина: официальной цифры нет, нужен замер PSS.
6. **Не закрыть браузер.** Симптом: процессы Chromium копятся и съедают память. Причина: нет `browser.close()` или контекстного менеджера.

**Не подтверждено:** точная память на реальных сайтах, поведение bundled Chromium и headless shell, доля детекта headless.

## Как проверить

1. Запустите пример. Ожидаемый вывод — три строки из блока выше.
2. Проверьте, что `expect_response` оборачивает действие, а не наоборот.
3. Проверьте, что `response.json()` вызывается после получения ответа.
4. Замерьте PSS на своём VPS: `grep Pss /proc/<pid>/smaps_rollup` или `about:memory` в браузере.
5. Проверьте `navigator.webdriver` в своей конфигурации.
6. Проверьте `robots.txt` и ToS до запуска.
7. Проверьте, что в Network нет JSON, прежде чем тащить браузер.

## Источники

| Что | URL | Дата | Пометка |
|---|---|---|---|
| Playwright: actionability | https://playwright.dev/python/docs/actionability | 08.12.2026 | `[офиц.]` |
| Playwright: network | https://playwright.dev/python/docs/network | 08.12.2026 | `[офиц.]` |
| Playwright: `expect_response` | https://playwright.dev/python/docs/api/class-page#page-wait-for-response | 08.12.2026 | `[офиц.]`, якорь не совпадает с именем метода |
| Playwright: `response.json()` | https://playwright.dev/python/docs/api/class-response#response-json | 08.12.2026 | `[офиц.]` |
| Playwright: `wait_for_timeout` | https://playwright.dev/python/docs/api/class-page#page-wait-for-timeout | 08.12.2026 | `[офиц.]` |
| Playwright: `goto` / `networkidle` | https://playwright.dev/python/docs/api/class-page#page-goto | 08.12.2026 | `[офиц.]` |
| Playwright: browsers | https://playwright.dev/python/docs/browsers | 08.12.2026 | `[офиц.]` |
| Playwright: browser contexts | https://playwright.dev/python/docs/browser-contexts | 08.12.2026 | `[офиц.]` |
| Playwright: Docker | https://playwright.dev/python/docs/docker | 08.12.2026 | `[офиц.]` |
| MDN: `navigator.webdriver` | https://developer.mozilla.org/en-US/docs/Web/API/Navigator/webdriver | 08.12.2026 | `[офиц.]` |
| Chromium: memory usage | https://www.chromium.org/developers/memory-usage-backgrounder | 08.12.2026 | `[офиц.]`, страница устаревшая |
| Журнал источников B | `research/2026-12-08-sources-B.md` | 08.12.2026 | `[офиц.]`/`[проверено локально]` |
