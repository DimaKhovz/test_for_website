const questions = [
  {
    id: "goal",
    type: "single",
    title: "Для чего вам нужен сайт?",
    options: ["Продажи товаров", "Услуги", "Презентация компании", "Личный бренд", "Пока не понимаю, хочу разобраться"],
    customLabel: "Свой ответ"
  },
  {
    id: "visitor_action",
    type: "single",
    title: "Что вы хотите, чтобы посетитель делал на сайте?",
    options: ["Покупал товары", "Оставлял заявку", "Звонил", "Писал в мессенджер", "Просто изучал информацию"],
    customLabel: "Свой ответ"
  },
  {
    id: "site_type",
    type: "single",
    title: "Какой тип сайта вам ближе?",
    options: ["Лендинг", "Интернет-магазин", "Каталог товаров", "Корпоративный сайт", "Сайт-визитка", "Не знаю"],
    customLabel: "Свой ответ"
  },
  {
    id: "must_have",
    type: "multi",
    title: "Что должно быть на сайте? Можно выбрать несколько вариантов",
    options: ["Главная страница", "О компании", "Каталог", "Карточки товаров", "Корзина", "Оформление заказа", "Контакты", "Доставка и оплата"],
    customLabel: "Свой ответ"
  },
  {
    id: "style",
    type: "single",
    title: "Какой стиль сайта вам нравится?",
    options: ["Минимализм", "Современный", "Яркий", "Премиальный", "Эко / натуральный", "Нежный / спокойный"],
    customLabel: "Свой ответ"
  },
  {
    id: "examples",
    type: "single",
    title: "Есть ли сайты, которые вам нравятся как пример?",
    options: ["Да, есть", "Нет", "Пока не знаю"],
    customLabel: "Свой ответ / ссылка на пример"
  },
  {
    id: "online_buy",
    type: "single",
    title: "Нужна ли возможность покупать прямо на сайте?",
    options: ["Да, обязательно", "Нет, только заявка", "Пока не уверен", "Лучше обсудить"],
    customLabel: "Свой ответ"
  },
  {
    id: "contact",
    type: "multi",
    title: "Какой способ связи нужен? Можно выбрать несколько вариантов",
    options: ["Телефон", "WhatsApp", "Telegram", "Форма заявки", "Онлайн-чат", "Все варианты"],
    customLabel: "Свой ответ"
  },
  {
    id: "catalog",
    type: "single",
    title: "Нужен ли каталог с товарами или услугами?",
    options: ["Да", "Нет", "Пока не знаю"],
    customLabel: "Свой ответ"
  },
  {
    id: "important",
    type: "multi",
    title: "Какие особенности важны? Можно выбрать несколько вариантов",
    options: ["Адаптация под телефон", "Быстрая загрузка", "SEO", "Удобная админка", "Подключение оплаты", "Подключение доставки", "Не знаю, подскажите"],
    customLabel: "Свой ответ"
  },
  {
    id: "materials",
    type: "multi",
    title: "Какие материалы у вас уже есть? Можно выбрать несколько вариантов",
    options: ["Логотип", "Фото", "Тексты", "Цены", "Ничего нет, нужно всё с нуля"],
    customLabel: "Свой ответ"
  },
  {
    id: "priority",
    type: "single",
    title: "Что для вас важнее всего?",
    options: ["Красивый дизайн", "Простота", "Продажи", "Удобство для клиента", "Быстрый запуск", "Дешевле по бюджету"],
    customLabel: "Свой ответ"
  }
];

let currentQuestion = 0;
const answers = {};

const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const questionTextEl = document.getElementById("questionText");
const optionsEl = document.getElementById("options");
const customAnswerWrapEl = document.getElementById("customAnswerWrap");
const customAnswerEl = document.getElementById("customAnswer");
const customAnswerLabelEl = document.getElementById("customAnswerLabel");
const progressTextEl = document.getElementById("progressText");
const progressFillEl = document.getElementById("progressFill");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const copyBtn = document.getElementById("copyBtn");
const restartBtn = document.getElementById("restartBtn");
const resultTextEl = document.getElementById("resultText");
const copyStatusEl = document.getElementById("copyStatus");

function renderQuestion() {
  const q = questions[currentQuestion];
  questionTextEl.textContent = q.title;
  optionsEl.innerHTML = "";
  customAnswerWrapEl.classList.add("hidden");
  customAnswerEl.value = "";

  progressTextEl.textContent = `Вопрос ${currentQuestion + 1} из ${questions.length}`;
  progressFillEl.style.width = `${((currentQuestion) / questions.length) * 100}%`;

  prevBtn.disabled = currentQuestion === 0;
  nextBtn.textContent = currentQuestion === questions.length - 1 ? "Показать результат" : "Дальше";

  const saved = answers[q.id] || { selected: [], custom: "" };

  if (q.type === "single") {
    q.options.forEach(option => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      if (saved.selected.includes(option)) btn.classList.add("selected");
      btn.textContent = option;
      btn.onclick = () => {
        answers[q.id] = { selected: [option], custom: saved.custom || "" };
        renderQuestion();
      };
      optionsEl.appendChild(btn);
    });
  } else if (q.type === "multi") {
    q.options.forEach(option => {
      const btn = document.createElement("button");
      btn.className = "option-btn multi";
      if (saved.selected.includes(option)) btn.classList.add("selected");
      btn.textContent = option;
      btn.onclick = () => {
        const selected = new Set(saved.selected || []);
        if (selected.has(option)) selected.delete(option);
        else selected.add(option);

        answers[q.id] = { selected: Array.from(selected), custom: saved.custom || "" };
        renderQuestion();
      };
      optionsEl.appendChild(btn);
    });
  }

  customAnswerWrapEl.classList.remove("hidden");
  customAnswerLabelEl.textContent = q.customLabel || "Свой ответ";
  customAnswerEl.value = saved.custom || "";
}

function saveCustomAnswer() {
  const q = questions[currentQuestion];
  const saved = answers[q.id] || { selected: [], custom: "" };
  answers[q.id] = {
    selected: saved.selected || [],
    custom: customAnswerEl.value.trim()
  };
}

function validateCurrentQuestion() {
  const q = questions[currentQuestion];
  const saved = answers[q.id];

  const hasSelected = saved && saved.selected && saved.selected.length > 0;
  const hasCustom = customAnswerEl.value.trim().length > 0;

  if (!hasSelected && !hasCustom) {
    alert("Пожалуйста, выберите вариант или напишите свой ответ.");
    return false;
  }

  saveCustomAnswer();
  return true;
}

function goNext() {
  if (!validateCurrentQuestion()) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function goPrev() {
  if (currentQuestion > 0) {
    saveCustomAnswer();
    currentQuestion--;
    renderQuestion();
  }
}

function buildResultText() {
  const getAnswerText = (id) => {
    const a = answers[id];
    if (!a) return "Не ответили";
    const parts = [];
    if (a.selected && a.selected.length) parts.push(a.selected.join(", "));
    if (a.custom) parts.push(`Свой ответ: ${a.custom}`);
    return parts.join(" | ");
  };

  const siteType = getAnswerText("site_type");
  const goal = getAnswerText("goal");
  const visitorAction = getAnswerText("visitor_action");
  const mustHave = getAnswerText("must_have");
  const style = getAnswerText("style");
  const examples = getAnswerText("examples");
  const onlineBuy = getAnswerText("online_buy");
  const contact = getAnswerText("contact");
  const catalog = getAnswerText("catalog");
  const important = getAnswerText("important");
  const materials = getAnswerText("materials");
  const priority = getAnswerText("priority");

  return (
`Результат теста

1) Для чего нужен сайт:
${goal}

2) Тип сайта:
${siteType}

3) Что должен делать посетитель:
${visitorAction}

4) Что должно быть на сайте:
${mustHave}

5) Стиль:
${style}

6) Примеры сайтов:
${examples}

7) Покупка на сайте:
${onlineBuy}

8) Способы связи:
${contact}

9) Нужен ли каталог:
${catalog}

10) Важные особенности:
${important}

11) Материалы уже есть:
${materials}

12) Что важнее всего:
${priority}

Краткий вывод:
Судя по ответам, лучше сделать сайт, который будет понятным, удобным с телефона и ориентированным на ${goal.toLowerCase()}.
`
  );
}

function showResult() {
  saveCustomAnswer();
  progressTextEl.textContent = "Результат готов";
  progressFillEl.style.width = "100%";

  const resultText = buildResultText();
  resultTextEl.textContent = resultText;

  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
}

copyBtn.addEventListener("click", async () => {
  try {
    const text = resultTextEl.textContent;
    await navigator.clipboard.writeText(text);
    copyStatusEl.textContent = "Результат скопирован в буфер обмена.";
  } catch (error) {
    copyStatusEl.textContent = "Не удалось скопировать автоматически. Выделите текст вручную и скопируйте.";
  }
});

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  for (const key in answers) delete answers[key];
  copyStatusEl.textContent = "";
  resultEl.classList.add("hidden");
  quizEl.classList.remove("hidden");
  renderQuestion();
});

nextBtn.addEventListener("click", goNext);
prevBtn.addEventListener("click", goPrev);

customAnswerEl.addEventListener("input", () => {
  const q = questions[currentQuestion];
  const saved = answers[q.id] || { selected: [], custom: "" };
  answers[q.id] = {
    selected: saved.selected || [],
    custom: customAnswerEl.value
  };
});

renderQuestion();