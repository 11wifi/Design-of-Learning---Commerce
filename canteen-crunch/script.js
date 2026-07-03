/*
  Canteen Crunch - NCEA Level 1 Commerce AS 92028 practice app.

  Teacher editing guide:
  - Change the scenario text in SCENARIO.
  - Change project costs, benefits, stakeholders, consequences, and response ideas in OPTIONS.
  - Change learning path labels in STEPS.
  - This app stores progress only in this browser with localStorage. No student data is sent anywhere.
*/

const STORAGE_KEY = "canteen-crunch-v2";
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
  { id: "radar", label: "Problem", title: "What problem is the canteen trying to solve?", grade: "Start" },
  { id: "money", label: "Money", title: "Which option has the strongest money evidence?", grade: "Achieved" },
  { id: "compare", label: "Choose", title: "Choose one option and justify it", grade: "Achieved" },
  { id: "stakeholders", label: "People", title: "Who is affected by the decision?", grade: "Merit" },
  { id: "consequences", label: "Effects", title: "What could happen because of this choice?", grade: "Merit" },
  { id: "response", label: "Response", title: "How could the school reduce a risk?", grade: "Excellence" },
  { id: "pitch", label: "Answer", title: "Build a paper-test style answer", grade: "Review" },
];

const STEP_ART = {
  radar: {
    src: "assets/problem-sketch.jpg",
    alt: "Hand-drawn canteen scene showing a long queue, clock, and missed sales clues.",
    caption: "Look for the pressure points before choosing a solution.",
  },
  money: {
    src: "assets/option-sketches.jpg",
    alt: "Hand-drawn sketches of the three canteen improvement options.",
    caption: "Compare the three options using real dollar values.",
  },
  compare: {
    src: "assets/option-sketches.jpg",
    alt: "Hand-drawn sketches of an EFTPOS lane, pre-order webform, and grab-and-go fridge.",
    caption: "A strong choice balances money, access, and risk.",
  },
  stakeholders: {
    src: "assets/people-effects-sketch.jpg",
    alt: "Hand-drawn groups of people thinking about canteen decision impacts.",
    caption: "Different people can see the same decision differently.",
  },
  consequences: {
    src: "assets/people-effects-sketch.jpg",
    alt: "Hand-drawn consequence cards flowing from a canteen decision to stakeholders.",
    caption: "Effects can be positive or negative, and can affect the school or people.",
  },
  response: {
    src: "assets/final-answer-sketch.jpg",
    alt: "Hand-drawn students assembling evidence cards into a final answer.",
    caption: "A response is strongest when it names a real action, owner, resource, and time.",
  },
  pitch: {
    src: "assets/final-answer-sketch.jpg",
    alt: "Hand-drawn final answer planning scene with evidence cards.",
    caption: "The game builds toward a paper-test style written response.",
  },
};

const TASK_GUIDES = {
  radar: {
    task: "Choose three clues that explain why the canteen needs to make a decision.",
    steps: ["Pick Long queue.", "Pick Lost sales.", "Pick one more clue that affects people or the organisation."],
    win: "You are ready when you have chosen Long queue, Lost sales, and one extra clue.",
    hint: "Start with what is visible: students wait too long, some do not buy food, and the canteen may lose income. That gives you the issue and opportunity.",
  },
  money: {
    task: "Open the money facts for all three options, then choose the two facts that best support a decision.",
    steps: ["Click Show money facts on each option.", "Look at cost, money left, net benefit, and payback.", "Choose the strongest evidence for at least two options."],
    win: "You are ready when all three option cards are open and at least two useful money facts are selected.",
    hint: "A useful money fact helps explain a decision. Cost tells affordability. Money left shows flexibility. Net benefit shows estimated financial return. Payback shows how quickly the option could recover its cost.",
  },
  compare: {
    task: "Choose the option you could defend in a written answer.",
    steps: ["Use the sliders to show what matters most.", "Read the recommended option.", "Choose one final option."],
    win: "You are ready when one option is selected as your final decision.",
    hint: "Do not just pick the cheapest option. Ask: does it solve the queue problem, fit the budget, consider fairness, and leave a risk the school can manage?",
  },
  stakeholders: {
    task: "Choose one person or group likely to support the decision and one likely to have a concern.",
    steps: ["Read each reaction.", "Choose one supporter.", "Choose one concern."],
    win: "You are ready when you have saved one supporter and one concern.",
    hint: "A stakeholder answer needs WHO and WHY. Example: Students may support the fridge because it helps them get food faster during lunch.",
  },
  consequences: {
    task: "Put each effect into the best group, then save one positive effect and one risk.",
    steps: ["Decide if the effect is about the organisation or people.", "Decide if it is positive or a risk.", "Save one positive effect and one risk for your final answer."],
    win: "You are ready when each effect has a group, plus one positive effect and one risk are saved.",
    hint: "Organisation effects are about the school/canteen as a business. Stakeholder effects are about people such as students, staff, whanau, or finance staff.",
  },
  response: {
    task: "Build a response plan for the risk you saved.",
    steps: ["Choose the action.", "Choose who will do it.", "Choose the money, resource, or time needed.", "Explain how it reduces the risk."],
    win: "You are ready when your response includes action, owner, resource, timing, and effect.",
    hint: "A vague response says 'be careful' or 'tell students'. A strong response says who does what, when, using what money or resource.",
  },
  pitch: {
    task: "Copy, edit, or print a final answer that sounds like a practice paper response.",
    steps: ["Check the evidence list.", "Read the generated answer.", "Edit it so it sounds like you."],
    win: "You are ready when the final answer includes money evidence, people, consequences, and a response to a risk.",
    hint: "A paper-style response usually includes: decision, dollar evidence, options considered, stakeholder views, consequences, and a response to a risk.",
  },
};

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
  feedback: {},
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
    saveRenderTop();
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

function saveRenderTop() {
  saveState();
  render();
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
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
          <li>Stakeholder views</li>
          <li>Consequences</li>
          <li>Specific response</li>
        </ul>
      </div>
      <figure class="hero-art-card">
        <img src="assets/canteen-hero.jpg" alt="Hand-drawn school canteen lunch queue scene">
      </figure>
    </section>

    <section class="mission-card" aria-label="How this mission works">
      <p class="eyebrow">What students are practising</p>
      <h2>Build one recommendation, one clear evidence step at a time.</h2>
      <div class="mission-grid">
        <div class="mission-tile">
          <strong>1. Problem</strong>
          <span>What issue or opportunity is the canteen responding to?</span>
        </div>
        <div class="mission-tile">
          <strong>2. Money</strong>
          <span>Which dollar values support the decision?</span>
        </div>
        <div class="mission-tile">
          <strong>3. People and effects</strong>
          <span>Who is affected, and what could happen?</span>
        </div>
        <div class="mission-tile">
          <strong>4. Final answer</strong>
          <span>Write a practice response like a paper-test answer.</span>
        </div>
      </div>
      <div class="paper-target">
        <strong>Practice target</strong>
        <p>The exemplars show students need more than a choice. They use a model or table, name the decision, compare options, explain impacts on the organisation and stakeholders, and discuss consequences. This web app helps students practise that thinking before the real task.</p>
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
      ${renderTaskGuide(step.id)}
      ${renderer ? renderer() : ""}
      ${renderTeacherNote(step.id)}
    </section>
  `;
}

function screenIntro(id) {
  const intros = {
    radar: "Start simple. Before deciding, identify the problem and opportunity.",
    money: "A Commerce answer needs financial data. Use the table, not just opinions.",
    compare: "Now decide which option gives the best reasoned choice.",
    stakeholders: "A stronger answer explains how different people may view the choice.",
    consequences: "A stronger answer explains what may happen after the decision.",
    response: "A top response explains how the organisation could respond to a risk.",
    pitch: "This final screen turns your practice choices into a written answer.",
  };
  return intros[id] || "";
}

function renderTaskGuide(id) {
  const guide = TASK_GUIDES[id];
  if (!guide) return "";
  const feedback = state.feedback[id];
  return `
    <section class="task-guide" aria-label="Task guide">
      <div>
        <p class="eyebrow">Your task</p>
        <h3>${guide.task}</h3>
        <ol>
          ${guide.steps.map((step) => `<li>${step}</li>`).join("")}
        </ol>
        <p class="win-condition"><strong>Ready when:</strong> ${guide.win}</p>
        <div class="button-row mini-row">
          <button class="secondary-button" type="button" data-action="check-step">Check my work</button>
        </div>
        ${feedback ? `<div class="feedback-card ${feedback.type} inline-feedback"><strong>${feedback.title}</strong><p>${feedback.message}</p></div>` : ""}
      </div>
      <details class="hint-box">
        <summary>Need a hint?</summary>
        <p>${guide.hint}</p>
      </details>
    </section>
  `;
}

function renderLessonVisual(id, compact = false) {
  const art = STEP_ART[id];
  if (!art) return "";
  return `
    <figure class="lesson-visual ${compact ? "is-compact" : ""}">
      <img src="${art.src}" alt="${art.alt}">
      <figcaption>${art.caption}</figcaption>
    </figure>
  `;
}

function renderRadar() {
  const selected = new Set(state.radar);
  const canContinue = selected.has("queue") && selected.has("lost-sales") && selected.size >= 3;
  return `
    <div class="learning-layout">
      ${renderLessonVisual("radar")}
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
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Save the problem</button>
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
    return `<div class="feedback-card good"><strong>Good evidence.</strong> You found the queue issue, the money opportunity, and another pressure point.</div>`;
  }
  return `<div class="feedback-card warn"><strong>Find three clues.</strong> Include the long queue and lost sales so your decision starts from a real organisational pressure.</div>`;
}

function renderMoney() {
  const scanned = new Set(state.scanned);
  const complete = Object.keys(OPTIONS).every((id) => scanned.has(id)) && Object.keys(state.usefulMetrics).length >= 2;
  return `
    <div class="activity-card">
      ${renderLessonVisual("money", true)}
      <div class="option-scan-grid">
        ${Object.values(OPTIONS).map((option) => renderOptionScanner(option, scanned.has(option.id))).join("")}
      </div>
      <div class="button-row">
        <button class="primary-button" type="button" data-action="complete-step" ${complete ? "" : "disabled"}>Continue to choose</button>
      </div>
      <p class="unlock-note">To continue: show the money facts for all three options and choose useful evidence for at least two options.</p>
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
        <div class="fact-grid">
          <span><strong>Gross profit</strong>${money(grossProfit(option))}</span>
          <span><strong>Net benefit</strong>${money(netBenefit(option))}</span>
          <span><strong>Payback</strong>${paybackDays(option)} days</span>
        </div>
        <p><strong>Advantage:</strong> ${option.financialAdvantage}</p>
        <p><strong>Risk:</strong> ${option.financialDisadvantage}</p>
        <p class="small-instruction">Choose the money fact you would use in a written answer.</p>
        <div class="scan-row" aria-label="Choose useful money evidence">
          ${["cost", "money-left", "net-benefit", "payback"].map((item) => `
            <button class="choice-button ${metric === item ? "is-selected" : ""}" type="button" data-action="stamp-metric" data-id="${option.id}" data-metric="${item}">
              ${metricLabel(item)}
            </button>
          `).join("")}
        </div>
      ` : `
        <button class="secondary-button" type="button" data-action="scan-option" data-id="${option.id}">Show money facts</button>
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
    <div class="learning-layout">
      ${renderLessonVisual("compare")}
      <div class="activity-card">
        <p class="eyebrow">What matters most?</p>
        <p class="small-instruction">Move the sliders if your class wants to prioritise one factor more than another.</p>
        <div class="slider-lab">
          ${renderSlider("speed", "Speed up service")}
          ${renderSlider("budget", "Keep budget flexible")}
          ${renderSlider("equity", "Fair access")}
          ${renderSlider("wellbeing", "Wellbeing")}
        </div>
        <div class="feedback-card">
          <strong>Current recommendation:</strong> ${OPTIONS[recommended.id].name}
          <p>Based on these priorities, this option has the strongest overall fit.</p>
        </div>
        <p class="eyebrow">Choose your final option</p>
        <div class="score-board">
          ${scores.map((item) => {
            const option = OPTIONS[item.id];
            return `
              <button class="option-card ${state.decision === option.id ? "is-selected" : ""}" type="button" data-action="choose-decision" data-id="${option.id}">
                <span class="option-icon" aria-hidden="true">${option.icon}</span>
                <h3>${option.name}</h3>
                <div class="score-row">
                  <span>How well it matches</span>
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
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Save my decision</button>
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
  if (!option) return renderLockedMessage("Choose an option first.");
  const support = new Set(state.stakeholders.support);
  const concern = new Set(state.stakeholders.concern);
  const canContinue = support.size >= 1 && concern.size >= 1;
  return `
    <div class="learning-layout">
      ${renderLessonVisual("stakeholders")}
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
                <button class="choice-button ${support.has(person.id) ? "is-selected" : ""}" type="button" data-action="pin-stakeholder" data-kind="support" data-id="${person.id}">Choose as supporter</button>
                <button class="choice-button ${concern.has(person.id) ? "is-selected" : ""}" type="button" data-action="pin-stakeholder" data-kind="concern" data-id="${person.id}">Choose as concern</button>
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
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Save people evidence</button>
        </div>
      </aside>
    </div>
  `;
}

function renderConsequences() {
  const option = getDecisionOption();
  if (!option) return renderLockedMessage("Choose an option first.");
  const allSorted = option.consequences.every((card) => state.consequenceBuckets[card.id] === card.bucket);
  const hasPositive = Boolean(state.chosenPositive);
  const hasNegative = Boolean(state.chosenNegative);
  const canContinue = allSorted && hasPositive && hasNegative;
  return `
    <div class="learning-layout">
      ${renderLessonVisual("consequences")}
      <div class="activity-card">
        <div class="consequence-grid">
          ${option.consequences.map((card) => renderConsequenceCard(card)).join("")}
        </div>
      <div class="chain-preview">
        <strong>Cause - effect chain:</strong>
        <p>${escapeHtml(buildConsequenceEvidence())}</p>
      </div>
      <div class="button-row">
        <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Continue to response plan</button>
      </div>
      <p class="unlock-note">To continue: choose a group for each effect, then save one positive effect and one risk.</p>
      </div>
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
      <p class="small-instruction">Step 1: choose the best group.</p>
      <div class="scan-row">
        ${Object.entries(BUCKETS).map(([bucket, label]) => `
          <button class="choice-button ${chosenBucket === bucket ? "is-selected" : ""}" type="button" data-action="sort-consequence" data-id="${card.id}" data-bucket="${bucket}">
            ${label}
          </button>
        `).join("")}
      </div>
      <p class="small-instruction">Step 2: save this if you want it in your final answer.</p>
      <div class="scan-row">
        <button class="choice-button ${state.chosenPositive === card.id ? "is-selected" : ""}" type="button" data-action="star-consequence" data-kind="positive" data-id="${card.id}" ${card.tone === "positive" ? "" : "disabled"}>Save positive effect</button>
        <button class="choice-button ${state.chosenNegative === card.id ? "is-selected" : ""}" type="button" data-action="star-consequence" data-kind="negative" data-id="${card.id}" ${card.tone === "negative" ? "" : "disabled"}>Save risk</button>
      </div>
    </article>
  `;
}

function renderResponse() {
  const option = getDecisionOption();
  if (!option) return renderLockedMessage("Choose an option first.");
  const negative = findConsequence(state.chosenNegative);
  if (!negative) return renderLockedMessage("Save a risk on the Effects page first.");
  const response = state.response;
  const canContinue = response.action && response.owner && response.resource && response.timing && response.effect && !detectVague(response.customAction);
  const actions = option.responses.map((item) => item.action);
  const owners = unique(option.responses.map((item) => item.owner).concat(["student leaders", "finance team"]));
  const resources = unique(option.responses.map((item) => item.resource).concat([`${money(Math.min(1000, moneyLeft(option)))} from the remaining fund`]));
  const timings = unique(option.responses.map((item) => item.timing).concat(["by the end of the first month"]));
  const effects = unique(option.responses.map((item) => item.effect));
  return `
    <div class="learning-layout">
      ${renderLessonVisual("response")}
      <div class="activity-card">
        <p class="eyebrow">Risk you are responding to</p>
        <h3>${negative.text}</h3>
        <p>A strong response is not just "make a plan". It says exactly what the school could do.</p>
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
          <button class="primary-button" type="button" data-action="complete-step" ${canContinue ? "" : "disabled"}>Save response evidence</button>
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
            <small>Choose</small>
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
    <div class="learning-layout">
      ${renderLessonVisual("pitch")}
      <div class="activity-card">
        <p class="eyebrow">Paper-test practice answer</p>
        <div class="paper-target">
          <strong>What this is preparing for</strong>
          <p>In the exemplars, students use evidence from a model or table, explain the decision, compare options, and discuss impacts on the organisation and stakeholders. This draft practises that answer shape for AS 92028.</p>
        </div>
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

function validateCurrentStep() {
  const option = getDecisionOption();
  if (state.currentStep === "radar") {
    const hasQueue = state.radar.includes("queue");
    const hasSales = state.radar.includes("lost-sales");
    if (hasQueue && hasSales && state.radar.length >= 3) {
      return goodFeedback("Ready to continue", "You have the issue, the money opportunity, and another pressure point.");
    }
    if (!hasQueue || !hasSales) {
      return warnFeedback("Add the two key clues", "Choose Long queue and Lost sales first. Those connect the situation to both student access and canteen income.");
    }
    return warnFeedback("Add one more clue", "Choose one more clue that shows who is affected or what risk the canteen needs to manage.");
  }

  if (state.currentStep === "money") {
    const opened = Object.keys(OPTIONS).filter((id) => state.scanned.includes(id)).length;
    const selectedFacts = Object.keys(state.usefulMetrics).length;
    if (opened === 3 && selectedFacts >= 2) {
      return goodFeedback("Money evidence ready", "You have opened all three options and selected useful dollar evidence.");
    }
    if (opened < 3) {
      return warnFeedback("Open all options", "Click Show money facts on every option before choosing your evidence.");
    }
    return warnFeedback("Choose money evidence", "Select the money fact you would quote in a written answer for at least two options.");
  }

  if (state.currentStep === "compare") {
    if (option) return goodFeedback("Decision ready", `${option.name} is selected. Now you can explain it using money evidence.`);
    return warnFeedback("Choose one option", "Select the canteen improvement you can best defend with financial and non-financial reasons.");
  }

  if (state.currentStep === "stakeholders") {
    if (!option) return warnFeedback("Choose first", "Go back and choose an option before thinking about people affected.");
    if (state.stakeholders.support.length && state.stakeholders.concern.length) {
      return goodFeedback("People evidence ready", "You have one likely supporter and one likely concern.");
    }
    return warnFeedback("Add both sides", "Choose one supporter and one concern. This helps your answer move beyond one-sided benefits.");
  }

  if (state.currentStep === "consequences") {
    if (!option) return warnFeedback("Choose first", "Go back and choose an option before sorting effects.");
    const allSorted = option.consequences.every((card) => state.consequenceBuckets[card.id] === card.bucket);
    if (allSorted && state.chosenPositive && state.chosenNegative) {
      return goodFeedback("Effects ready", "You have grouped the effects and saved one positive effect plus one risk.");
    }
    if (!allSorted) return warnFeedback("Group each effect", "For each card, decide whether it affects the organisation or stakeholders, and whether it is positive or a risk.");
    return warnFeedback("Save both effects", "Save one positive effect and one risk so your final answer is balanced.");
  }

  if (state.currentStep === "response") {
    const response = state.response;
    if (response.action && response.owner && response.resource && response.timing && response.effect && !detectVague(response.customAction)) {
      return goodFeedback("Response ready", "Your response names what happens, who does it, the resource or timing, and how it reduces the risk.");
    }
    if (detectVague(response.customAction)) {
      return badFeedback("Make it specific", "Avoid vague responses like 'make a plan' or 'support students'. Add who, when, and what resource.");
    }
    return warnFeedback("Add missing response parts", "Choose an action, owner, resource, timing, and effect before continuing.");
  }

  const ready = evidenceReadiness().filter((item) => item.ready).length;
  if (ready >= 7) return goodFeedback("Practice answer ready", "Your final answer has the main evidence pieces needed for a practice response.");
  return warnFeedback("Check the evidence list", "Use the readiness check to see which evidence pieces are still missing.");
}

function goodFeedback(title, message) {
  return { type: "good", title, message };
}

function warnFeedback(title, message) {
  return { type: "warn", title, message };
}

function badFeedback(title, message) {
  return { type: "bad", title, message };
}

function handleNavClick(event) {
  const button = event.target.closest("[data-nav-step]");
  if (!button) return;
  const step = button.dataset.navStep;
  if (!state.unlocked.includes(step)) return;
  state.screen = "step";
  state.currentStep = step;
  saveRenderTop();
}

function handleAppClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "start") {
    state.screen = "step";
    state.currentStep = firstUnlockedStep();
    saveRenderTop();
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
  if (action === "check-step") {
    state.feedback[state.currentStep] = validateCurrentStep();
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
    showToast("Money facts shown. Choose the most useful evidence.");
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
    saveRenderTop();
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
  saveRenderTop();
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
  if (!support.length && !concern.length) return "Choose one supporter and one concern to build stakeholder evidence.";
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
