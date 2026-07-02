/*
  Canteen Crunch - NCEA Level 1 Commerce AS 92028 practice app.

  Teacher editing guide:
  - Change the scenario text in SCENARIO.
  - Change project costs, benefits, stakeholders, consequences, and response ideas in OPTIONS.
  - Change learning path labels in STEPS.
  - This app stores progress only in this browser with localStorage. No student data is sent anywhere.
*/

const STORAGE_KEY = "canteen-crunch-v1";
const BUDGET = 8000;
const SCHOOL_DAYS = 180;

const SCENARIO = {
  title: "Canteen Crunch",
  subtitle: "Fix the lunch rush",
  hook: "The canteen has an $8,000 improvement fund. Lunch queues are long, some students give up, and the canteen may be missing sales. Your job: recommend one option using money evidence, stakeholder thinking, consequences, and a response plan.",
  needSentence:
    "The organisation is responding to an issue and opportunity because long lunch queues affect student access and may reduce canteen sales.",
  putake:
    "The decision can connect to manaakitanga and equity because students need fair, practical access to food during the school day.",
};

const STEPS = [
  { id: "radar", label: "Spot", title: "Queue Radar", grade: "Start" },
  { id: "money", label: "Scan", title: "Money Scanner", grade: "Achieved" },
  { id: "compare", label: "Choose", title: "Decision Lab", grade: "Achieved" },
  { id: "stakeholders", label: "People", title: "Stakeholder Signals", grade: "Merit" },
  { id: "consequences", label: "Effects", title: "Consequence Dominoes", grade: "Merit" },
  { id: "response", label: "Act", title: "Response Kit", grade: "Excellence" },
  { id: "pitch", label: "Pitch", title: "Final Pitch", grade: "Review" },
];

const HOTSPOTS = [
  {
    id: "queue",
    title: "Long queue",
    clue: "Students spend too much of lunch waiting.",
    evidence: "Long queues reduce access to food and create pressure at lunchtime.",
    doodle: "01",
    required: true,
  },
  {
    id: "lost-sales",
    title: "Lost sales",
    clue: "Some students leave before buying.",
    evidence: "The canteen may miss sales when students give up before reaching the counter.",
    doodle: "$",
    required: true,
  },
  {
    id: "staff-load",
    title: "Staff pressure",
    clue: "The same staff are taking orders, payment, and serving.",
    evidence: "Staff workload may increase when the queue is compressed into a short lunch break.",
    doodle: "!",
  },
  {
    id: "fair-access",
    title: "Fair access",
    clue: "Students with clubs, duties, or buses have less time.",
    evidence: "Some students may have less access to food if they cannot wait in a long queue.",
    doodle: "=",
  },
  {
    id: "wellbeing",
    title: "Wellbeing",
    clue: "Food access affects mood, energy, and participation.",
    evidence: "Better lunch access may support student wellbeing and readiness for afternoon learning.",
    doodle: "+",
  },
  {
    id: "waste-risk",
    title: "Waste risk",
    clue: "Faster service can mean more stock is needed.",
    evidence: "The canteen must avoid over-ordering food if demand changes.",
    doodle: "?",
  },
];

/*
  OPTIONS is the main teacher-editable data structure.
  Keep actual dollar values here so the app can generate financial evidence automatically.
*/
const OPTIONS = {
  eftpos: {
    id: "eftpos",
    name: "Extra EFTPOS Lane",
    icon: "$",
    shortName: "EFTPOS lane",
    firstYearCost: 3100,
    upfrontCost: 2700,
    annualCost: 400,
    dailyExtraSales: 40,
    averageSale: 4,
    grossMargin: 0.3,
    scores: { speed: 5, budget: 5, equity: 3, wellbeing: 3 },
    financialAdvantage:
      "Lowest first-year cost and fastest payback, while leaving most of the fund available.",
    financialDisadvantage:
      "It mainly improves payment speed, not food preparation or stock availability.",
    benefit:
      "Shorter payment queue for students using cards or phones.",
    risk:
      "Students without digital payment may not benefit equally.",
    values:
      "Fairness if cash and non-card students still have a clear way to buy lunch.",
    stakeholders: [
      {
        id: "students",
        name: "Students",
        stance: "support",
        why: "they may get served faster and keep more of their lunch break.",
        value: "time and access",
        concern: "cash users may feel less included.",
      },
      {
        id: "canteen-manager",
        name: "Canteen manager",
        stance: "support",
        why: "faster payment could increase sales during the short lunch window.",
        value: "smooth operations and revenue",
        concern: "staff still need to prepare food quickly enough.",
      },
      {
        id: "finance",
        name: "Finance team",
        stance: "support",
        why: "the option costs $3,100 and leaves $4,900 of the fund.",
        value: "budget flexibility",
        concern: "terminal fees continue each year.",
      },
      {
        id: "whanau",
        name: "Whanau",
        stance: "concern",
        why: "some families may prefer cash or may not want extra digital spending pressure.",
        value: "fair access and spending control",
        concern: "students without cards may be disadvantaged.",
      },
    ],
    consequences: [
      {
        id: "eftpos-positive-org",
        text: "The canteen could earn about $8,640 extra gross profit across the year.",
        bucket: "org-positive",
        tone: "positive",
        why: "faster payment may let more students complete purchases.",
      },
      {
        id: "eftpos-negative-org",
        text: "The queue may still be slow if food preparation is the real bottleneck.",
        bucket: "org-negative",
        tone: "negative",
        why: "payment speed alone may not solve every part of service.",
      },
      {
        id: "eftpos-positive-stake",
        text: "Card-paying students may keep more lunchtime for eating and socialising.",
        bucket: "stake-positive",
        tone: "positive",
        why: "the payment step becomes quicker.",
      },
      {
        id: "eftpos-negative-stake",
        text: "Students without card or phone payment may not benefit equally.",
        bucket: "stake-negative",
        tone: "negative",
        why: "the chosen option favours one payment method.",
      },
    ],
    responses: [
      {
        action: "keep one cash lane open beside the EFTPOS lane",
        owner: "canteen manager",
        resource: "$300 for signs and queue barriers from the remaining fund",
        timing: "for the first four weeks of term",
        effect:
          "students without card payment still have a clear service pathway while the canteen tests the new lane.",
      },
      {
        action: "track wait times for both lanes",
        owner: "student duty team",
        resource: "a shared tally sheet and five minutes after lunch",
        timing: "twice a week for one month",
        effect:
          "the school can see whether payment speed is the real problem before spending more money.",
      },
    ],
  },
  preorder: {
    id: "preorder",
    name: "Pre-order Webform",
    icon: "P",
    shortName: "Pre-order",
    firstYearCost: 7000,
    upfrontCost: 6100,
    annualCost: 900,
    dailyExtraSales: 55,
    averageSale: 4.5,
    grossMargin: 0.3,
    scores: { speed: 4, budget: 2, equity: 2, wellbeing: 4 },
    financialAdvantage:
      "Highest estimated net first-year benefit because orders can be prepared before lunch.",
    financialDisadvantage:
      "Uses most of the $8,000 fund and leaves only $1,000 for fixes or follow-up costs.",
    benefit:
      "Students can order before lunch and collect faster.",
    risk:
      "Students without reliable device access may miss out.",
    values:
      "Akoranga and equity if access rules support students who cannot pre-order online.",
    stakeholders: [
      {
        id: "students",
        name: "Students",
        stance: "mixed",
        why: "many students may save time, but some may not have easy device access.",
        value: "convenience and fairness",
        concern: "access may be unequal if online ordering is the only fast route.",
      },
      {
        id: "teachers",
        name: "Teachers",
        stance: "support",
        why: "students who get food quickly may arrive calmer and on time after lunch.",
        value: "learning readiness",
        concern: "phones could become a distraction if ordering rules are unclear.",
      },
      {
        id: "finance",
        name: "Finance team",
        stance: "concern",
        why: "the first-year cost is $7,000 and only $1,000 remains.",
        value: "budget flexibility",
        concern: "there is little money left if the system needs changes.",
      },
      {
        id: "canteen-staff",
        name: "Canteen staff",
        stance: "mixed",
        why: "pre-orders help planning, but staff must manage order accuracy.",
        value: "predictable workflow",
        concern: "mistakes could create complaints during the rush.",
      },
    ],
    consequences: [
      {
        id: "preorder-positive-org",
        text: "The canteen could earn about $13,365 extra gross profit across the year.",
        bucket: "org-positive",
        tone: "positive",
        why: "pre-orders make demand easier to plan and complete.",
      },
      {
        id: "preorder-negative-org",
        text: "Only $1,000 remains, so the school has limited flexibility if setup problems occur.",
        bucket: "org-negative",
        tone: "negative",
        why: "most of the improvement fund is used immediately.",
      },
      {
        id: "preorder-positive-stake",
        text: "Students who pre-order may spend less time waiting.",
        bucket: "stake-positive",
        tone: "positive",
        why: "orders can be prepared before the rush.",
      },
      {
        id: "preorder-negative-stake",
        text: "Students without easy device access may feel the system is unfair.",
        bucket: "stake-negative",
        tone: "negative",
        why: "the faster service path depends on online access.",
      },
    ],
    responses: [
      {
        action: "set up a morning paper order box as a non-digital option",
        owner: "front office and canteen staff",
        resource: "$150 for printed slips and collection folders",
        timing: "before school each day for the first term",
        effect:
          "students without device access can still use the faster order system.",
      },
      {
        action: "run a two-week pilot with one year level",
        owner: "canteen manager and two student leaders",
        resource: "$0 extra cost using the existing form trial",
        timing: "before the full launch",
        effect:
          "the school can fix order mistakes before spending staff time on a whole-school rollout.",
      },
    ],
  },
  fridge: {
    id: "fridge",
    name: "Grab-and-go Fridge",
    icon: "G",
    shortName: "Fridge",
    firstYearCost: 5900,
    upfrontCost: 5400,
    annualCost: 500,
    dailyExtraSales: 70,
    averageSale: 2.5,
    grossMargin: 0.28,
    scores: { speed: 5, budget: 3, equity: 4, wellbeing: 5 },
    financialAdvantage:
      "Strong access benefit and leaves $2,100 for stock testing or signage.",
    financialDisadvantage:
      "Lower estimated net benefit because chilled stock can create waste.",
    benefit:
      "Students can quickly buy prepared lunches, snacks, and healthier options.",
    risk:
      "Food may be wasted if the wrong items are stocked.",
    values:
      "Manaakitanga because it improves practical food access and supports wellbeing.",
    stakeholders: [
      {
        id: "students",
        name: "Students",
        stance: "support",
        why: "they can buy food quickly without waiting for made-to-order service.",
        value: "speed and food choice",
        concern: "popular items may sell out quickly.",
      },
      {
        id: "canteen-staff",
        name: "Canteen staff",
        stance: "mixed",
        why: "prepared stock can speed service, but stock rotation matters.",
        value: "efficient service",
        concern: "waste and food safety need careful routines.",
      },
      {
        id: "finance",
        name: "Finance team",
        stance: "mixed",
        why: "the $5,900 cost is within budget and leaves $2,100, but waste could reduce profit.",
        value: "responsible spending",
        concern: "unsold food could weaken the financial benefit.",
      },
      {
        id: "whanau",
        name: "Whanau",
        stance: "support",
        why: "quick access to food may support wellbeing during the school day.",
        value: "student care",
        concern: "prices and healthy choices need to stay reasonable.",
      },
    ],
    consequences: [
      {
        id: "fridge-positive-org",
        text: "The canteen could serve more students quickly and earn about $8,820 extra gross profit.",
        bucket: "org-positive",
        tone: "positive",
        why: "ready-made items reduce the service bottleneck.",
      },
      {
        id: "fridge-negative-org",
        text: "Unsold chilled food could increase waste and reduce the financial benefit.",
        bucket: "org-negative",
        tone: "negative",
        why: "fresh stock has a shorter selling window.",
      },
      {
        id: "fridge-positive-stake",
        text: "Students with short lunch breaks may access food more fairly.",
        bucket: "stake-positive",
        tone: "positive",
        why: "grab-and-go items are faster than waiting for hot food.",
      },
      {
        id: "fridge-negative-stake",
        text: "Canteen staff may have extra food safety and stock checking work.",
        bucket: "stake-negative",
        tone: "negative",
        why: "prepared chilled items need careful rotation.",
      },
    ],
    responses: [
      {
        action: "start with a small menu of six high-demand items",
        owner: "canteen manager",
        resource: "$600 from the remaining fund for labels and first stock testing",
        timing: "for the first four weeks",
        effect:
          "the canteen can learn what sells before increasing stock and creating waste.",
      },
      {
        action: "use a daily stock checklist",
        owner: "canteen staff and one student helper",
        resource: "ten minutes after lunch and a printed stock sheet",
        timing: "every school day for one month",
        effect:
          "waste patterns are spotted early and orders can be adjusted.",
      },
    ],
  },
};

const BUCKETS = {
  "org-positive": "Positive for organisation",
  "org-negative": "Risk for organisation",
  "stake-positive": "Positive for stakeholders",
  "stake-negative": "Risk for stakeholders",
};

const DEFAULT_STATE = {
  screen: "home",
  currentStep: "radar",
  unlocked: ["radar"],
  completed: {},
  xp: 0,
  teacherMode: false,
  settings: {
    largeText: false,
    contrast: false,
    motion: true,
  },
  radar: [],
  scanned: [],
  usefulMetrics: {},
  weights: {
    speed: 4,
    budget: 3,
    equity: 4,
    wellbeing: 3,
  },
  decision: null,
  decisionReason: "",
  stakeholders: {
    support: [],
    concern: [],
  },
  consequenceBuckets: {},
  chosenPositive: null,
  chosenNegative: null,
  response: {
    action: null,
    owner: null,
    resource: null,
    timing: null,
    effect: null,
    customAction: "",
  },
  finalPitch: "",
};

let state = loadState();

const app = document.querySelector("#app");
const stepNav = document.querySelector("#stepNav");
const toast = document.querySelector("#toast");
const evidencePanel = document.querySelector("#evidencePanel");
const evidenceContent = document.querySelector("#evidenceContent");

document.addEventListener("DOMContentLoaded", init);

function init() {
  document.querySelector("#homeButton").addEventListener("click", () => {
    state.screen = "home";
    saveAndRender();
  });
  document.querySelector("#evidenceButton").addEventListener("click", openEvidence);
  document.querySelector("#largeTextToggle").addEventListener("click", () => toggleSetting("largeText"));
  document.querySelector("#contrastToggle").addEventListener("click", () => toggleSetting("contrast"));
  document.querySelector("#motionToggle").addEventListener("click", () => toggleSetting("motion"));
  document.querySelectorAll("[data-close-evidence]").forEach((button) => {
    button.addEventListener("click", closeEvidence);
  });

  app.addEventListener("click", handleAppClick);
  app.addEventListener("input", handleAppInput);
  evidenceContent.addEventListener("click", handleEvidenceClick);
  stepNav.addEventListener("click", handleNavClick);
  applySettings();
  render();
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? mergeState(DEFAULT_STATE, saved) : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function mergeState(base, saved) {
  const next = structuredClone(base);
  Object.keys(saved || {}).forEach((key) => {
    if (saved[key] && typeof saved[key] === "object" && !Array.isArray(saved[key]) && key in next) {
      next[key] = { ...next[key], ...saved[key] };
    } else {
      next[key] = saved[key];
    }
  });
  return next;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function saveAndRender() {
  saveState();
  render();
}

function render() {
  applySettings();
  renderNav();
  if (state.screen === "home") {
    app.innerHTML = renderHome();
  } else {
    const step = STEPS.find((item) => item.id === state.currentStep) || STEPS[0];
    app.innerHTML = renderStep(step);
  }
  app.focus({ preventScroll: true });
}

function renderNav() {
  stepNav.innerHTML = STEPS.map((step, index) => {
    const locked = !state.unlocked.includes(step.id);
    const classes = [
      "step-pill",
      state.currentStep === step.id && state.screen !== "home" ? "is-current" : "",
      state.completed[step.id] ? "is-done" : "",
    ]
      .filter(Boolean)
      .join(" ");
    return `
      <button class="${classes}" type="button" data-nav-step="${step.id}" ${locked ? "disabled" : ""}>
        <span>${index + 1}</span>
        <strong>${step.label}</strong>
      </button>
    `;
  }).join("");
}

function renderHome() {
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">AS 92028 practice mission</p>
        <h1>${SCENARIO.title}</h1>
        <p class="lead">${SCENARIO.hook}</p>
        <div class="hero-actions">
          <button class="primary-button" type="button" data-action="start">Start mission</button>
          <button class="secondary-button" type="button" data-action="open-evidence">Open Evidence Pack</button>
          <button class="ghost-button" type="button" data-action="toggle-teacher">
            ${state.teacherMode ? "Hide teacher notes" : "Teacher notes"}
          </button>
        </div>
        <ul class="field-tags" aria-label="Evidence moves">
          <li>Money evidence</li>
          <li>Stakeholder signals</li>
          <li>Consequence chain</li>
          <li>Specific response</li>
        </ul>
      </div>
      <figure class="hero-art-card">
        <img src="assets/canteen-hero.jpg" alt="Hand-drawn school canteen lunch queue scene">
      </figure>
    </section>

    <section class="mission-card" aria-label="How this mission works">
      <p class="eyebrow">Field manual rules</p>
      <h2>Build one recommendation, one useful move at a time.</h2>
      <div class="mission-grid">
        <div class="mission-tile">
          <strong>1. Spot the pressure</strong>
          <span>Find the issue and opportunity without overthinking it.</span>
        </div>
        <div class="mission-tile">
          <strong>2. Read the money</strong>
          <span>Use cost, money left, estimated profit, and payback.</span>
        </div>
        <div class="mission-tile">
          <strong>3. Test the people impact</strong>
          <span>Compare who benefits and who may be concerned.</span>
        </div>
        <div class="mission-tile">
          <strong>4. Pitch a response</strong>
          <span>Explain how the organisation could reduce a risk.</span>
        </div>
      </div>
      <div class="teacher-card">
        <strong>Teacher note:</strong> This is a teaching and learning tool for AS 92028 practice. It supports evidence skills for financial decision-making, stakeholder perspectives, consequences, and responses. It is not a formal assessment event.
      </div>
    </section>
  `;
}

function renderStep(step) {
  const renderer = {
    radar: renderRadar,
    money: renderMoney,
    compare: renderCompare,
    stakeholders: renderStakeholders,
    consequences: renderConsequences,
    response: renderResponse,
    pitch: renderPitch,
  }[step.id];

  return `
    <section>
      <div class="screen-head">
        <div>
          <p class="eyebrow">${step.grade} evidence move</p>
          <h2>${step.title}</h2>
          <p>${screenIntro(step.id)}</p>
        </div>
        <div class="xp-badge" aria-label="Progress points">${state.xp} XP</div>
      </div>
      ${renderer ? renderer() : ""}
      ${renderTeacherNote(step.id)}
    </section>
  `;
}

function screenIntro(id) {
  const intros = {
    radar: "Tap the evidence hotspots. You are not writing an essay yet - just finding what matters.",
    money: "Inspect the three options like a Commerce analyst. Stamp the data that helps decision-making.",
    compare: "Adjust the decision dials, then choose the option you can justify.",
    stakeholders: "Listen to the people affected by the decision. Pin one supporter and one concern.",
    consequences: "Sort the likely effects. Strong recommendations include both upside and risk.",
    response: "Build a response plan that is specific enough to actually happen.",
    pitch: "Review your evidence and copy a final practice answer.",
  };
  return intros[id] || "";
}

function renderRadar() {
  const selected = new Set(state.radar);
  const canContinue = selected.has("queue") && selected.has("lost-sales") && selected.size >= 3;
  return `
    <div class="two-column">
      <div class="activity-card">
        <div class="hotspot-grid">
          ${HOTSPOTS.map((spot) => `
            <button
              class="hotspot-card ${selected.has(spot.id) ? "is-selected" : ""} ${spot.required ? "is-required" : ""}"
              type="button"
              data-action="toggle-hotspot"
              data-id="${spot.id}"
              data-doodle="${spot.doodle}"
              aria-pressed="${selected.has(spot.id)}"
            >
              <strong>${spot.title}</strong>
              <p>${spot.clue}</p>
            </button>
          `).join("")}
        </div>
        ${renderRadarFeedback(canContinue)}
        <div class="button-row">
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Lock in the pressure points</button>
          <button class="ghost-button" type="button" data-action="reset-radar">Reset picks</button>
        </div>
      </div>
      <aside class="mini-card">
        <p class="eyebrow">What gets saved</p>
        <h3>Need / issue / opportunity</h3>
        <p>${escapeHtml(buildNeedEvidence())}</p>
        <div class="status-line">
          <span class="status-chip ${selected.has("queue") ? "is-ready" : ""}">Queue issue</span>
          <span class="status-chip ${selected.has("lost-sales") ? "is-ready" : ""}">Money opportunity</span>
          <span class="status-chip ${selected.size >= 3 ? "is-ready" : ""}">Third clue</span>
        </div>
      </aside>
    </div>
  `;
}

function renderRadarFeedback(canContinue) {
  if (canContinue) {
    return `<div class="feedback-card good"><strong>Good scan.</strong> You found the queue issue, the money opportunity, and another stakeholder pressure.</div>`;
  }
  return `<div class="feedback-card warn"><strong>Find three clues.</strong> Include the long queue and lost sales so your decision starts from a real organisational pressure.</div>`;
}

function renderMoney() {
  const scanned = new Set(state.scanned);
  const complete = Object.keys(OPTIONS).every((id) => scanned.has(id)) && Object.keys(state.usefulMetrics).length >= 2;
  return `
    <div class="activity-card">
      <div class="two-column">
        <div>
          <figure class="wide-asset">
            <img src="assets/option-sketches.jpg" alt="Hand-drawn sketches of the three canteen improvement options">
            <figcaption class="asset-caption">
              <strong>Three options. One fund.</strong>
              <span>${money(BUDGET)} available</span>
            </figcaption>
          </figure>
        </div>
        <div class="metric-grid">
          ${Object.values(OPTIONS).map((option) => renderOptionScanner(option, scanned.has(option.id))).join("")}
        </div>
      </div>
      <div class="button-row">
        <button class="primary-button" type="button" data-action="complete-step" ${complete ? "" : "disabled"}>Continue to the decision lab</button>
      </div>
      <p class="unlock-note">To continue: scan all three options and stamp useful data for at least two options.</p>
    </div>
  `;
}

function renderOptionScanner(option, isScanned) {
  const metric = state.usefulMetrics[option.id];
  return `
    <article class="option-card ${isScanned ? "is-selected" : ""}">
      <span class="option-icon" aria-hidden="true">${option.icon}</span>
      <h3>${option.name}</h3>
      <p>${option.benefit}</p>
      <div class="scan-row">
        <span class="money-stamp">${money(option.firstYearCost)} cost</span>
        <span class="money-stamp">${money(moneyLeft(option))} left</span>
      </div>
      ${isScanned ? `
        <div class="scan-row">
          <span class="status-chip">Gross profit: ${money(grossProfit(option))}</span>
          <span class="status-chip">Net benefit: ${money(netBenefit(option))}</span>
          <span class="status-chip">Payback: ${paybackDays(option)} days</span>
        </div>
        <p><strong>Advantage:</strong> ${option.financialAdvantage}</p>
        <p><strong>Watch:</strong> ${option.financialDisadvantage}</p>
        <div class="scan-row" aria-label="Stamp useful data">
          ${["cost", "money-left", "net-benefit", "payback"].map((item) => `
            <button class="choice-button ${metric === item ? "is-selected" : ""}" type="button" data-action="stamp-metric" data-id="${option.id}" data-metric="${item}">
              ${metricLabel(item)}
            </button>
          `).join("")}
        </div>
      ` : `
        <button class="secondary-button" type="button" data-action="scan-option" data-id="${option.id}">Scan data</button>
      `}
    </article>
  `;
}

function renderCompare() {
  const scores = scoreOptions();
  const recommended = scores[0];
  const decision = state.decision ? OPTIONS[state.decision] : null;
  const canContinue = Boolean(decision);
  return `
    <div class="two-column">
      <div class="activity-card">
        <p class="eyebrow">Decision dials</p>
        <div class="slider-lab">
          ${renderSlider("speed", "Speed up service")}
          ${renderSlider("budget", "Keep budget flexible")}
          ${renderSlider("equity", "Fair access")}
          ${renderSlider("wellbeing", "Wellbeing")}
        </div>
        <div class="feedback-card">
          <strong>Current recommendation:</strong> ${OPTIONS[recommended.id].name}
          <p>Based on your dials, this option scores ${recommended.score} points.</p>
        </div>
      </div>
      <div class="activity-card">
        <p class="eyebrow">Choose the decision you can defend</p>
        <div class="score-board">
          ${scores.map((item) => {
            const option = OPTIONS[item.id];
            return `
              <button class="option-card ${state.decision === option.id ? "is-selected" : ""}" type="button" data-action="choose-decision" data-id="${option.id}">
                <span class="option-icon" aria-hidden="true">${option.icon}</span>
                <h3>${option.name}</h3>
                <div class="score-row">
                  <span>Fit score</span>
                  <span class="score-track"><span class="score-fill" style="width:${item.percent}%"></span></span>
                  <strong>${item.score}</strong>
                </div>
                <p>${financialSentence(option)}</p>
              </button>
            `;
          }).join("")}
        </div>
        ${decision ? `
          <div class="chain-preview">
            <strong>Your decision so far:</strong>
            <p>${escapeHtml(buildDecisionEvidence())}</p>
          </div>
        ` : ""}
        <div class="button-row">
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Use this decision</button>
        </div>
      </div>
    </div>
  `;
}

function renderSlider(key, label) {
  return `
    <label class="slider-row">
      <span>${label}</span>
      <input type="range" min="1" max="5" value="${state.weights[key]}" data-action="weight" data-key="${key}">
      <strong>${state.weights[key]}</strong>
    </label>
  `;
}

function renderStakeholders() {
  const option = getDecisionOption();
  if (!option) return renderLockedMessage("Choose an option in the Decision Lab first.");
  const support = new Set(state.stakeholders.support);
  const concern = new Set(state.stakeholders.concern);
  const canContinue = support.size >= 1 && concern.size >= 1;
  return `
    <div class="two-column">
      <div class="activity-card">
        <div class="message-stack">
          ${option.stakeholders.map((person) => `
            <article class="stakeholder-card ${support.has(person.id) || concern.has(person.id) ? "is-selected" : ""}" data-doodle="${person.stance === "support" ? "+" : person.stance === "concern" ? "!" : "~"}">
              <h3>${person.name}</h3>
              <div class="message-bubble">
                They may ${person.stance === "support" ? "support" : person.stance === "concern" ? "be concerned about" : "have a mixed view of"} ${option.shortName} because ${person.why}
              </div>
              <p><strong>They value:</strong> ${person.value}</p>
              <p><strong>Possible concern:</strong> ${person.concern}</p>
              <div class="scan-row">
                <button class="choice-button ${support.has(person.id) ? "is-selected" : ""}" type="button" data-action="pin-stakeholder" data-kind="support" data-id="${person.id}">Pin as support</button>
                <button class="choice-button ${concern.has(person.id) ? "is-selected" : ""}" type="button" data-action="pin-stakeholder" data-kind="concern" data-id="${person.id}">Pin as concern</button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
      <aside class="mini-card">
        <p class="eyebrow">Stakeholder evidence</p>
        <h3>Who + why</h3>
        <p>${escapeHtml(buildStakeholderEvidence())}</p>
        <div class="status-line">
          <span class="status-chip ${support.size ? "is-ready" : ""}">Supporter pinned</span>
          <span class="status-chip ${concern.size ? "is-ready" : ""}">Concern pinned</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Save people impact</button>
        </div>
      </aside>
    </div>
  `;
}

function renderConsequences() {
  const option = getDecisionOption();
  if (!option) return renderLockedMessage("Choose an option in the Decision Lab first.");
  const allSorted = option.consequences.every((card) => state.consequenceBuckets[card.id] === card.bucket);
  const hasPositive = Boolean(state.chosenPositive);
  const hasNegative = Boolean(state.chosenNegative);
  const canContinue = allSorted && hasPositive && hasNegative;
  return `
    <div class="activity-card">
      <div class="consequence-grid">
        ${option.consequences.map((card) => renderConsequenceCard(card)).join("")}
      </div>
      <div class="bucket-board" aria-label="Sorted consequence summary">
        ${Object.entries(BUCKETS).map(([bucket, label]) => `
          <section class="bucket">
            <h3>${label}</h3>
            <div class="bucket-list">
              ${option.consequences
                .filter((card) => state.consequenceBuckets[card.id] === bucket)
                .map((card) => `<span class="status-chip ${card.bucket === bucket ? "is-ready" : ""}">${shortConsequence(card.text)}</span>`)
                .join("") || "<p>No cards yet.</p>"}
            </div>
          </section>
        `).join("")}
      </div>
      <div class="chain-preview">
        <strong>Cause - effect chain:</strong>
        <p>${escapeHtml(buildConsequenceEvidence())}</p>
      </div>
      <div class="button-row">
        <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Continue to response kit</button>
      </div>
      <p class="unlock-note">Sort every card into the correct bucket, then star one positive and one risk.</p>
    </div>
  `;
}

function renderConsequenceCard(card) {
  const chosenBucket = state.consequenceBuckets[card.id];
  const correct = chosenBucket === card.bucket;
  return `
    <article class="consequence-card ${correct ? "is-selected" : ""}" data-doodle="${card.tone === "positive" ? "+" : "!"}">
      <h3>${card.tone === "positive" ? "Possible upside" : "Possible risk"}</h3>
      <p>${card.text}</p>
      <p><strong>Why:</strong> ${card.why}</p>
      <div class="scan-row">
        ${Object.entries(BUCKETS).map(([bucket, label]) => `
          <button class="choice-button ${chosenBucket === bucket ? "is-selected" : ""}" type="button" data-action="sort-consequence" data-id="${card.id}" data-bucket="${bucket}">
            ${label}
          </button>
        `).join("")}
      </div>
      <div class="scan-row">
        <button class="choice-button ${state.chosenPositive === card.id ? "is-selected" : ""}" type="button" data-action="star-consequence" data-kind="positive" data-id="${card.id}" ${card.tone === "positive" ? "" : "disabled"}>Star positive</button>
        <button class="choice-button ${state.chosenNegative === card.id ? "is-selected" : ""}" type="button" data-action="star-consequence" data-kind="negative" data-id="${card.id}" ${card.tone === "negative" ? "" : "disabled"}>Star risk</button>
      </div>
    </article>
  `;
}

function renderResponse() {
  const option = getDecisionOption();
  if (!option) return renderLockedMessage("Choose an option in the Decision Lab first.");
  const negative = findConsequence(state.chosenNegative);
  if (!negative) return renderLockedMessage("Star a negative consequence in Consequence Dominoes first.");
  const response = state.response;
  const canContinue = response.action && response.owner && response.resource && response.timing && response.effect && !detectVague(response.customAction);
  const actions = option.responses.map((item) => item.action);
  const owners = unique(option.responses.map((item) => item.owner).concat(["student leaders", "finance team"]));
  const resources = unique(option.responses.map((item) => item.resource).concat([`${money(Math.min(1000, moneyLeft(option)))} from the remaining fund`]));
  const timings = unique(option.responses.map((item) => item.timing).concat(["by the end of the first month"]));
  const effects = unique(option.responses.map((item) => item.effect));
  return `
    <div class="two-column">
      <div class="activity-card">
        <p class="eyebrow">Risk selected</p>
        <h3>${negative.text}</h3>
        <p>Build a response with action, owner, resource, timing, and effect.</p>
        ${renderKit("action", "Action", actions)}
        ${renderKit("owner", "Owner", owners)}
        ${renderKit("resource", "Cost or resource", resources)}
        ${renderKit("timing", "Timing", timings)}
        ${renderKit("effect", "How it reduces the risk", effects)}
        <label class="mini-card" style="display:block; margin-top:14px;">
          <strong>Optional: write your own action</strong>
          <textarea class="text-area" style="min-height:110px; margin-top:10px;" data-action="custom-response" placeholder="Example: use $600 from the remaining fund for signs and a four-week trial.">${escapeHtml(response.customAction || "")}</textarea>
        </label>
        ${renderVagueFeedback(response.customAction)}
      </div>
      <aside class="activity-card">
        <p class="eyebrow">Response preview</p>
        <div class="pitch-preview">
          <p>${escapeHtml(buildResponseEvidence())}</p>
        </div>
        <div class="status-line">
          <span class="status-chip ${response.action ? "is-ready" : ""}">Action</span>
          <span class="status-chip ${response.owner ? "is-ready" : ""}">Owner</span>
          <span class="status-chip ${response.resource ? "is-ready" : ""}">Resource</span>
          <span class="status-chip ${response.timing ? "is-ready" : ""}">Timing</span>
          <span class="status-chip ${response.effect ? "is-ready" : ""}">Effect</span>
        </div>
        <div class="button-row">
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Save response plan</button>
        </div>
      </aside>
    </div>
  `;
}

function renderKit(key, title, values) {
  return `
    <section style="margin-top:16px;">
      <h3>${title}</h3>
      <div class="kit-grid">
        ${values.map((value) => `
          <button class="kit-card ${state.response[key] === value ? "is-selected" : ""}" type="button" data-action="choose-kit" data-key="${key}" data-value="${escapeAttr(value)}">
            <strong>${value}</strong>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderVagueFeedback(text) {
  if (!text) {
    return `<div class="feedback-card warn"><strong>Specific beats vague.</strong> A strong response says who does what, when, using what money or resource.</div>`;
  }
  if (detectVague(text)) {
    return `<div class="feedback-card bad"><strong>Too vague.</strong> Try adding the person or team, timing, and a real resource.</div>`;
  }
  return `<div class="feedback-card good"><strong>Specific enough to test.</strong> This is moving toward response analysis.</div>`;
}

function renderPitch() {
  const finalText = state.finalPitch || buildFinalPitch();
  const readiness = evidenceReadiness();
  return `
    <div class="two-column">
      <div class="activity-card">
        <p class="eyebrow">Final practice answer</p>
        <textarea class="text-area" data-action="final-pitch">${escapeHtml(finalText)}</textarea>
        <div class="button-row">
          <button class="primary-button" type="button" data-action="copy-final">Copy final answer</button>
          <button class="secondary-button" type="button" data-action="print">Print</button>
          <button class="ghost-button" type="button" data-action="complete-step">Finish mission</button>
        </div>
      </div>
      <aside class="activity-card">
        <p class="eyebrow">Evidence readiness check</p>
        <div class="status-line">
          ${readiness.map((item) => `<span class="status-chip ${item.ready ? "is-ready" : ""}">${item.label}</span>`).join("")}
        </div>
        <div class="pitch-preview">
          <strong>Saved evidence pack</strong>
          <p>${escapeHtml(buildNeedEvidence())}</p>
          <p>${escapeHtml(buildDecisionEvidence())}</p>
          <p>${escapeHtml(buildStakeholderEvidence())}</p>
          <p>${escapeHtml(buildConsequenceEvidence())}</p>
          <p>${escapeHtml(buildResponseEvidence())}</p>
        </div>
      </aside>
    </div>
  `;
}

function renderLockedMessage(message) {
  return `
    <div class="activity-card">
      <h3>Locked for now</h3>
      <p>${message}</p>
      <button class="primary-button" type="button" data-action="go-current">Go back to current task</button>
    </div>
  `;
}

function renderTeacherNote(id) {
  const notes = {
    radar:
      "Purpose: keep need / issue / opportunity short. Misconception: students may say only 'it is good'. Prompt: What pressure is the organisation actually responding to?",
    money:
      "Purpose: Achieved evidence with dollar values from a simple financial tool. Misconception: students quote benefits without interpreting the money.",
    compare:
      "Purpose: decision-making using financial and non-financial priorities. Prompt: Which number makes your choice reasonable?",
    stakeholders:
      "Purpose: Merit evidence through stakeholder perspectives. Prompt: Who benefits, who worries, and why?",
    consequences:
      "Purpose: Merit evidence through organisation and stakeholder consequences. Prompt: What happens because of this decision?",
    response:
      "Purpose: Excellence evidence through a specific response to a consequence. Prompt: Who will do what, using what resource, and how does it reduce the risk?",
    pitch:
      "Purpose: practice assembling evidence. Boundary: this is teaching and learning, not the formal assessment event.",
  };
  return `
    <div class="teacher-toggle">
      <button class="ghost-button" type="button" data-action="toggle-teacher">${state.teacherMode ? "Hide teacher note" : "Show teacher note"}</button>
    </div>
    <aside class="teacher-card">
      <strong>Teacher note:</strong> ${notes[id] || ""}
    </aside>
  `;
}

function handleNavClick(event) {
  const button = event.target.closest("[data-nav-step]");
  if (!button) return;
  const step = button.dataset.navStep;
  if (!state.unlocked.includes(step)) return;
  state.screen = "step";
  state.currentStep = step;
  saveAndRender();
}

function handleAppClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "start") {
    state.screen = "step";
    state.currentStep = firstUnlockedStep();
    saveAndRender();
    return;
  }
  if (action === "open-evidence") {
    openEvidence();
    return;
  }
  if (action === "toggle-teacher") {
    state.teacherMode = !state.teacherMode;
    saveAndRender();
    return;
  }
  if (action === "toggle-hotspot") {
    toggleArrayValue(state.radar, target.dataset.id);
    saveAndRender();
    return;
  }
  if (action === "reset-radar") {
    state.radar = [];
    saveAndRender();
    return;
  }
  if (action === "scan-option") {
    addUnique(state.scanned, target.dataset.id);
    showToast("Data scanned. Stamp the strongest number.");
    saveAndRender();
    return;
  }
  if (action === "stamp-metric") {
    state.usefulMetrics[target.dataset.id] = target.dataset.metric;
    showToast(`${metricLabel(target.dataset.metric)} saved.`);
    saveAndRender();
    return;
  }
  if (action === "choose-decision") {
    const previousDecision = state.decision;
    state.decision = target.dataset.id;
    if (previousDecision && previousDecision !== state.decision) resetDecisionDependentWork();
    showToast(`${OPTIONS[state.decision].shortName} selected.`);
    saveAndRender();
    return;
  }
  if (action === "pin-stakeholder") {
    const kind = target.dataset.kind;
    const other = kind === "support" ? "concern" : "support";
    removeValue(state.stakeholders[other], target.dataset.id);
    toggleArrayValue(state.stakeholders[kind], target.dataset.id);
    saveAndRender();
    return;
  }
  if (action === "sort-consequence") {
    state.consequenceBuckets[target.dataset.id] = target.dataset.bucket;
    const card = findConsequence(target.dataset.id);
    showToast(card.bucket === target.dataset.bucket ? "Correct bucket." : "Try another bucket. Think who is affected.");
    saveAndRender();
    return;
  }
  if (action === "star-consequence") {
    if (target.dataset.kind === "positive") state.chosenPositive = target.dataset.id;
    if (target.dataset.kind === "negative") state.chosenNegative = target.dataset.id;
    saveAndRender();
    return;
  }
  if (action === "choose-kit") {
    state.response[target.dataset.key] = target.dataset.value;
    saveAndRender();
    return;
  }
  if (action === "complete-step") {
    completeCurrentStep();
    return;
  }
  if (action === "go-current") {
    state.screen = "step";
    state.currentStep = firstUnlockedStep();
    saveAndRender();
    return;
  }
  if (action === "copy-final") {
    const text = state.finalPitch || buildFinalPitch();
    copyText(text);
    return;
  }
  if (action === "print") {
    window.print();
  }
}

function handleAppInput(event) {
  const target = event.target;
  if (target.dataset.action === "weight") {
    state.weights[target.dataset.key] = Number(target.value);
    saveAndRender();
  }
  if (target.dataset.action === "custom-response") {
    state.response.customAction = target.value;
    saveState();
    render();
  }
  if (target.dataset.action === "final-pitch") {
    state.finalPitch = target.value;
    saveState();
  }
}

function completeCurrentStep() {
  const stepId = state.currentStep;
  state.completed[stepId] = true;
  state.xp = Math.max(state.xp, (Object.keys(state.completed).length) * 20);
  const currentIndex = STEPS.findIndex((step) => step.id === stepId);
  const nextStep = STEPS[currentIndex + 1];
  if (nextStep) {
    addUnique(state.unlocked, nextStep.id);
    state.currentStep = nextStep.id;
    showToast(`Unlocked: ${nextStep.title}`);
  } else {
    showToast("Mission complete. Final answer ready.");
  }
  state.screen = "step";
  saveAndRender();
}

function firstUnlockedStep() {
  const lastDoneIndex = STEPS.reduce((last, step, index) => state.completed[step.id] ? index : last, -1);
  return STEPS[Math.min(lastDoneIndex + 1, STEPS.length - 1)].id;
}

function openEvidence() {
  evidenceContent.innerHTML = renderEvidencePack();
  evidencePanel.classList.add("is-open");
  evidencePanel.setAttribute("aria-hidden", "false");
}

function closeEvidence() {
  evidencePanel.classList.remove("is-open");
  evidencePanel.setAttribute("aria-hidden", "true");
}

function renderEvidencePack() {
  return `
    <div class="evidence-grid">
      ${evidenceCard("Pressure", buildNeedEvidence())}
      ${evidenceCard("Pūtake / value", SCENARIO.putake)}
      ${evidenceCard("Financial decision", buildDecisionEvidence())}
      ${evidenceCard("Stakeholders", buildStakeholderEvidence())}
      ${evidenceCard("Consequences", buildConsequenceEvidence())}
      ${evidenceCard("Response", buildResponseEvidence())}
    </div>
    <section class="pitch-preview">
      <h3>Final answer draft</h3>
      ${renderPlainParagraphs(buildFinalPitch())}
      <div class="button-row">
        <button class="primary-button" type="button" data-copy-evidence>Copy draft</button>
      </div>
    </section>
  `;
}

function renderPlainParagraphs(text) {
  return String(text)
    .split(/\n+/)
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function handleEvidenceClick(event) {
  if (event.target.closest("[data-copy-evidence]")) {
    copyText(state.finalPitch || buildFinalPitch());
  }
}

function evidenceCard(title, text) {
  return `
    <article class="evidence-card">
      <h3>${title}</h3>
      <p>${escapeHtml(text)}</p>
    </article>
  `;
}

function toggleSetting(key) {
  state.settings[key] = !state.settings[key];
  saveAndRender();
}

function applySettings() {
  document.body.classList.toggle("large-text", state.settings.largeText);
  document.body.classList.toggle("high-contrast", state.settings.contrast);
  document.body.classList.toggle("reduce-motion", !state.settings.motion);
  document.body.classList.toggle("teacher-mode", state.teacherMode);
  document.querySelector("#largeTextToggle").setAttribute("aria-pressed", String(state.settings.largeText));
  document.querySelector("#contrastToggle").setAttribute("aria-pressed", String(state.settings.contrast));
  document.querySelector("#motionToggle").setAttribute("aria-pressed", String(!state.settings.motion));
}

function buildNeedEvidence() {
  const selected = HOTSPOTS.filter((spot) => state.radar.includes(spot.id));
  if (!selected.length) return SCENARIO.needSentence;
  return `${SCENARIO.needSentence} Evidence spotted: ${selected.map((spot) => spot.evidence).join(" ")}`;
}

function buildDecisionEvidence() {
  const option = getDecisionOption();
  if (!option) return "No decision selected yet.";
  return `The canteen should choose ${option.name}. It costs ${money(option.firstYearCost)} in the first year, leaves ${money(moneyLeft(option))} from the ${money(BUDGET)} fund, and has an estimated net first-year benefit of ${money(netBenefit(option))}. This supports the decision because ${option.financialAdvantage.toLowerCase()}`;
}

function buildStakeholderEvidence() {
  const option = getDecisionOption();
  if (!option) return "No stakeholder evidence yet.";
  const support = state.stakeholders.support.map((id) => option.stakeholders.find((item) => item.id === id)).filter(Boolean);
  const concern = state.stakeholders.concern.map((id) => option.stakeholders.find((item) => item.id === id)).filter(Boolean);
  if (!support.length && !concern.length) return "Pin one supporter and one concern to build stakeholder evidence.";
  const parts = [];
  if (support[0]) parts.push(`${support[0].name} may support ${option.shortName} because ${support[0].why}`);
  if (concern[0]) parts.push(`${concern[0].name} may be concerned because ${concern[0].concern}`);
  return parts.join(" ");
}

function buildConsequenceEvidence() {
  const positive = findConsequence(state.chosenPositive);
  const negative = findConsequence(state.chosenNegative);
  const option = getDecisionOption();
  if (!option || (!positive && !negative)) return "No consequence selected yet.";
  const parts = [];
  if (positive) parts.push(`Because the canteen chooses ${option.shortName}, ${positive.text.toLowerCase()}`);
  if (negative) parts.push(`A risk is that ${negative.text.toLowerCase()}`);
  return parts.join(" ");
}

function buildResponseEvidence() {
  const negative = findConsequence(state.chosenNegative);
  const response = state.response;
  if (!negative) return "Choose a negative consequence first.";
  if (!(response.action && response.owner && response.resource && response.timing && response.effect)) {
    return `To respond to "${negative.text}", choose an action, owner, resource, timing, and effect.`;
  }
  const action = response.customAction && !detectVague(response.customAction) ? response.customAction : response.action;
  return `To respond to "${negative.text}", the school could ${action}. The ${response.owner} could use ${response.resource} ${response.timing}. This would reduce the consequence because ${response.effect}`;
}

function buildFinalPitch() {
  return [
    buildNeedEvidence(),
    SCENARIO.putake,
    buildDecisionEvidence(),
    buildStakeholderEvidence(),
    buildConsequenceEvidence(),
    buildResponseEvidence(),
  ].join("\n\n");
}

function evidenceReadiness() {
  return [
    { label: "Need / issue / opportunity", ready: state.radar.length >= 3 },
    { label: "Dollar values", ready: Boolean(state.decision) },
    { label: "Financial tool data", ready: Object.keys(state.usefulMetrics).length >= 2 },
    { label: "Stakeholder support", ready: state.stakeholders.support.length >= 1 },
    { label: "Stakeholder concern", ready: state.stakeholders.concern.length >= 1 },
    { label: "Positive consequence", ready: Boolean(state.chosenPositive) },
    { label: "Negative consequence", ready: Boolean(state.chosenNegative) },
    { label: "Specific response", ready: Boolean(state.response.action && state.response.owner && state.response.resource && state.response.timing && state.response.effect) },
  ];
}

function resetDecisionDependentWork() {
  state.stakeholders = structuredClone(DEFAULT_STATE.stakeholders);
  state.consequenceBuckets = {};
  state.chosenPositive = null;
  state.chosenNegative = null;
  state.response = structuredClone(DEFAULT_STATE.response);
  state.finalPitch = "";
  ["stakeholders", "consequences", "response", "pitch"].forEach((id) => {
    delete state.completed[id];
  });
}

function scoreOptions() {
  const weights = state.weights;
  const rows = Object.values(OPTIONS).map((option) => {
    const score =
      option.scores.speed * weights.speed +
      option.scores.budget * weights.budget +
      option.scores.equity * weights.equity +
      option.scores.wellbeing * weights.wellbeing;
    return { id: option.id, score };
  }).sort((a, b) => b.score - a.score);
  const max = Math.max(...rows.map((row) => row.score), 1);
  return rows.map((row) => ({ ...row, percent: Math.max(8, Math.round((row.score / max) * 100)) }));
}

function grossProfit(option) {
  return option.dailyExtraSales * option.averageSale * option.grossMargin * SCHOOL_DAYS;
}

function netBenefit(option) {
  return grossProfit(option) - option.firstYearCost;
}

function paybackDays(option) {
  const dailyGrossProfit = option.dailyExtraSales * option.averageSale * option.grossMargin;
  return Math.ceil(option.firstYearCost / dailyGrossProfit);
}

function moneyLeft(option) {
  return BUDGET - option.firstYearCost;
}

function financialSentence(option) {
  return `${money(option.firstYearCost)} first-year cost, ${money(moneyLeft(option))} left, ${money(grossProfit(option))} estimated gross profit.`;
}

function metricLabel(metric) {
  const labels = {
    cost: "First-year cost",
    "money-left": "Money left",
    "net-benefit": "Net benefit",
    payback: "Payback days",
  };
  return labels[metric] || metric;
}

function getDecisionOption() {
  return state.decision ? OPTIONS[state.decision] : null;
}

function findConsequence(id) {
  const option = getDecisionOption();
  if (!option || !id) return null;
  return option.consequences.find((item) => item.id === id) || null;
}

function shortConsequence(text) {
  return text.length > 78 ? `${text.slice(0, 75)}...` : text;
}

function detectVague(text) {
  if (!text) return false;
  const vague = [
    "communicate better",
    "raise awareness",
    "tell students",
    "make a plan",
    "monitor it",
    "be careful",
    "improve it",
    "manage it",
    "support students",
  ];
  return vague.some((phrase) => text.toLowerCase().includes(phrase));
}

function addUnique(array, value) {
  if (!array.includes(value)) array.push(value);
}

function removeValue(array, value) {
  const index = array.indexOf(value);
  if (index >= 0) array.splice(index, 1);
}

function toggleArrayValue(array, value) {
  if (array.includes(value)) removeValue(array, value);
  else array.push(value);
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function money(value) {
  return value.toLocaleString("en-NZ", {
    style: "currency",
    currency: "NZD",
    maximumFractionDigits: 0,
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      showToast("Copied.");
      return;
    }
  } catch {
    // Fall through to the selection fallback below.
  }

  const visibleAnswer = document.querySelector("[data-action='final-pitch']");
  const area = visibleAnswer || document.createElement("textarea");
  if (!visibleAnswer) {
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.append(area);
  }
  area.focus();
  area.select();
  const copied = document.execCommand("copy");
  if (!visibleAnswer) area.remove();
  if (copied) {
    showToast("Copied.");
  } else {
    showToast("Copy blocked. Text selected - press Cmd/Ctrl+C.");
  }
}
