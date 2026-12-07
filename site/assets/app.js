/* Парсеры и мониторинг — учебный сайт
   Прогресс, активное оглавление, копирование кода.
   Всё опционально: контент работает и без JS. */

(function () {
  "use strict";

  var STORAGE_KEY = "pm-course-progress";
  var state = {};

  try {
    state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch (e) {
    state = {};
  }

  var checks = Array.prototype.slice.call(document.querySelectorAll("[data-check]"));
  var totalNode = document.querySelector("[data-progress-total]");
  var total = totalNode
    ? parseInt(totalNode.getAttribute("data-progress-total"), 10) || 16
    : document.querySelectorAll("[data-topic]").length || 16;

  function countDone() {
    return Object.keys(state).filter(function (key) {
      return state[key] === true;
    }).length;
  }

  function render() {
    checks.forEach(function (input) {
      var id = input.getAttribute("data-check");
      var done = state[id] === true;
      input.checked = done;
      var topic = input.closest("[data-topic]");
      if (topic) {
        topic.classList.toggle("is-done", done);
      }
    });

    var done = countDone();
    var percent = total ? Math.round((done / total) * 100) : 0;

    document.querySelectorAll("[data-progress-fill]").forEach(function (el) {
      el.style.width = percent + "%";
    });

    document.querySelectorAll("[data-progress-text]").forEach(function (el) {
      el.textContent = done + " из " + total;
    });
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* приватный режим — просто не сохраняем */
    }
  }

  checks.forEach(function (input) {
    input.addEventListener("change", function () {
      var id = input.getAttribute("data-check");
      if (input.checked) {
        state[id] = true;
      } else {
        delete state[id];
      }
      save();
      render();
    });
  });

  render();

  /* Активный пункт оглавления */
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.toc a[href^="#"]')
  );

  if (tocLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    tocLinks.forEach(function (link) {
      byId[link.getAttribute("href").slice(1)] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var link = byId[entry.target.id];
          if (!link) return;
          tocLinks.forEach(function (item) {
            item.classList.remove("is-active");
          });
          link.classList.add("is-active");
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    document.querySelectorAll("section[id]").forEach(function (section) {
      observer.observe(section);
    });

    if (tocLinks[0]) {
      tocLinks[0].classList.add("is-active");
    }
  }

  /* Кнопка «копировать» у блоков кода */
  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function selectCode(node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    } catch (e) {
      /* выделение недоступно — ничего не делаем */
    }
  }

  document.querySelectorAll("pre").forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code) return;

    var wrap = document.createElement("div");
    wrap.className = "code-block";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Копировать";

    var reset = function () {
      window.setTimeout(function () {
        button.textContent = "Копировать";
      }, 1800);
    };

    var fail = function () {
      selectCode(code);
      button.textContent = "Выделено: Ctrl+C";
      reset();
    };

    button.addEventListener("click", function () {
      var text = code.innerText;
      var ok = legacyCopy(text);
      if (ok) {
        button.textContent = "Скопировано";
        reset();
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          button.textContent = "Скопировано";
          reset();
        }, fail);
      } else {
        fail();
      }
    });

    wrap.appendChild(button);
  });
})();
