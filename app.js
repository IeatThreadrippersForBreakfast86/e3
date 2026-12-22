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
  ],
  e2: {
    sourceNote: "This study guide is an exact copy of the PARS card and may not cover everything or may have more information than that is on the advancement exam. Cadets are still expected to use their CFMs and CRMs for more information and ask other cadets. Updated 9/25/25.",
    pledge: "I pledge allegiance to the flag of the United States of America and to the republic for which it stands, one nation under God, indivisible, with liberty and justice for all.",
    classroomRules: [
      "No cursing/no PDA",
      "Be respectful to others and their belongings",
      "Be open to feedback",
      "Uphold the creed",
      "Do not talk over others",
      "Give your best effort",
      "Right place, right time, right uniform",
      "Have fun!",
      "No phones/headphones"
    ],
    ranks: [
      { code: "E-1", name: "Cadet Seaman Recruit" },
      { code: "E-2", name: "Cadet Seaman Apprentice" },
      { code: "E-3", name: "Cadet Seaman" },
      { code: "E-4", name: "Cadet Petty Officer 3rd Class" },
      { code: "E-5", name: "Cadet Petty Officer 2nd Class" },
      { code: "E-6", name: "Cadet Petty Officer 1st Class" },
      { code: "E-7", name: "Cadet Chief Petty Officer" },
      { code: "E-8", name: "Cadet Senior Chief Petty Officer" },
      { code: "E-9", name: "Cadet Master Chief Petty Officer" }
    ],
    maleUniform: [
      "Anchor: worn on the left side, 2 inches from the fore crease and 1½ inches from the bottom edge.",
      "Collar devices: worn 1 7/8 inches from the collar point, centered along the imagery line.",
      "Nametag: worn on the right side, ¼ inch above the pocket, centered between the pocket tips.",
      "Ribbons: worn on the left side, ¼ inch above the pocket, centered between the pocket tips."
    ],
    femaleUniform: [
      "Anchor: worn on the left side, 2 inches from the fore crease and 1½ inches from the bottom edge.",
      "Collar devices: worn 1 7/8 inches from the collar point, centered along the imagery line.",
      "Ribbons (left side) and nametag (right side): the bottom is placed 6¼ inches down from the intersection of the front seam and shoulder seam, centered over the front seam."
    ],
    femaleUniformNote: "If measured right, the nametag and ribbons should sit on the same imaginary line.",
    drillMovements: [
      "Fall In (Normal/Close Interval)",
      "Left Face",
      "Right Face",
      "About Face",
      "About Face",
      "Parade Rest",
      "Attention",
      "Hand Salute",
      "Ready Two",
      "Dress Right Dress",
      "Read Front (Cover)"
    ],
    flagFolding: [
      "To properly fold the flag, begin by holding it waist-high with another person so that its surface is parallel to the ground.",
      "When the flag is completely folded, only a triangular blue field of stars should be visible."
    ],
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
      }
    ],
    chainOfCommand: [
      {
        title: "President",
        abbreviation: "POTUS, Commander in Chief",
        currentHolder: "Donald John Trump"
      },
      {
        title: "Secretary of Defense",
        abbreviation: "SECDEF",
        currentHolder: "Pete Hegseth"
      },
      {
        title: "Secretary of the Navy",
        abbreviation: "SECNAV",
        currentHolder: "Hung Cao"
      },
      {
        title: "Chief of Naval Operations",
        abbreviation: "CNO",
        currentHolder: "Daryl Caudle"
      },
      {
        title: "Commander, Naval Education and Training Command",
        abbreviation: "CNETC",
        currentHolder: "Gregory Huffman"
      },
      {
        title: "Commander, Naval Service Training Command",
        abbreviation: "CNSTC",
        currentHolder: "Matthew Pottenburg"
      },
      {
        title: "Area 2 Manager",
        abbreviation: null,
        currentHolder: ""
      },
      {
        title: "Senior Naval Science Instructor",
        abbreviation: "SNSI",
        currentHolder: "",
        group: "company"
      },
      {
        title: "Naval Science Instructor",
        abbreviation: "NSI",
        currentHolder: "",
        group: "company"
      },
      {
        title: "Company Commanding Officer",
        abbreviation: "CO",
        currentHolder: "",
        group: "company"
      },
      {
        title: "Company Executive Officer",
        abbreviation: "XO",
        currentHolder: "",
        group: "company"
      },
      {
        title: "Company Senior Chief",
        abbreviation: "CSC",
        currentHolder: "",
        group: "company"
      }
    ]
  }
};

const StudyLevels = {
  e2: {
    id: "e2",
    code: "E-2",
    selectorName: "Seaman Apprentice",
    siteTitle: "NJROTC E-2 Study",
    lead: "Prepare for Seaman Apprentice (E-2) advancement.",
    intro: [
      "Study the Pledge, Classroom Rules, Ranks, Uniforms, Drill, and Flag Folding",
      "Type General Orders 1–3 from memory",
      "Learn the current Chain of Command"
    ],
    tipsTitle: "Tips for E-2",
    tips: [
      "The E-2 guide is an exact copy of the PARS card. Use your CFMs and CRMs for more information.",
      "General Orders 1–3 must be recited word-for-word.",
      "Know the full name and title of every person in the Chain of Command.",
      "Ask your chain for the blank company chain positions."
    ],
    topics: [
      {
        goto: "guide",
        icon: "book",
        title: "Study Guide",
        desc: "Pledge, Classroom Rules, Ranks, Uniforms, Drill, and Flag Folding."
      },
      {
        goto: "orders",
        icon: "orders",
        title: "General Orders",
        desc: "Type orders 1–3 from memory."
      },
      {
        goto: "chain",
        icon: "chain",
        title: "Chain of Command",
        desc: "Name the current holder of each position."
      }
    ],
    screens: ["home", "guide", "orders", "chain"],
    finePrint: "Based on the E-2 Seaman Apprentice PARS card (updated 9/25/25). Study-only web version. It has no lock or schedule features."
  },
  e3: {
    id: "e3",
    code: "E-3",
    selectorName: "Seaman",
    siteTitle: "NJROTC E-3 Study",
    lead: "Prepare for Seaman (E-3) advancement.",
    intro: [
      "Type the General Orders from memory",
      "Learn the current Chain of Command",
      "Master Colors and Half-Mast procedures"
    ],
    tipsTitle: "Tips for E-3",
    tips: [
      "General Orders must be recited word-for-word.",
      "Know the full name and title of every person in the Chain of Command.",
      "Practice saluting while raising/lowering the Colors.",
      "Half-Mast: always raise to the peak first, then lower to half."
    ],
    topics: [
      {
        goto: "orders",
        icon: "orders",
        title: "General Orders",
        desc: "Type all six orders from memory."
      },
      {
        goto: "chain",
        icon: "chain",
        title: "Chain of Command",
        desc: "Name the current holder of each position."
      },
      {
        goto: "colors",
        icon: "flag",
        title: "Colors",
        desc: "Practice Raise, Lower, and Half-Mast steps."
      }
    ],
    screens: ["home", "orders", "chain", "colors"],
    finePrint: "Study-only web version. It has no lock or schedule features."
  }
};

/* ---------- Answer checking (same rules as the Android app) ---------- */

function normalize(input) {
  return String(input)
    .toLowerCase()
    .replace(/[.,;:"'!?]/g, "")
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

function isOrderedSubset(typed, official) {
  if (typed.length === 0 || typed.length >= official.length) return false;
  let index = 0;
  for (const token of official) {
    if (token === typed[index]) index += 1;
    if (index === typed.length) return true;
  }
  return false;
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
  if (typedShort.length >= 2 && isOrderedSubset(typedShort, officialShort)) return true;
  return typedShort.length === 1 && typedShort[0] === officialShort[officialShort.length - 1];
}

/* ---------- App UI ---------- */

function initApp() {
  const ALL_SCREENS = ["home", "guide", "orders", "chain", "colors"];
  const SCREEN_TITLES = {
    home: "Home",
    guide: "Study Guide",
    orders: "General Orders",
    chain: "Chain of Command",
    colors: "Colors"
  };
  const LEVEL_STORAGE_KEY = "njrotc-study-level";

  const $ = (id) => document.getElementById(id);

  const screens = {
    home: $("screen-home"),
    guide: $("screen-guide"),
    orders: $("screen-orders"),
    chain: $("screen-chain"),
    colors: $("screen-colors")
  };
  const navButtons = Array.from(document.querySelectorAll(".nav-btn"));
  const levelButtons = Array.from(document.querySelectorAll(".level-btn"));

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
    level: "e3",
    screen: "home",
    orders: {
      current: null,
      typed: "",
      result: null
    },
    chain: {
      current: null,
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

  function activeLevel() {
    return StudyLevels[state.level];
  }

  function loadLevel() {
    try {
      const saved = window.localStorage.getItem(LEVEL_STORAGE_KEY);
      if (saved && StudyLevels[saved]) return saved;
    } catch (error) {
      /* Storage can be blocked. Keep the default level. */
    }
    return "e3";
  }

  function saveLevel(levelId) {
    try {
      window.localStorage.setItem(LEVEL_STORAGE_KEY, levelId);
    } catch (error) {
      /* Ignore storage errors. */
    }
  }

  function levelOrders() {
    return state.level === "e2" ? StudyData.e2.generalOrders : StudyData.generalOrders;
  }

  function levelChain() {
    return state.level === "e2" ? StudyData.e2.chainOfCommand : StudyData.chainOfCommand;
  }

  function quizChain() {
    const known = levelChain().filter((position) => position.currentHolder);
    return known.length > 0 ? known : levelChain();
  }

  /* ---------- Home and guide ---------- */

  function renderHome() {
    const level = activeLevel();
    $("home-title").textContent = level.siteTitle;
    $("home-lead").textContent = level.lead;
    $("home-lead-list").innerHTML = level.intro
      .map((item) => `<li>${item}</li>`)
      .join("");
    $("home-tips-title").textContent = level.tipsTitle;
    $("home-tips-list").innerHTML = level.tips
      .map((tip) => `<li>${tip}</li>`)
      .join("");
    $("home-topics").innerHTML = level.topics
      .map(
        (topic) =>
          `<button type="button" class="topic-card" data-goto="${topic.goto}">` +
          `<span class="topic-icon">${icon(topic.icon)}</span>` +
          `<span class="topic-text"><span class="topic-title">${topic.title}</span><span class="topic-desc">${topic.desc}</span></span>` +
          `<svg class="icon topic-chevron" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron"></use></svg>` +
          `</button>`
      )
      .join("");
    $("home-fine-print").textContent = level.finePrint;
    levelButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.level === state.level));
    });
  }

  function renderGuide() {
    const e2 = StudyData.e2;
    $("guide-source").textContent = e2.sourceNote;

    const card = (title, body) =>
      `<article class="card guide-card"><h2 class="guide-heading">${title}</h2>${body}</article>`;
    const ordered = (items) =>
      `<ol class="guide-list">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
    const bullets = (items) =>
      `<ul class="guide-list bullet-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

    const rankList =
      `<ul class="rank-list">` +
      e2.ranks
        .map(
          (rank) =>
            `<li><span class="rank-code">${rank.code}</span><span>${rank.name}</span></li>`
        )
        .join("") +
      `</ul>`;

    $("guide-sections").innerHTML = [
      card("Pledge of Allegiance", `<p class="guide-text">${e2.pledge}</p>`),
      card("Classroom Rules", ordered(e2.classroomRules)),
      card("Cadet Enlisted Ranks", rankList),
      card("Male Uniform", bullets(e2.maleUniform)),
      card(
        "Female Uniform",
        `${bullets(e2.femaleUniform)}<p class="guide-note">${e2.femaleUniformNote}</p>`
      ),
      card(
        "General Orders to the Sentry (1–3)",
        ordered(e2.generalOrders.map((order) => order.text))
      ),
      card("Drill Movements", ordered(e2.drillMovements)),
      card("Properly Fold the National Ensign", ordered(e2.flagFolding))
    ].join("");
  }

  /* ---------- General Orders ---------- */

  const ordersInput = $("orders-input");
  const ordersFeedback = $("orders-feedback");

  function renderOrdersReference() {
    $("orders-reference").innerHTML = levelOrders()
      .map(
        (order) =>
          `<li><span class="ref-num">${order.number}.</span><span>${order.text}</span></li>`
      )
      .join("");
  }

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
    orderState.current = pickRandom(levelOrders(), orderState.current);
    orderState.typed = "";
    orderState.result = null;
    renderOrders();
  });

  /* ---------- Chain of Command ---------- */

  const chainInput = $("chain-input");
  const chainFeedback = $("chain-feedback");

  function renderChainReference() {
    let companyShown = false;
    $("chain-reference").innerHTML = levelChain()
      .map((position) => {
        let heading = "";
        if (position.group === "company" && !companyShown) {
          companyShown = true;
          heading = `<li class="chain-ref-heading">Company Chain of Command</li>`;
        }
        const abbr = position.abbreviation ? ` (${position.abbreviation})` : "";
        const holder = position.currentHolder
          ? position.currentHolder
          : `<span class="chain-ref-blank">________</span>`;
        return `${heading}<li><span><span class="chain-ref-title">${position.title}</span>${abbr} → ${holder}</span></li>`;
      })
      .join("");
    $("chain-reference-note").hidden = state.level !== "e2";
  }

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
    chainState.current = pickRandom(quizChain(), chainState.current);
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

  /* ---------- Navigation and level selection ---------- */

  function availableScreens() {
    return activeLevel().screens;
  }

  function currentScreenFromHash() {
    const name = window.location.hash.replace(/^#/, "");
    return availableScreens().includes(name) ? name : "home";
  }

  function showScreen(name) {
    if (!availableScreens().includes(name)) name = "home";
    state.screen = name;
    ALL_SCREENS.forEach((key) => {
      screens[key].hidden = key !== name;
    });
    navButtons.forEach((button) => {
      if (button.dataset.screen === name) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
    const level = activeLevel();
    document.title =
      name === "home"
        ? level.siteTitle
        : `${SCREEN_TITLES[name]} · ${level.siteTitle}`;
    window.scrollTo(0, 0);
  }

  function navigate(name) {
    if (!availableScreens().includes(name)) return;
    if (window.location.hash === `#${name}`) {
      showScreen(name);
      return;
    }
    window.location.hash = name;
  }

  function setLevel(levelId, persist) {
    if (!StudyLevels[levelId]) return;
    state.level = levelId;
    if (persist) saveLevel(levelId);

    const level = activeLevel();
    navButtons.forEach((button) => {
      button.hidden = !level.screens.includes(button.dataset.screen);
    });

    state.orders.current = pickRandom(levelOrders(), null);
    state.orders.typed = "";
    state.orders.result = null;
    state.chain.current = pickRandom(quizChain(), null);
    state.chain.typed = "";
    state.chain.result = null;

    renderHome();
    renderOrdersReference();
    renderOrders();
    renderChainReference();
    renderChain();
    showScreen(state.screen);
  }

  levelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.level === state.level) return;
      setLevel(button.dataset.level, true);
    });
  });

  navButtons.forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.screen));
  });

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-goto]");
    if (!target) return;
    navigate(target.dataset.goto);
  });

  window.addEventListener("hashchange", () => {
    showScreen(currentScreenFromHash());
  });

  /* ---------- Initial render ---------- */

  renderGuide();
  state.colors.options = buildColorOptions();
  renderColors();
  setLevel(loadLevel(), false);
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
    StudyLevels,
    normalize,
    matchesOrder,
    nameTokens,
    matchesName
  };
}
