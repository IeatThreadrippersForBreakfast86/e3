"use strict";

const StudyData = {
  generalOrders: [
    {
      number: 1,
      text: "Take charge of this post and all government property in view."
    },
    {
      number: 2,
      text: "Walk my post in a military manner, keeping always on the alert, and observing everything that takes place within sight or hearing."
    },
    {
      number: 3,
      text: "Report all violations of orders I am instructed to enforce."
    },
    {
      number: 4,
      text: "Repeat all calls from any posts more distant from the guard house or the quarterdeck than my own."
    },
    {
      number: 5,
      text: "Quit my post only when properly relieved."
    },
    {
      number: 6,
      text: "Receive, obey, and pass on to the sentry who relieves me, all orders from the commanding officer, command duty officer, officer of the deck, and officers and petty officers of the watch only."
    }
  ],
  chainOfCommand: [
    {
      title: "President",
      abbreviation: "POTUS, Commander in Chief",
      currentHolder: "The Honorable Donald J. Trump"
    },
    {
      title: "Vice President",
      abbreviation: "VPOTUS",
      currentHolder: "The Honorable JD Vance"
    },
    {
      title: "Speaker of the House of Representatives",
      abbreviation: null,
      currentHolder: "The Honorable Mike Johnson"
    },
    {
      title: "Secretary of State",
      abbreviation: "SECSTATE",
      currentHolder: "The Honorable Marco Rubio"
    },
    {
      title: "Secretary of Defense",
      abbreviation: "SECDEF",
      currentHolder: "The Honorable Pete Hegseth"
    },
    {
      title: "Secretary of the Navy",
      abbreviation: "SECNAV",
      currentHolder: "The Honorable Hung Cao (Acting)"
    },
    {
      title: "Chairman of the Joint Chiefs of Staff",
      abbreviation: "CJCS",
      currentHolder: "General Dan Caine, USAF"
    },
    {
      title: "Chief of Naval Operations",
      abbreviation: "CNO",
      currentHolder: "Admiral Daryl Caudle, USN"
    },
    {
      title: "Master Chief Petty Officer of the Navy",
      abbreviation: "MCPON",
      currentHolder: "Master Chief Petty Officer John J. Perryman IV"
    },
    {
      title: "Commandant of the Marine Corps",
      abbreviation: "CMC",
      currentHolder: "General Eric M. Smith, USMC"
    },
    {
      title: "Sergeant Major of the Marine Corps",
      abbreviation: "SgtMajMC",
      currentHolder: "Sergeant Major Carlos A. Ruiz"
    },
    {
      title: "Area 2 Manager",
      abbreviation: null,
      currentHolder: "Mr. Eric Humphreys"
    }
  ],
  raiseLowerColors: [
    {
      number: 1,
      text: "Raising the flag is done every day before school."
    },
    {
      number: 2,
      text: "Once in position, (talk to your Honor Guard Commander if you haven't been on Flag Duty) cadets will unfold the flag while the blue field is being attached."
    },
    {
      number: 3,
      text: "The flag hoisted smartly (quickly) up. (salute in uniform)"
    },
    {
      number: 4,
      text: "Then in the afternoon the flag is lowered slowly and refolded."
    }
  ],
  halfMast: [
    {
      number: 1,
      text: "Before class, the flag is hoisted up to the full-mast (salute in uniform)"
    },
    {
      number: 2,
      text: "Once at full-mast the flag is slowly lowered to the halfway point of the flagpole. (Continue saluting until given the order, \"Order Arms\")"
    },
    {
      number: 3,
      text: "In the afternoon, the flag is raised from the halfway point back up to full-mast. (Salute in uniform)"
    },
    {
      number: 4,
      text: "Lastly, it is lowered slowly to the bottom where it is unhooked and folded."
    }
  ]
};

/* ---------- Answer checking (same rules as the Android app) ---------- */

function normalize(input) {
  return String(input)
    .toLowerCase()
    .replace(/[.,;:\"'!?]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesOrder(official, typed) {
  return normalize(official) === normalize(typed);
}

const TITLE_PREFIXES = [
  "the honorable",
  "honorable",
  "master chief petty officer",
  "master chief",
  "petty officer",
  "sergeant major",
  "sgt maj",
  "sgtmaj",
  "general",
  "gen",
  "admiral",
  "adm",
  "mr",
  "mrs",
  "ms",
  "dr"
];

const BRANCH_SUFFIXES = new Set(["usaf", "usn", "usmc", "usa", "usarmy"]);
const NAME_SUFFIXES = new Set(["ii", "iii", "iv", "jr", "sr"]);

function nameTokens(input) {
  let text = normalize(String(input).replace(/\([^)]*\)/g, " "));
  for (const title of TITLE_PREFIXES) {
    if (text === title) {
      text = "";
      break;
    }
    if (text.startsWith(title + " ")) {
      text = text.slice(title.length + 1).trim();
      break;
    }
  }
  const tokens = text.split(" ").filter(Boolean);
  while (tokens.length > 0 && BRANCH_SUFFIXES.has(tokens[tokens.length - 1])) {
    tokens.pop();
  }
  return tokens;
}

function shortName(tokens) {
  return tokens.filter((token) => token.length > 1 && !NAME_SUFFIXES.has(token));
}

function sameTokens(a, b) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function matchesName(official, typed) {
  const officialName = nameTokens(official);
  const typedName = nameTokens(typed);
  if (officialName.length === 0 || typedName.length === 0) return false;
  if (sameTokens(officialName, typedName)) return true;
  const officialShort = shortName(officialName);
  const typedShort = shortName(typedName);
  if (officialShort.length === 0 || typedShort.length === 0) return false;
  if (sameTokens(officialShort, typedShort)) return true;
  return typedShort.length === 1 && typedShort[0] === officialShort[officialShort.length - 1];
}

/* ---------- App UI ---------- */

function initApp() {
  const ORDER_ENUM = ["home", "orders", "chain", "colors"];
  const SCREEN_TITLES = {
    home: "Home",
    orders: "General Orders",
    chain: "Chain of Command",
    colors: "Colors"
  };

  const $ = (id) => document.getElementById(id);

  const screens = {
    home: $("screen-home"),
    orders: $("screen-orders"),
    chain: $("screen-chain"),
    colors: $("screen-colors")
  };
  const navButtons = Array.from(document.querySelectorAll(".nav-btn"));
  const gotoButtons = Array.from(document.querySelectorAll("[data-goto]"));

  function icon(name) {
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
  }

  function pickRandom(list, current) {
    if (list.length <= 1) return list[0];
    let next = list[Math.floor(Math.random() * list.length)];
    while (current && next === current) {
      next = list[Math.floor(Math.random() * list.length)];
    }
    return next;
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const state = {
    screen: "home",
    orders: {
      current: pickRandom(StudyData.generalOrders, null),
      typed: "",
      result: null
    },
    chain: {
      current: pickRandom(StudyData.chainOfCommand, null),
      typed: "",
      result: null
    },
    colors: {
      mode: "raise",
      stepIndex: 0,
      selectedNumber: null,
      result: null,
      options: []
    }
  };

  /* ---------- Reference lists ---------- */

  $("orders-reference").innerHTML = StudyData.generalOrders
    .map(
      (order) =>
        `<li><span class="ref-num">${order.number}.</span><span>${order.text}</span></li>`
    )
    .join("");

  $("chain-reference").innerHTML = StudyData.chainOfCommand
    .map((position) => {
      const abbr = position.abbreviation ? ` (${position.abbreviation})` : "";
      return `<li><span><span class="chain-ref-title">${position.title}</span>${abbr} → ${position.currentHolder}</span></li>`;
    })
    .join("");

  /* ---------- General Orders ---------- */

  const ordersInput = $("orders-input");
  const ordersFeedback = $("orders-feedback");

  function renderOrdersFeedback() {
    const orderState = state.orders;
    if (orderState.result === "correct") {
      ordersFeedback.innerHTML = `<div class="feedback-card correct">${icon("check")}<p class="feedback-title">Correct! Well done, Cadet.</p></div>`;
    } else if (orderState.result === "wrong") {
      ordersFeedback.innerHTML = `<div class="feedback-card wrong">${icon("error")}<div><p class="feedback-title">Incorrect – study the correct order:</p><p class="feedback-body">${orderState.current.text}</p></div></div>`;
    } else {
      ordersFeedback.innerHTML = "";
    }
  }

  function renderOrders() {
    const orderState = state.orders;
    $("orders-title").textContent = `General Order #${orderState.current.number}`;
    if (ordersInput.value !== orderState.typed) ordersInput.value = orderState.typed;
    renderOrdersFeedback();
  }

  ordersInput.addEventListener("input", () => {
    state.orders.typed = ordersInput.value;
    if (state.orders.result !== null) {
      state.orders.result = null;
      renderOrdersFeedback();
    }
  });

  ordersInput.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      $("orders-check").click();
    }
  });

  $("orders-check").addEventListener("click", () => {
    const orderState = state.orders;
    orderState.result = matchesOrder(orderState.current.text, orderState.typed)
      ? "correct"
      : "wrong";
    renderOrdersFeedback();
  });

  $("orders-next").addEventListener("click", () => {
    const orderState = state.orders;
    orderState.current = pickRandom(StudyData.generalOrders, orderState.current);
    orderState.typed = "";
    orderState.result = null;
    renderOrders();
  });

  /* ---------- Chain of Command ---------- */

  const chainInput = $("chain-input");
  const chainFeedback = $("chain-feedback");

  function renderChainFeedback() {
    const chainState = state.chain;
    if (chainState.result === true) {
      chainFeedback.innerHTML = `<div class="feedback-card correct">${icon("check")}<p class="feedback-title">Correct!</p></div>`;
    } else if (chainState.result === false) {
      chainFeedback.innerHTML = `<div class="feedback-card wrong">${icon("error")}<div><p class="feedback-title">Incorrect</p><p class="feedback-body">Answer: ${chainState.current.currentHolder}</p></div></div>`;
    } else {
      chainFeedback.innerHTML = "";
    }
  }

  function renderChain() {
    const chainState = state.chain;
    $("chain-position").textContent = chainState.current.title;
    const abbrEl = $("chain-abbr");
    if (chainState.current.abbreviation) {
      abbrEl.textContent = `(${chainState.current.abbreviation})`;
      abbrEl.hidden = false;
    } else {
      abbrEl.textContent = "";
      abbrEl.hidden = true;
    }
    if (chainInput.value !== chainState.typed) chainInput.value = chainState.typed;
    renderChainFeedback();
  }

  chainInput.addEventListener("input", () => {
    state.chain.typed = chainInput.value;
    if (state.chain.result !== null) {
      state.chain.result = null;
      renderChainFeedback();
    }
  });

  function checkChain() {
    const chainState = state.chain;
    chainState.result = matchesName(chainState.current.currentHolder, chainState.typed);
    renderChainFeedback();
  }

  $("chain-check").addEventListener("click", checkChain);

  chainInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      checkChain();
    }
  });

  $("chain-next").addEventListener("click", () => {
    const chainState = state.chain;
    chainState.current = pickRandom(StudyData.chainOfCommand, chainState.current);
    chainState.typed = "";
    chainState.result = null;
    renderChain();
    chainInput.focus();
  });

  /* ---------- Colors ---------- */

  const colorTabs = [$("tab-raise"), $("tab-half")];
  const colorsOptionsEl = $("colors-options");
  const colorsFeedbackEl = $("colors-feedback");
  const colorsCheckBtn = $("colors-check");

  function stepsForMode(mode) {
    return mode === "raise" ? StudyData.raiseLowerColors : StudyData.halfMast;
  }

  function buildColorOptions() {
    const steps = stepsForMode(state.colors.mode);
    const current = steps[state.colors.stepIndex];
    const others = shuffle(
      steps.filter((step) => step.number !== current.number)
    ).slice(0, 2);
    return shuffle([current, ...others]);
  }

  function renderColors() {
    const colorState = state.colors;
    const steps = stepsForMode(colorState.mode);
    const current = steps[colorState.stepIndex];

    colorTabs[0].setAttribute("aria-selected", String(colorState.mode === "raise"));
    colorTabs[1].setAttribute("aria-selected", String(colorState.mode === "half"));

    $("colors-question").textContent = `What is step ${current.number}?`;

    colorsOptionsEl.innerHTML = colorState.options
      .map((step) => {
        let cls = "option";
        if (colorState.result === null) {
          if (colorState.selectedNumber === step.number) cls += " selected";
        } else if (step.number === current.number) {
          cls += " correct";
        } else if (colorState.selectedNumber === step.number) {
          cls += " wrong";
        }
        const pressed = colorState.selectedNumber === step.number ? "true" : "false";
        const disabled = colorState.result !== null ? " disabled" : "";
        return `<button type="button" class="${cls}" data-number="${step.number}" aria-pressed="${pressed}"${disabled}>${step.text}</button>`;
      })
      .join("");

    colorsCheckBtn.disabled =
      colorState.selectedNumber === null || colorState.result !== null;

    if (colorState.result === null) {
      colorsFeedbackEl.textContent = "";
      colorsFeedbackEl.className = "feedback-text";
    } else if (colorState.result === true) {
      colorsFeedbackEl.textContent = "Correct!";
      colorsFeedbackEl.className = "feedback-text correct";
    } else {
      colorsFeedbackEl.textContent = "Incorrect – the right step is highlighted.";
      colorsFeedbackEl.className = "feedback-text wrong";
    }

    $("colors-reference").innerHTML = steps
      .map(
        (step) =>
          `<li><span class="ref-num">${step.number}.</span><span>${step.text}</span></li>`
      )
      .join("");
  }

  colorTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      const mode = index === 0 ? "raise" : "half";
      if (state.colors.mode === mode) return;
      state.colors.mode = mode;
      state.colors.stepIndex = 0;
      state.colors.selectedNumber = null;
      state.colors.result = null;
      state.colors.options = buildColorOptions();
      renderColors();
    });
  });

  colorsOptionsEl.addEventListener("click", (event) => {
    const button = event.target.closest("button.option");
    if (!button || state.colors.result !== null) return;
    state.colors.selectedNumber = Number(button.dataset.number);
    renderColors();
  });

  colorsCheckBtn.addEventListener("click", () => {
    const colorState = state.colors;
    if (colorState.selectedNumber === null || colorState.result !== null) return;
    const steps = stepsForMode(colorState.mode);
    colorState.result =
      colorState.selectedNumber === steps[colorState.stepIndex].number;
    renderColors();
  });

  $("colors-next").addEventListener("click", () => {
    const colorState = state.colors;
    const steps = stepsForMode(colorState.mode);
    colorState.stepIndex = (colorState.stepIndex + 1) % steps.length;
    colorState.selectedNumber = null;
    colorState.result = null;
    colorState.options = buildColorOptions();
    renderColors();
  });

  /* ---------- Navigation ---------- */

  function currentScreenFromHash() {
    const name = window.location.hash.replace(/^#/, "");
    return ORDER_ENUM.includes(name) ? name : "home";
  }

  function showScreen(name) {
    if (!ORDER_ENUM.includes(name)) name = "home";
    state.screen = name;
    ORDER_ENUM.forEach((key) => {
      screens[key].hidden = key !== name;
    });
    navButtons.forEach((button) => {
      if (button.dataset.screen === name) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
    document.title =
      name === "home"
        ? "NJROTC E-3 Study"
        : `${SCREEN_TITLES[name]} · NJROTC E-3 Study`;
    window.scrollTo(0, 0);
  }

  function navigate(name) {
    if (!ORDER_ENUM.includes(name)) return;
    if (window.location.hash === `#${name}`) {
      showScreen(name);
      return;
    }
    window.location.hash = name;
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.screen));
  });

  gotoButtons.forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.goto));
  });

  window.addEventListener("hashchange", () => {
    showScreen(currentScreenFromHash());
  });

  /* ---------- Initial render ---------- */

  state.colors.options = buildColorOptions();
  renderOrders();
  renderChain();
  renderColors();
  showScreen(currentScreenFromHash());
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    StudyData,
    normalize,
    matchesOrder,
    nameTokens,
    matchesName
  };
}
