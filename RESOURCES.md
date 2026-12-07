# Ресурсы: парсеры, мониторинг, продажи и юридика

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
  Документация и API. Использовать для: страницы, которые рендерятся JS.
- [SQLite documentation](https://www.sqlite.org/docs.html)
  Справочник SQL и ограничений. Использовать для: хранение истории и upsert.
- [APScheduler](https://apscheduler.readthedocs.io/)
  Планировщик в процессе Python. Использовать для: расписания и блокировок.
- [Docker Compose](https://docs.docker.com/compose/)
  Описание стека. Использовать для: воспроизводимый запуск.
- [Caddy documentation](https://caddyserver.com/docs/)
  Reverse proxy и автоматический TLS. Использовать для: HTTPS и домен.
- [Telegram Bot API](https://core.telegram.org/bots/api)
  Первоисточник по ботам и лимитам. Использовать для: доставка дайджестов.
- [pandas](https://pandas.pydata.org/docs/) и [openpyxl](https://openpyxl.readthedocs.io/)
  Таблицы и XLSX. Использовать для: отчёты клиенту.

### Юридика и налоги
- [152-ФЗ (zakonrf.info)](https://www.zakonrf.info/zakon-o-personalnyh-dannyh/)
  Текст закона. Использовать для: проверка, не собираем ли ПДн.
- [ФНС: налог на профессиональный доход](https://www.nalog.gov.ru/rn77/taxation/taxes/npd/)
  Официальные правила НПД. Использовать для: ставки, лимит, чеки.
- [RFC 9309: Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html)
  Стандарт robots.txt. Использовать для: понимание, что это конвенция, а не закон.

## Wisdom (Communities)
- [r/webscraping](https://www.reddit.com/r/webscraping/) — только чтение. Пользователь не хочет публичной активности; использовать для: типичные проблемы и антипаттерны.
- [Stack Overflow](https://stackoverflow.com/) — поиск по конкретным ошибкам библиотек.

## Gaps
- Нет качественного первоисточника по российской практике применения ToS и праву баз данных — при необходимости уточнять у юриста, в конспекте давать только осторожные формулировки.
