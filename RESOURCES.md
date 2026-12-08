# Ресурсы: парсеры, мониторинг, продажи и юридика

**Проверено:** 08.12.2026. Если у ссылки не указано иное, это официальная документация — пометка `[офиц.]`. Справочники и агрегаторы помечены `[вторичный]`, листинги площадок — `[факт площадки]`.

## Knowledge

### HTTP, веб, извлечение данных
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
  Первоисточник по методам, статусам, заголовкам, кэшированию. Использовать для: любые вопросы «что означает код/заголовок».
- [MDN: HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
  Понятное объяснение HTTP, заголовков, cookies, CORS. Использовать для: базовые понятия и примеры.
- [Chrome DevTools: Network reference](https://developer.chrome.com/docs/devtools/network/reference/)
  Как читать вкладку Network: фильтры, заголовки, payload, копирование как cURL. Использовать для: поиск источника данных.
- [MDN: CSS selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors)
  Справочник селекторов. Использовать для: выборка элементов из DOM.
- [schema.org: Product](https://schema.org/Product)
  Стандарт микроразметки и JSON-LD. Использовать для: поиск встроенных данных о товаре.
- [selectolax](https://github.com/lexbor/selectolax)
  Быстрый HTML-парсер для Python. Использовать для: разбор больших страниц.
- [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/)
  Гибкий парсер «на случай грязной вёрстки». Использовать для: нестандартный HTML.
- [Python: json](https://docs.python.org/3/library/json.html)
  Стандартная библиотека для JSON. Использовать для: разбор API-ответов.
- [pydantic](https://docs.pydantic.dev/latest/)
  Схемы и валидация данных. Использовать для: проверка типов, обязательных полей, нормализация.

### Сеть, конкурентность, надёжность
- [httpx](https://www.python-httpx.org/)
  HTTP-клиент с async и HTTP/2. Использовать для: запросы, таймауты, лимиты.
- [Python: asyncio](https://docs.python.org/3/library/asyncio.html)
  Асинхронность. Использовать для: параллельные запросы с ограничением.
- [AWS: Exponential Backoff and Jitter](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/)
  Каноническое объяснение retry с джиттером. Использовать для: настройка повторов.
- [RFC 6585: 429 Too Many Requests](https://www.rfc-editor.org/rfc/rfc6585)
  Определение 429 и Retry-After. Использовать для: обработка лимитов.
- [Stripe: Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
  Практика идемпотентности через ключ. Использовать для: защита от дублей при повторах.

### Браузер, хранение, деплой
- [Playwright for Python](https://playwright.dev/python/)
  Документация и API. Использовать для: страницы, которые рендерятся JS. `[офиц.]`
- [Playwright: actionability](https://playwright.dev/python/docs/actionability)
  Как работают автоожидания и почему `sleep` не нужен. `[офиц.]`
- [Playwright: network](https://playwright.dev/python/docs/network)
  Перехват ответов; в Python — `expect_response`, а не `wait_for_response`. `[офиц.]`
- [SQLite: UPSERT](https://www.sqlite.org/lang_upsert.html), [window functions](https://www.sqlite.org/windowfunctions.html), [WAL](https://www.sqlite.org/wal.html), [backup](https://www.sqlite.org/backup.html)
  Версии, ограничения WAL и способы бэкапа. `[офиц.]`
- [SQLite documentation](https://www.sqlite.org/docs.html)
  Общий справочник SQL и ограничений. `[офиц.]`
- [APScheduler](https://apscheduler.readthedocs.io/)
  Планировщик в процессе Python. Использовать для: расписания и блокировок.
- [Docker Compose](https://docs.docker.com/compose/)
  Описание стека. Использовать для: воспроизводимый запуск.
- [Caddy documentation](https://caddyserver.com/docs/)
  Reverse proxy и автоматический TLS. Использовать для: HTTPS и домен.
- [Telegram Bot API](https://core.telegram.org/bots/api)
  Первоисточник по ботам и лимитам: 4096 символов, 50 МБ на файл, `retry_after`. Использовать для: доставка дайджестов. `[офиц.]`
- [Telegram: Payments Stars](https://core.telegram.org/bots/payments-stars)
  Правила продажи цифровых товаров за Stars. `[офиц.]`
- [Telegram: Bot Developers ToS](https://telegram.org/tos/bot-developers)
  Санкции за обход Stars и правила платных рассылок. `[офиц.]`
- [pandas](https://pandas.pydata.org/docs/) и [openpyxl](https://openpyxl.readthedocs.io/)
  Таблицы и XLSX. Использовать для: отчёты клиенту.

### Юридика и налоги
- [152-ФЗ (zakonrf.info)](https://www.zakonrf.info/zakon-o-personalnyh-dannyh/)
  Текст закона, справочник `[вторичный]`; официальное опубликование — на [pravo.gov.ru](http://publication.pravo.gov.ru/). Использовать для: проверка, не собираем ли ПДн.
- [422-ФЗ: НПД](http://publication.pravo.gov.ru/document/0001201811270056)
  Официальное опубликование закона о НПД. `[офиц.]`
- [ФНС: налог на профессиональный доход](https://npd.nalog.ru/)
  Официальные правила НПД. Использовать для: ставки, лимит, чеки. `[офиц.]`
- [КоАП ст. 13.11](https://www.zakonrf.info/koap/13.11/)
  Штрафы за ПДн и примечание об ИП. Справочник `[вторичный]`; официальный текст — на pravo.gov.ru.
- [ГК ст. 1334](https://www.zakonrf.info/gk/1334/)
  Право изготовителя базы данных и презумпция 10 000 элементов. `[вторичный]`
- [ГК ст. 1296](https://www.zakonrf.info/gk/1296/)
  Кому принадлежат права на заказной результат. `[вторичный]`
- [RFC 9309: Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html)
  Стандарт IETF (Standards Track), но не закон и не авторизация доступа. `[офиц.]`

### Рынок и цены
- [cloud.ru: тарифы Evolution Foundation Models](https://cdn.cloud.ru/docs/legal/tariffs/evolution/future-version/foundation-models.pdf)
  Актуальные цены GigaChat за 1 млн токенов, версия 261127. `[офиц.]`
- [Сбер: тарифы GigaChat](https://developers.sber.ru/docs/ru/gigachat/tariffs/legal-tariffs)
  Статус legacy-API и старые тарифы. `[офиц.]`
- [FL.ru: категория «Парсинг данных»](https://www.fl.ru/projects/category/programmirovanie/parsing-dannyih/)
  Датированный снимок заказов и отзывов. `[факт площадки]`
- [Kwork: заказы и категория «Парсеры»](https://kwork.ru/projects?keyword=%D0%BF%D0%B0%D1%80%D1%81%D0%B8%D0%BD%D0%B3)
  Цены заказчиков и карточки исполнителей. `[факт площадки]`

### Источники данных и ToS
- [hh.ru: пользовательское соглашение](https://hh.ru/terms)
  П. 6.1.38 запрещает парсинг сайта; API — только через приложение. `[офиц.]`
- [books.toscrape.com](https://books.toscrape.com/)
  Учебный полигон: 1000 позиций, 50 страниц по 20. `[факт площадки]`
- [toscrape.com](https://toscrape.com/)
  Описание полигона: «desperately wants to be scraped». `[офиц.]`
- [OSMF: API policy](https://operations.osmfoundation.org/policies/api/)
  Политика editing API; Overpass она не покрывает. `[офиц.]`
- [OSM wiki: Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
  Инстансы и ограничения; публичный `overpass-api.de` — community only. `[офиц.]`
- [ЦБ РФ: XML_daily](https://www.cbr.ru/scripts/XML_daily.asp)
  Курсы валют, `windows-1251`, десятичная запятая. `[офиц.]`

## Wisdom (Communities)
- [r/webscraping](https://www.reddit.com/r/webscraping/) — только чтение. Пользователь не хочет публичной активности; использовать для: типичные проблемы и антипаттерны.
- [Stack Overflow](https://stackoverflow.com/) — поиск по конкретным ошибкам библиотек.

## Gaps
- Нет качественного первоисточника по российской практике применения ToS и праву баз данных — при необходимости уточнять у юриста, в конспекте давать только осторожные формулировки.
