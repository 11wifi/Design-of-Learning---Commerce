"use strict";

/*
  Teacher edit guide
  ------------------
  Most lesson text, dollar values, feedback options, stakeholder reactions, and
  consequence prompts live in the editable data structures below.

  To change the scenario budget, update FUND_AMOUNT.
  To change a project option, edit the matching object in PROJECTS.
  To change teacher notes, edit TEACHER_NOTES.
  This app stores progress only in localStorage on the student's browser.
*/

const FUND_AMOUNT = 25000;
const STORAGE_KEY = "budgetBattleStateV1";

const VAGUE_PHRASES = [
  "communicate better",
  "raise awareness",
  "tell students",
  "make a plan",
  "monitor it",
  "be careful",
  "improve it",
  "manage it",
  "support students"
];

const PRIORITIES = [
  "helps the most students",
  "costs the least",
  "improves learning",
  "improves wellbeing",
  "supports belonging",
  "easiest to maintain"
];

const VALUES = [
  {
    id: "Respect",
    label: "Respect",
    explanation: "This is about looking after people, shared spaces, and school resources."
  },
  {
    id: "Excellence",
    label: "Excellence",
    explanation: "This is about making a decision that helps students do their best."
  },
  {
    id: "Whanaungatanga",
    label: "Whanaungatanga",
    explanation: "This is about relationships, belonging, and connection."
  },
  {
    id: "Akoranga",
    label: "Akoranga",
    explanation: "This is about learning, growth, and using knowledge well."
  }
];

const NEED_CHIPS = [
  "the school has a limited $25,000 fund and cannot fund every project",
  "students need better access to spaces and resources that support learning and wellbeing",
  "the school has an opportunity to improve student life while staying within budget",
  "the decision team must choose the option that gives the strongest benefit for the money available"
];

const NEED_TYPES = [
  ["Need", "Something the school must address."],
  ["Issue", "A problem or challenge."],
  ["Opportunity", "A chance to improve student life or learning."]
];

const MODEL_ANSWERS = {
  need: {
    weak: "The school is doing this because it is good for students.",
    strong: "The school is responding to an opportunity because it has a limited $25,000 fund and can improve student life or learning, but it cannot fund every project."
  },
  decision: {
    weak: "The school should choose the hub because students will like it.",
    strong: "The school should choose the Study and Charging Hub because it improves learning access. It costs $22,000 and leaves $3,000 from the $25,000 fund, so it fits the budget but leaves limited flexibility for other needs."
  },
  stakeholder: {
    weak: "Students care because it helps them.",
    strong: "Students who need device access may support the Study and Charging Hub because it gives them a quiet place to study and charge devices. They value learning access, so it may help them complete homework."
  },
  response: {
    weak: "The school should communicate better and support students.",
    strong: "To reduce concerns from sports and cultural groups, the school could use $1,000 of the remaining budget for shared club starter gear within four weeks. This would help because those groups receive some support while the study hub still opens."
  }
};

const NOTE_GROUPS = [
  { title: "Need / issue / opportunity", keys: ["priority", "need", "putake"] },
  { title: "Financial evidence", keys: ["options", "dollar", "financialTool"] },
  { title: "Decision", keys: ["decision"] },
  { title: "Stakeholder perspective", keys: ["stakeholder"] },
  { title: "Consequence", keys: ["positiveConsequence", "negativeConsequence", "chain"] },
  { title: "Trade-off", keys: ["tradeoff"] },
  { title: "Response action", keys: ["response"] },
  { title: "Final exit ticket", keys: ["exitTicket"] }
];

const LESSON_SEQUENCE = [
  {
    title: "Lesson 1: Choose with money evidence",
    nodes: ["Mission Brief", "Need / Issue / Opportunity", "Project Options", "Budget Simulator", "Financial Tool Fill-In", "Decision Sentence"]
  },
  {
    title: "Lesson 2: Explain impacts and responses",
    nodes: ["Stakeholder Reactions", "Consequence Sorter", "Consequence Chain", "Excellence Trade-Off", "Response Strategy Builder", "Exit Ticket"]
  }
];

const PROJECTS = [
  {
    id: "outdoor",
    name: "Covered Outdoor Seating Zone",
    shortName: "Outdoor Seating",
    totalCost: 18500,
    moneyLeft: 6500,
    annualMaintenance: 900,
    components: [
      ["Materials", 12000],
      ["Installation", 4000],
      ["Seating", 2500]
    ],
    mainBenefit: "Better lunch and wet-weather social space",
    mainRisk: "Does not directly improve study facilities",
    keyFinancialAdvantage: "$18,500 first-year cost leaves $6,500 for other needs.",
    keyFinancialDisadvantage: "$900 annual maintenance must be planned for each year.",
    likelyReach: "Many students across breaks and wet-weather lunch times",
    valuesFit: "Whanaungatanga and Respect through better shared social space",
    likelyStakeholderSupporters: ["Students", "Whānau", "Board of Trustees"],
    likelyStakeholderConcerns: ["Teachers", "Caretakers / property team"],
    positiveConsequences: [
      "More students may have a comfortable place during lunch and wet weather.",
      "The school keeps $6,500 available for smaller improvements or maintenance.",
      "The school may strengthen wellbeing and belonging during breaks."
    ],
    negativeConsequences: [
      "Study and device-access needs are not directly improved.",
      "The property team has extra cleaning and maintenance work.",
      "Some students may feel learning resources should have been prioritised."
    ],
    possibleResponseActions: [
      "Set aside $1,500 from the remaining budget for maintenance and minor repairs.",
      "Use $2,000 of the leftover budget to add two charging stations to the library.",
      "Create a wet-weather supervision roster for the first four weeks."
    ],
    putake: "Whanaungatanga because it creates a better place for students to connect safely.",
    usefulDollarValue: "$18,500 total first-year cost",
    interpretation: "$18,500 first-year cost leaves $6,500. This gives the school some flexibility.",
    stakeholders: {
      "Students": {
        level: "strong",
        perspective: "They may support this because it gives them a comfortable social space at lunch and during wet weather.",
        value: "Comfort, belonging, and safe places to spend breaks.",
        concern: "Some students may still want more study or charging spaces."
      },
      "Board of Trustees": {
        level: "partial",
        perspective: "They may support it because it fits the budget, but they may question whether it creates enough learning value.",
        value: "Budget fit, long-term value, and fairness across the school.",
        concern: "The project uses $18,500 and still needs $900 maintenance each year."
      },
      "Teachers": {
        level: "partial",
        perspective: "They may partly support the wellbeing benefit but worry it does not directly support learning tasks.",
        value: "Student focus, attendance, and learning access.",
        concern: "Study facilities remain less directly addressed."
      },
      "Whānau": {
        level: "strong",
        perspective: "They may support this if it helps students feel safe and connected during breaks.",
        value: "Wellbeing, safety, and positive school culture.",
        concern: "They may ask how the space will be supervised and maintained."
      },
      "Sports and cultural groups": {
        level: "partial",
        perspective: "They may partly support the space but prefer equipment that helps their groups directly.",
        value: "Access to resources for lunchtime activity and belonging.",
        concern: "Their equipment needs may be delayed."
      },
      "Caretakers / property team": {
        level: "concerned",
        perspective: "They may worry about cleaning, damage, and ongoing maintenance.",
        value: "Manageable workload and durable facilities.",
        concern: "The $900 annual maintenance may not cover all repair needs."
      }
    },
    consequences: [
      {
        id: "outdoor-c1",
        text: "More students may have a comfortable place during lunch.",
        category: "stakeholderPositive",
        sentiment: "positive",
        stakeholder: "Students"
      },
      {
        id: "outdoor-c2",
        text: "The school has $6,500 left for smaller improvements.",
        category: "organisationPositive",
        sentiment: "positive",
        stakeholder: "Board of Trustees"
      },
      {
        id: "outdoor-c3",
        text: "Maintenance costs may continue at about $900 each year.",
        category: "organisationNegative",
        sentiment: "negative",
        stakeholder: "Board of Trustees"
      },
      {
        id: "outdoor-c4",
        text: "Students who need study or charging spaces may feel their need was not fully met.",
        category: "stakeholderNegative",
        sentiment: "negative",
        stakeholder: "Students"
      },
      {
        id: "outdoor-c5",
        text: "The school's reputation for supporting student wellbeing may improve.",
        category: "organisationPositive",
        sentiment: "positive",
        stakeholder: "Whānau"
      },
      {
        id: "outdoor-c6",
        text: "Caretakers may have more cleaning and repair work after lunch.",
        category: "stakeholderNegative",
        sentiment: "negative",
        stakeholder: "Caretakers / property team"
      }
    ]
  },
  {
    id: "study",
    name: "Study and Charging Hub",
    shortName: "Study Hub",
    totalCost: 22000,
    moneyLeft: 3000,
    annualMaintenance: 1200,
    components: [
      ["Furniture", 9500],
      ["Charging stations", 6000],
      ["Devices / accessories", 3000],
      ["Setup and supervision resources", 3500]
    ],
    mainBenefit: "Supports learning, homework, and device access",
    mainRisk: "Benefits fewer students at one time and uses most of the budget",
    keyFinancialAdvantage: "$22,000 directly funds learning support and device access.",
    keyFinancialDisadvantage: "Only $3,000 remains from the $25,000 fund, so flexibility is limited.",
    likelyReach: "Around 40 to 60 students at one time, with repeated use over a week",
    valuesFit: "Akoranga and Excellence through stronger learning access",
    likelyStakeholderSupporters: ["Students", "Teachers", "Whānau"],
    likelyStakeholderConcerns: ["Board of Trustees", "Sports and cultural groups"],
    positiveConsequences: [
      "Students who need quiet study or device access may complete more learning tasks.",
      "Teachers have a clear place to direct students who need learning support.",
      "The decision strongly links the fund to learning outcomes."
    ],
    negativeConsequences: [
      "Only $3,000 remains, so the school has little flexibility for other projects.",
      "Sports and cultural groups may feel ignored because their resources are not funded.",
      "Supervision and booking may create extra workload."
    ],
    possibleResponseActions: [
      "Create a booking system managed by student librarians during interval and lunch.",
      "Seek donated chargers so part of the $3,000 remaining budget can support clubs.",
      "Review usage data after four weeks and change access rules if one group dominates."
    ],
    putake: "Akoranga because it improves access to learning tools and study space.",
    usefulDollarValue: "$22,000 total first-year cost",
    interpretation: "$22,000 first-year cost leaves $3,000. This fits the budget but gives less flexibility.",
    stakeholders: {
      "Students": {
        level: "strong",
        perspective: "Students who need quiet study or device access may support this because it helps learning and homework.",
        value: "Access, focus, and practical learning support.",
        concern: "Students who prefer wellbeing or club resources may feel left out."
      },
      "Board of Trustees": {
        level: "partial",
        perspective: "They may support the learning link but worry that $22,000 uses most of the fund.",
        value: "Financial responsibility and impact for the school.",
        concern: "Only $3,000 remains for other needs."
      },
      "Teachers": {
        level: "strong",
        perspective: "They may support this because it gives students a practical place to study and charge devices.",
        value: "Learning access, homework completion, and reduced device barriers.",
        concern: "The hub needs fair booking and supervision."
      },
      "Whānau": {
        level: "strong",
        perspective: "They may support this if it helps students complete schoolwork when devices or quiet space are limited at home.",
        value: "Equity, learning support, and confidence.",
        concern: "They may ask how access will be shared fairly."
      },
      "Sports and cultural groups": {
        level: "concerned",
        perspective: "They may be concerned because the decision leaves little money for equipment or activity resources.",
        value: "Belonging, teamwork, culture, and lunchtime activity.",
        concern: "Their needs may be delayed or unfunded."
      },
      "Caretakers / property team": {
        level: "partial",
        perspective: "They may partly support the indoor setup but worry about power points, furniture damage, and device security.",
        value: "Safe facilities and manageable setup.",
        concern: "Repairs and supervision resources may cost more over time."
      }
    },
    consequences: [
      {
        id: "study-c1",
        text: "Students with device-access issues may complete more learning tasks.",
        category: "stakeholderPositive",
        sentiment: "positive",
        stakeholder: "Students"
      },
      {
        id: "study-c2",
        text: "The school strongly links the fund to learning support.",
        category: "organisationPositive",
        sentiment: "positive",
        stakeholder: "Board of Trustees"
      },
      {
        id: "study-c3",
        text: "The school has only $3,000 left for other improvements.",
        category: "organisationNegative",
        sentiment: "negative",
        stakeholder: "Board of Trustees"
      },
      {
        id: "study-c4",
        text: "Sports and cultural groups may feel their preferred project was ignored.",
        category: "stakeholderNegative",
        sentiment: "negative",
        stakeholder: "Sports and cultural groups"
      },
      {
        id: "study-c5",
        text: "Teachers can direct students to a known study space.",
        category: "stakeholderPositive",
        sentiment: "positive",
        stakeholder: "Teachers"
      },
      {
        id: "study-c6",
        text: "Booking and supervision may create extra workload.",
        category: "organisationNegative",
        sentiment: "negative",
        stakeholder: "Teachers"
      }
    ]
  },
  {
    id: "equipment",
    name: "Sports, Arts, and Culture Equipment Package",
    shortName: "Equipment Package",
    totalCost: 12800,
    moneyLeft: 12200,
    annualMaintenance: 1500,
    components: [
      ["Sports equipment", 5000],
      ["Arts and cultural activity resources", 4500],
      ["Storage and setup", 2000],
      ["Replacement allowance", 1300]
    ],
    mainBenefit: "Supports clubs, lunchtime activity, wellbeing, and belonging",
    mainRisk: "Equipment may be lost, damaged, or not used equally by all students",
    keyFinancialAdvantage: "$12,800 first-year cost leaves $12,200, the largest remaining budget.",
    keyFinancialDisadvantage: "$1,500 annual replacement cost is higher than the other options.",
    likelyReach: "Clubs, teams, and lunchtime groups across sport, arts, and culture",
    valuesFit: "Whanaungatanga and Respect through shared activities and responsible use",
    likelyStakeholderSupporters: ["Sports and cultural groups", "Students", "Board of Trustees"],
    likelyStakeholderConcerns: ["Caretakers / property team", "Teachers", "Whānau"],
    positiveConsequences: [
      "More students may join lunchtime activities, clubs, and cultural groups.",
      "The school keeps $12,200 available for future projects or repairs.",
      "Belonging and wellbeing may improve through shared activities."
    ],
    negativeConsequences: [
      "Equipment may be lost, damaged, or dominated by one group.",
      "The higher $1,500 replacement cost must be planned for each year.",
      "Students needing study facilities may feel the decision does not support learning enough."
    ],
    possibleResponseActions: [
      "Create a student sign-out system managed by club leaders at lunchtime.",
      "Set aside $1,500 from the remaining budget as a replacement fund.",
      "Survey students after four weeks and adjust access rules if one group is dominating the resource."
    ],
    putake: "Whanaungatanga because it supports belonging through sport, arts, and cultural connection.",
    usefulDollarValue: "$12,800 total first-year cost",
    interpretation: "$12,800 first-year cost leaves $12,200. This is financially flexible, but you must check whether it strongly solves the main need.",
    stakeholders: {
      "Students": {
        level: "strong",
        perspective: "Many students may support this because it adds more lunchtime activity and ways to belong.",
        value: "Fun, wellbeing, identity, and participation.",
        concern: "Some students may not access the equipment equally."
      },
      "Board of Trustees": {
        level: "strong",
        perspective: "They may support the lower $12,800 first-year cost because it leaves $12,200 available.",
        value: "Financial flexibility and visible student-life impact.",
        concern: "They may worry about the $1,500 annual replacement cost."
      },
      "Teachers": {
        level: "partial",
        perspective: "They may support the wellbeing benefit but ask how it connects to learning priorities.",
        value: "Engagement, behaviour, and learning routines.",
        concern: "Study and charging needs remain less directly addressed."
      },
      "Whānau": {
        level: "partial",
        perspective: "They may support belonging and culture, but want fair access and safe storage.",
        value: "Student confidence, connection, and fairness.",
        concern: "Resources could be lost or not shared equally."
      },
      "Sports and cultural groups": {
        level: "strong",
        perspective: "They may strongly support this because it directly funds resources for their groups.",
        value: "Participation, identity, teamwork, and cultural connection.",
        concern: "They may need clear rules so equipment is available when needed."
      },
      "Caretakers / property team": {
        level: "concerned",
        perspective: "They may worry about storage, lost gear, damage, and setup time.",
        value: "Clear systems and responsible resource use.",
        concern: "Replacement and storage pressure may grow over time."
      }
    },
    consequences: [
      {
        id: "equipment-c1",
        text: "More students may join clubs, teams, and lunchtime activities.",
        category: "stakeholderPositive",
        sentiment: "positive",
        stakeholder: "Students"
      },
      {
        id: "equipment-c2",
        text: "The school keeps $12,200 for future projects or repairs.",
        category: "organisationPositive",
        sentiment: "positive",
        stakeholder: "Board of Trustees"
      },
      {
        id: "equipment-c3",
        text: "Equipment may be damaged or lost if there is no clear management plan.",
        category: "organisationNegative",
        sentiment: "negative",
        stakeholder: "Caretakers / property team"
      },
      {
        id: "equipment-c4",
        text: "Some students may not get equal access if one group dominates the resources.",
        category: "stakeholderNegative",
        sentiment: "negative",
        stakeholder: "Students"
      },
      {
        id: "equipment-c5",
        text: "Belonging and wellbeing may improve through shared activities.",
        category: "organisationPositive",
        sentiment: "positive",
        stakeholder: "Whānau"
      },
      {
        id: "equipment-c6",
        text: "The school needs about $1,500 each year for replacement.",
        category: "organisationNegative",
        sentiment: "negative",
        stakeholder: "Board of Trustees"
      }
    ]
  }
];

const NODE_LIST = [
  { id: 1, title: "Mission Brief", studentLabel: "Set your mission priority", evidence: "priority", level: "supporting", lesson: 1 },
  { id: 2, title: "Need / Issue / Opportunity", studentLabel: "Find the problem", evidence: "need sentence", level: "Achieved", lesson: 1 },
  { id: 3, title: "Pūtake Check", studentLabel: "Connect the purpose", evidence: "pūtake sentence", level: "supporting", lesson: 1 },
  { id: 4, title: "Project Options", studentLabel: "Compare the options", evidence: "option comparison", level: "Achieved", lesson: 1 },
  { id: 5, title: "Budget Simulator", studentLabel: "Use the money evidence", evidence: "dollar value sentence", level: "Achieved", lesson: 1 },
  { id: 6, title: "Financial Tool Fill-In", studentLabel: "Build the financial tool", evidence: "cost-benefit table", level: "Achieved", lesson: 1 },
  { id: 7, title: "Decision Sentence", studentLabel: "Choose and justify", evidence: "decision sentence", level: "Achieved", lesson: 1 },
  { id: 8, title: "Stakeholder Reactions", studentLabel: "Think about people affected", evidence: "stakeholder perspective", level: "Merit", lesson: 2 },
  { id: 9, title: "Consequence Sorter", studentLabel: "Predict consequences", evidence: "positive and negative consequence", level: "Merit", lesson: 2 },
  { id: 10, title: "Consequence Chain", studentLabel: "Explain cause and effect", evidence: "cause-effect-stakeholder chain", level: "Merit", lesson: 2 },
  { id: 11, title: "Excellence Trade-Off", studentLabel: "Handle the trade-off", evidence: "trade-off sentence", level: "Excellence", lesson: 2 },
  { id: 12, title: "Response Strategy Builder", studentLabel: "Plan a response", evidence: "specific response action", level: "Excellence", lesson: 2 },
  { id: 13, title: "Exit Ticket", studentLabel: "Build your final answer", evidence: "coherent final answer", level: "evidence check", lesson: 2 }
];

const NOTE_ORDER = [
  "priority",
  "need",
  "putake",
  "options",
  "dollar",
  "financialTool",
  "decision",
  "stakeholder",
  "positiveConsequence",
  "negativeConsequence",
  "chain",
  "tradeoff",
  "response",
  "exitTicket"
];

const NOTE_LABELS = {
  priority: "Node 1: priority",
  need: "Node 2: need / issue / opportunity",
  putake: "Node 3: pūtake / value",
  options: "Node 4: options comparison",
  dollar: "Node 5: dollar value sentence",
  financialTool: "Node 6: financial tool evidence",
  decision: "Node 7: decision sentence",
  stakeholder: "Node 8: who + why stakeholder sentence",
  positiveConsequence: "Node 9: positive consequence",
  negativeConsequence: "Node 9: negative consequence",
  chain: "Node 10: cause → effect → stakeholder chain",
  tradeoff: "Node 11: trade-off sentence",
  response: "Node 12: response action sentence",
  exitTicket: "Node 13: final exit ticket"
};

const TEACHER_NOTES = {
  1: {
    purpose: "Students choose a decision priority that can be checked against their later evidence.",
    timing: "4 minutes",
    misconception: "Students may treat preference as evidence. Prompt them to test the priority with data later.",
    prompt: "What would make this decision fair and financially sensible?",
    evidence: "Sets up decision-making context. Not direct grade evidence by itself.",
    supports: "Supporting learning"
  },
  2: {
    purpose: "Keep need / issue / opportunity short so students move quickly to financial evidence.",
    timing: "5 minutes",
    misconception: "Students may write 'because it is good' without naming the limited budget or improvement purpose.",
    prompt: "What is the school trying to improve, and what makes the decision difficult?",
    evidence: "Achieved: describes the need, issue, or opportunity behind the decision.",
    supports: "Achieved"
  },
  3: {
    purpose: "Students add pūtake as supporting evidence without treating it as the grade driver.",
    timing: "4 minutes",
    misconception: "Students may think naming a value alone is enough. They need a because link.",
    prompt: "Which value is most clearly supported by this project, and why?",
    evidence: "Pūtake is required supporting evidence, but it does not directly contribute to Achieved, Merit, or Excellence.",
    supports: "Supporting learning"
  },
  4: {
    purpose: "Students describe available options and notice which dollar values are comparable.",
    timing: "7 minutes",
    misconception: "Students may compare a component cost from one option with a total cost from another.",
    prompt: "Which cost lets you compare the options fairly?",
    evidence: "Achieved: describes options available to address the opportunity.",
    supports: "Achieved"
  },
  5: {
    purpose: "Students practise using dollar evidence from the budget.",
    timing: "6 minutes",
    misconception: "Students may forget money left or maintenance cost.",
    prompt: "What does the amount left tell the decision team?",
    evidence: "Achieved: uses data from a financial tool to support decision-making.",
    supports: "Achieved"
  },
  6: {
    purpose: "Students build a simple cost-benefit comparison before deciding.",
    timing: "8 minutes",
    misconception: "Students may fill the table but not interpret what it means.",
    prompt: "Which option gives the strongest balance of cost, benefit, risk, and values fit?",
    evidence: "Achieved: financial tool data; prepares Merit links to benefits and risks.",
    supports: "Achieved and Merit preparation"
  },
  7: {
    purpose: "Students make a clear decision supported by financial data.",
    timing: "5 minutes",
    misconception: "Students may say 'best' without naming dollars or the decision need.",
    prompt: "Can you point to a dollar value that supports your decision?",
    evidence: "Achieved: describes a decision and uses financial data.",
    supports: "Achieved"
  },
  8: {
    purpose: "Students connect WHO and WHY to stakeholder perspectives, then map conflict.",
    timing: "7 minutes",
    misconception: "Students may list stakeholders without explaining why they care.",
    prompt: "What does this stakeholder value, and what might they worry about?",
    evidence: "Merit: explains stakeholder perspectives. Excellence preparation: whose perspective is prioritised or less met.",
    supports: "Merit and Excellence preparation"
  },
  9: {
    purpose: "Students distinguish organisation impacts from stakeholder impacts and positive from negative consequences.",
    timing: "6 minutes",
    misconception: "Students may call any result a consequence without explaining who is affected.",
    prompt: "Is this good or bad, and for the school or for a stakeholder?",
    evidence: "Merit: explains possible consequences for the organisation and stakeholders.",
    supports: "Merit"
  },
  10: {
    purpose: "Students practise cause-effect-stakeholder chains.",
    timing: "5 minutes",
    misconception: "Students may write 'it is good' without cause and effect.",
    prompt: "Because the school chooses this, what happens next, and who feels it?",
    evidence: "Merit: consequence explanation with stakeholder impact.",
    supports: "Merit"
  },
  11: {
    purpose: "Students analyse trade-offs between options and stakeholders.",
    timing: "5 minutes",
    misconception: "Students may repeat one benefit instead of analysing what is sacrificed.",
    prompt: "Who gains, who loses, and why is the decision still reasonable?",
    evidence: "Excellence: analyses how the decision considers stakeholder perspectives.",
    supports: "Excellence"
  },
  12: {
    purpose: "Students make a specific response strategy that reduces a possible consequence.",
    timing: "5 minutes",
    misconception: "Students may write vague actions such as 'communicate better' or 'make a plan'.",
    prompt: "Who does what, when, using what money or resource?",
    evidence: "Excellence: analyses how the organisation could respond to possible consequences.",
    supports: "Excellence"
  },
  13: {
    purpose: "Students assemble a concise exit ticket from their notebook evidence.",
    timing: "3 minutes",
    misconception: "Students may leave out a negative consequence or response strategy.",
    prompt: "Does the answer include money, stakeholder, consequence, and action?",
    evidence: "Evidence readiness check only. Do not call this an official grade.",
    supports: "Evidence readiness"
  }
};

const CATEGORY_LABELS = {
  organisationPositive: "positive consequence for the organisation",
  organisationNegative: "negative consequence for the organisation",
  stakeholderPositive: "positive consequence for stakeholders",
  stakeholderNegative: "negative consequence for stakeholders"
};

const STAKEHOLDER_NAMES = [
  "Students",
  "Board of Trustees",
  "Teachers",
  "Whānau",
  "Sports and cultural groups",
  "Caretakers / property team"
];

const DEFAULT_NOTEBOOK = NOTE_ORDER.reduce((acc, key) => {
  acc[key] = "";
  return acc;
}, {});

function getDefaultState() {
  return {
    started: false,
    mode: "student",
    learningMode: "guided",
    currentNode: 1,
    unlocked: [1],
    completed: {},
    xp: 0,
    settings: {
      largeText: false,
      highContrast: false,
      projectorMode: false,
      reducedMotion: false
    },
    priority: "",
    needType: "",
    needReason: "",
    putakeValue: "",
    putakeReason: "",
    exploredProjects: [],
    openProjectId: "",
    microAnswers: {},
    selectedProjectId: "",
    budgetFill: {
      cost: "",
      left: "",
      maintenance: ""
    },
    financialComparison: {
      left: "",
      right: "",
      cells: {}
    },
    decision: {
      projectId: "",
      reason: "",
      dataSupport: "",
      interpretation: "",
      customSentence: "",
      matchesPriority: ""
    },
    viewedStakeholders: [],
    stakeholderPerspectives: [],
    stakeholderDraft: {
      who: "",
      stance: "may support",
      why: "",
      value: "",
      impact: ""
    },
    stakeholderMap: {},
    conflictStatements: {
      considers: "",
      considersWhy: "",
      notMeet: "",
      notMeetWhy: ""
    },
    consequenceSort: {},
    chosenPositiveConsequence: "",
    chosenNegativeConsequence: "",
    consequenceChains: {
      positive: {},
      negative: {}
    },
    tradeoff: {
      stakeholderA: "",
      alternative: "",
      priority: "",
      reason: "",
      considered: "",
      notMet: "",
      tradeoff: ""
    },
    response: {
      consequence: "",
      who: "",
      why: "",
      action: "",
      resource: "",
      when: "",
      how: ""
    },
    finalAnswer: "",
    exitTicket: {
      decision: "",
      dollar: "",
      stakeholder: "",
      negative: "",
      response: ""
    },
    notebook: { ...DEFAULT_NOTEBOOK }
  };
}

let state = loadState();

const elements = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  elements.body = document.body;
  elements.landing = document.querySelector("#landing");
  elements.lessonApp = document.querySelector("#lessonApp");
  elements.pathList = document.querySelector("#pathList");
  elements.nodeContent = document.querySelector("#nodeContent");
  elements.stageTitle = document.querySelector("#stageTitle");
  elements.chainMeter = document.querySelector("#chainMeter");
  elements.xpValue = document.querySelector("#xpValue");
  elements.notebookList = document.querySelector("#notebookList");
  elements.readinessMini = document.querySelector("#readinessMini");
  elements.teacherBoundary = document.querySelector("#teacherBoundary");
  elements.toast = document.querySelector("#toast");
  elements.printPanel = document.querySelector("#printPanel");
  elements.printBody = document.querySelector("#printBody");

  document.querySelector("#startChallenge").addEventListener("click", () => {
    state.started = true;
    state.currentNode = state.currentNode || 1;
    if (!state.unlocked.includes(1)) state.unlocked.push(1);
    saveAndRender();
    setTimeout(() => elements.nodeContent.focus(), 0);
  });

  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      saveAndRender();
    });
  });

  document.querySelectorAll(".support-mode-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.learningMode = button.dataset.learningMode;
      saveAndRender();
    });
  });

  document.querySelectorAll(".icon-toggle[data-setting]").forEach((button) => {
    button.addEventListener("click", () => {
      const setting = button.dataset.setting;
      state.settings[setting] = !state.settings[setting];
      saveAndRender();
    });
  });

  document.querySelector("#copyNotebook").addEventListener("click", () => copyText(buildNotebookText(), "Notebook copied."));
  document.querySelector("#copyFinalAnswer").addEventListener("click", () => copyText(buildFinalAnswerText(), "Final answer copied."));
  document.querySelector("#printNotebook").addEventListener("click", () => openPrintView("notebook"));
  document.querySelector("#clearNotebook").addEventListener("click", clearNotebook);
  document.querySelector("#closePrint").addEventListener("click", closePrintView);
  document.querySelector("#runPrint").addEventListener("click", () => window.print());

  elements.printPanel.addEventListener("click", (event) => {
    if (event.target === elements.printPanel) closePrintView();
  });

  renderApp();
}

function loadState() {
  const defaults = getDefaultState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return defaults;
    return {
      ...defaults,
      ...saved,
      settings: { ...defaults.settings, ...(saved.settings || {}) },
      learningMode: saved.learningMode || defaults.learningMode,
      completed: { ...defaults.completed, ...(saved.completed || {}) },
      budgetFill: { ...defaults.budgetFill, ...(saved.budgetFill || {}) },
      financialComparison: {
        ...defaults.financialComparison,
        ...(saved.financialComparison || {}),
        cells: { ...defaults.financialComparison.cells, ...((saved.financialComparison || {}).cells || {}) }
      },
      decision: { ...defaults.decision, ...(saved.decision || {}) },
      stakeholderDraft: { ...defaults.stakeholderDraft, ...(saved.stakeholderDraft || {}) },
      stakeholderMap: { ...defaults.stakeholderMap, ...(saved.stakeholderMap || {}) },
      conflictStatements: { ...defaults.conflictStatements, ...(saved.conflictStatements || {}) },
      consequenceSort: { ...defaults.consequenceSort, ...(saved.consequenceSort || {}) },
      consequenceChains: {
        ...defaults.consequenceChains,
        ...(saved.consequenceChains || {}),
        positive: { ...defaults.consequenceChains.positive, ...((saved.consequenceChains || {}).positive || {}) },
        negative: { ...defaults.consequenceChains.negative, ...((saved.consequenceChains || {}).negative || {}) }
      },
      tradeoff: { ...defaults.tradeoff, ...(saved.tradeoff || {}) },
      response: { ...defaults.response, ...(saved.response || {}) },
      exitTicket: { ...defaults.exitTicket, ...(saved.exitTicket || {}) },
      notebook: { ...defaults.notebook, ...(saved.notebook || {}) }
    };
  } catch (error) {
    return defaults;
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function saveAndRender() {
  persist();
  renderApp();
}

function renderApp() {
  applySettings();
  renderModeButtons();
  renderSupportModeButtons();
  renderVisibility();
  renderPath();
  renderChainMeter();
  renderNotebook();
  renderReadinessMini();
  renderNode();
}

function renderVisibility() {
  elements.landing.classList.toggle("is-hidden", state.started);
  elements.lessonApp.classList.toggle("is-hidden", !state.started);
  elements.teacherBoundary.classList.toggle("is-hidden", state.mode !== "teacher" || !state.started);
}

function applySettings() {
  elements.body.classList.toggle("large-text", state.settings.largeText);
  elements.body.classList.toggle("high-contrast", state.settings.highContrast);
  elements.body.classList.toggle("projector-mode", state.settings.projectorMode);
  elements.body.classList.toggle("reduced-motion", state.settings.reducedMotion);

  document.querySelectorAll(".icon-toggle[data-setting]").forEach((button) => {
    const pressed = Boolean(state.settings[button.dataset.setting]);
    button.setAttribute("aria-pressed", String(pressed));
  });
}

function renderModeButtons() {
  document.querySelectorAll(".mode-btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === state.mode);
  });
}

function renderSupportModeButtons() {
  document.querySelectorAll(".support-mode-btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.learningMode === state.learningMode);
  });
}

function renderPath() {
  elements.pathList.innerHTML = NODE_LIST.map((node) => {
    const locked = !isNodeAvailable(node.id);
    const classes = [
      "path-node",
      node.id === state.currentNode ? "is-active" : "",
      state.completed[node.id] ? "is-complete" : "",
      locked ? "is-locked" : ""
    ].filter(Boolean).join(" ");
    const status = state.completed[node.id] ? "complete" : locked ? "locked" : "unlocked";
    const number = state.completed[node.id] ? "✓" : locked ? "•" : node.id;
    return `
      <button type="button" class="${classes}" data-node-id="${node.id}" ${locked ? "disabled" : ""} aria-label="${escapeHtml(node.title)} ${status}">
        <span class="node-number" aria-hidden="true">${number}</span>
        <span>
          <span class="node-label">${escapeHtml(node.studentLabel || node.title)}</span>
          <span class="node-level">${escapeHtml(node.title)} · ${escapeHtml(node.level)}</span>
        </span>
      </button>
    `;
  }).join("");

  elements.pathList.querySelectorAll(".path-node").forEach((button) => {
    button.addEventListener("click", () => {
      const nodeId = Number(button.dataset.nodeId);
      if (isNodeAvailable(nodeId)) {
        state.currentNode = nodeId;
        saveAndRender();
        setTimeout(() => elements.nodeContent.focus(), 0);
      }
    });
  });

  elements.xpValue.textContent = state.xp;
}

function renderNode() {
  if (!state.started) return;
  const node = NODE_LIST.find((item) => item.id === state.currentNode) || NODE_LIST[0];
  elements.stageTitle.textContent = node.studentLabel || node.title;

  if (!isNodeAvailable(node.id)) {
    elements.nodeContent.innerHTML = renderLockedNode(node.id);
    bindGenericHandlers();
    return;
  }

  const renderer = {
    1: renderMissionBrief,
    2: renderNeedIssueOpportunity,
    3: renderPutakeCheck,
    4: renderProjectOptions,
    5: renderBudgetSimulator,
    6: renderFinancialTool,
    7: renderDecisionSentence,
    8: renderStakeholderReactions,
    9: renderConsequenceSorter,
    10: renderConsequenceChain,
    11: renderTradeoffBuilder,
    12: renderResponseBuilder,
    13: renderExitTicket
  }[node.id];

  elements.nodeContent.innerHTML = renderTeacherLessonMap(node.id) + renderModeCallout() + renderer() + renderTeacherNote(node.id);
  bindNodeHandlers(node.id);
  bindGenericHandlers();
}

function renderModeCallout() {
  const guided = state.learningMode === "guided";
  return `
    <div class="mode-callout">
      <p><strong>${guided ? "Guided mode" : "Independent mode"}:</strong> ${guided ? "Use the chips to build strong evidence, then edit if you want." : "Use fewer prompts and write more of the evidence yourself."}</p>
      <span class="mini-badge ${guided ? "mint" : "yellow"}">${guided ? "more support" : "more challenge"}</span>
    </div>
  `;
}

function renderTeacherLessonMap(nodeId) {
  if (state.mode !== "teacher") return "";
  const current = NODE_LIST.find((node) => node.id === nodeId);
  return `
    <aside class="teacher-lesson-map" aria-label="Suggested lesson sequence">
      <h3>Suggested two-lesson structure</h3>
      <div class="lesson-map-grid">
        ${LESSON_SEQUENCE.map((lesson) => `
          <div>
            <strong>${escapeHtml(lesson.title)}</strong>
            <ol>
              ${lesson.nodes.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ol>
          </div>
        `).join("")}
      </div>
      <p><strong>Current evidence:</strong> ${escapeHtml(current?.evidence || "evidence checkpoint")} · ${escapeHtml(current?.level || "learning")}</p>
    </aside>
  `;
}

function renderTeacherNote(nodeId) {
  if (state.mode !== "teacher") return "";
  const note = TEACHER_NOTES[nodeId];
  return `
    <aside class="teacher-note" aria-label="Teacher notes">
      <h3>Teacher mode notes</h3>
      <dl>
        <dt>Purpose</dt><dd>${escapeHtml(note.purpose)}</dd>
        <dt>Timing</dt><dd>${escapeHtml(note.timing)}</dd>
        <dt>Misconception</dt><dd>${escapeHtml(note.misconception)}</dd>
        <dt>Prompt</dt><dd>${escapeHtml(note.prompt)}</dd>
        <dt>AS 92028 link</dt><dd>${escapeHtml(note.evidence)}</dd>
        <dt>Supports</dt><dd>${escapeHtml(note.supports)}</dd>
      </dl>
    </aside>
  `;
}

function renderLockedNode(nodeId) {
  if (nodeId === 11 && !hasExcellencePrerequisites()) {
    return `
      <div class="meter-lock">
        <h3>Excellence Builder is still locked</h3>
        <p>Collect at least one WHO, one WHY, one dollar value, one positive consequence, and one negative consequence first.</p>
        ${renderPrerequisiteList()}
      </div>
    `;
  }
  return `
    <div class="meter-lock">
      <h3>Locked for now</h3>
      <p>Complete the previous activity to unlock this node.</p>
    </div>
  `;
}

function renderMissionBrief() {
  const selected = state.priority;
  const cards = PRIORITIES.map((priority) => `
    <button type="button" class="choice-card ${selected === priority ? "is-selected" : ""}" data-action="choose-priority" data-priority="${escapeAttr(priority)}">
      <span class="card-kicker ${priority.includes("least") ? "yellow" : priority.includes("learning") ? "sky" : priority.includes("belonging") ? "mint" : ""}">priority</span>
      <h3>${escapeHtml(titleCase(priority))}</h3>
      <p>${priorityMicrocopy(priority)}</p>
    </button>
  `).join("");

  return `
    <section>
      <p class="sentence-frame">Choose your decision priority. Your priority will be checked against your final decision later.</p>
      <div class="node-grid" role="list">${cards}</div>
      ${selected ? `
        <div class="feedback good">
          <strong>Saved:</strong> ${escapeHtml(selected)}. Nice. Now we need evidence, not just vibes.
        </div>
      ` : ""}
      ${renderWhyMatters("Priority helps you explain what the decision team values before checking the money evidence.")}
      ${renderNodeActions(1)}
    </section>
  `;
}

function renderNeedIssueOpportunity() {
  const cards = NEED_TYPES.map(([label, copy]) => `
    <button type="button" class="choice-card ${state.needType === label ? "is-selected" : ""}" data-action="choose-need-type" data-type="${label}">
      <span class="card-kicker ${label === "Opportunity" ? "mint" : label === "Issue" ? "coral" : "sky"}">${label}</span>
      <h3>${label}</h3>
      <p>${copy}</p>
    </button>
  `).join("");

  return `
    <section>
      ${renderStudentTask("What am I doing?", "Name the starting point for the decision without spending the whole lesson on it.", "Evidence saved: one clear need / issue / opportunity sentence.")}
      <p class="sentence-frame">Quick check: what best fits this fictional funding scenario?</p>
      <div class="card-grid">${cards}</div>

      <div class="sentence-builder">
        <h3>Build the sentence</h3>
        ${renderChipBank("Choose a useful reason", NEED_CHIPS.map((chip) => chipButton(chip, "#needReason", chip, "strong", "This reason links the decision to budget pressure and improvement.")))}
        <div class="inline-fields">
          <label class="field-control wide">
            <span>${state.learningMode === "guided" ? "Edit my reason if needed" : "Write your reason"}</span>
            <textarea id="needReason" data-live-preview="need" placeholder="limited budget and improving student life / learning">${escapeHtml(state.needReason)}</textarea>
          </label>
        </div>
        <div id="needPreview" class="sentence-preview"></div>
        ${renderModelPair(MODEL_ANSWERS.need.weak, MODEL_ANSWERS.need.strong, "The strong version names the budget limit and the improvement purpose.")}
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-need">Save to notebook</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="need1">Hint 1</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="need2">Hint 2</button>
        </div>
        <div id="needFeedback">${state.completed[2] ? renderFeedback("good", "Strong enough. You named the decision starting point without overteaching it.") : ""}</div>
      </div>

      ${renderCheckpointStrip(["need / issue / opportunity", "limited budget", "student life or learning"], [Boolean(state.needType), /budget|fund|\$|25,?000|limited/i.test(state.needReason), /student|life|learning|wellbeing|belonging/i.test(state.needReason)])}
      ${renderWhyMatters("Need / issue / opportunity is the starting point. The lesson spine now moves to money evidence.")}
      ${renderNodeActions(2)}
    </section>
  `;
}

function renderPutakeCheck() {
  const cards = VALUES.map((value) => `
    <button type="button" class="value-card ${state.putakeValue === value.id ? "is-selected" : ""}" data-action="choose-putake" data-value="${escapeAttr(value.id)}">
      <span class="card-kicker ${value.id === "Akoranga" ? "sky" : value.id === "Whanaungatanga" ? "mint" : value.id === "Excellence" ? "yellow" : "coral"}">value</span>
      <h3>${escapeHtml(value.label)}</h3>
      <p>${state.putakeValue === value.id ? escapeHtml(value.explanation) : "Click to reveal the student-friendly meaning."}</p>
    </button>
  `).join("");

  return `
    <section>
      ${renderStudentTask("What am I doing?", "Connect the decision to purpose or values, then move back to evidence.", "Evidence saved: one pūtake / value sentence.")}
      <p class="sentence-frame">Choose a value connection. Pūtake supports your evidence, but it is not the whole answer.</p>
      <div class="value-grid">${cards}</div>
      <div class="sentence-builder">
        <h3>Build the value sentence</h3>
        ${renderChipBank("Useful because-links", getPutakeChips().map((chip) => chipButton(chip, "#putakeReason", chip, "strong", "This links the value to a concrete student outcome.")))}
        <div id="putakePreview" class="sentence-preview"></div>
        <div class="inline-fields">
          <label class="field-control wide">
            <span>${state.learningMode === "guided" ? "Edit my because-link if needed" : "Write your because-link"}</span>
            <textarea id="putakeReason" data-live-preview="putake" placeholder="explain the value connection in your own words">${escapeHtml(state.putakeReason)}</textarea>
          </label>
        </div>
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-putake">Save to notebook</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="putake1">Hint 1</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="putake2">Hint 2</button>
        </div>
        <div id="putakeFeedback">${state.completed[3] ? renderFeedback("good", "Pūtake saved. It supports the answer, but money and consequences still have work to do.") : ""}</div>
      </div>
      ${renderWhyMatters("Pūtake helps show the decision has a purpose, but A/M/E evidence still needs dollars, stakeholders, consequences, and action.")}
      ${renderNodeActions(3)}
    </section>
  `;
}

function renderProjectOptions() {
  const cards = PROJECTS.map((project) => {
    const isOpen = state.openProjectId === project.id;
    const explored = state.exploredProjects.includes(project.id);
    const answer = state.microAnswers[project.id] || "";
    return `
      <article class="project-card ${isOpen ? "is-selected" : ""}">
        ${projectIllustration(project.id)}
        <span class="card-kicker ${project.id === "outdoor" ? "yellow" : project.id === "study" ? "sky" : "mint"}">${explored ? "explored" : "option"}</span>
        <h3>${escapeHtml(project.name)}</h3>
        <ul class="plain-list">
          <li><span>Total first-year cost</span><strong>${formatMoney(project.totalCost)}</strong></li>
          <li><span>Annual maintenance</span><strong>${formatMoney(project.annualMaintenance)}</strong></li>
        </ul>
        <p><strong>Main benefit:</strong> ${escapeHtml(project.mainBenefit)}</p>
        <p><strong>Main risk:</strong> ${escapeHtml(project.mainRisk)}</p>
        <button type="button" class="secondary-btn" data-action="explore-project" data-project-id="${project.id}">${isOpen ? "Hide details" : "Explore"}</button>
        ${isOpen ? renderProjectDetails(project, answer) : ""}
      </article>
    `;
  }).join("");

  const exploredNames = state.exploredProjects.map(getProject).filter(Boolean).map((project) => project.shortName).join(" and ");
  return `
    <section>
      <p class="sentence-frame">Explore at least two options. Compare like with like: total cost with total cost.</p>
      <div class="project-grid">${cards}</div>
      ${state.exploredProjects.length >= 2 ? renderFeedback("good", `Options compared: ${escapeHtml(exploredNames)}. Add the strongest dollar value before moving on.`) : ""}
      ${renderWhyMatters("Options help you describe what the organisation could choose before justifying one decision.")}
      ${renderNodeActions(4)}
    </section>
  `;
}

function renderProjectDetails(project, answer) {
  const choices = [
    `${formatMoney(project.totalCost)} total first-year cost`,
    `${formatMoney(project.annualMaintenance)} annual maintenance`,
    `${formatMoney(project.moneyLeft)} money left`
  ];
  return `
    <div class="table-card">
      <h3>Cost details</h3>
      <ul class="cost-list">
        ${project.components.map(([label, amount]) => `<li><span>${escapeHtml(label)}</span><strong>${formatMoney(amount)}</strong></li>`).join("")}
      </ul>
      <p><strong>Financial advantage:</strong> ${escapeHtml(project.keyFinancialAdvantage)}</p>
      <p><strong>Financial disadvantage:</strong> ${escapeHtml(project.keyFinancialDisadvantage)}</p>
      <p class="sentence-frame">Which dollar value is most useful for comparing this option?</p>
      <div class="word-bank">
        ${choices.map((choice) => `
          <button type="button" class="word-chip ${answer === choice ? "is-selected" : ""}" data-action="micro-answer" data-project-id="${project.id}" data-answer="${escapeAttr(choice)}">${escapeHtml(choice)}</button>
        `).join("")}
      </div>
      ${answer ? renderFeedback(answer.startsWith(formatMoney(project.totalCost)) ? "good" : "warn", answer.startsWith(formatMoney(project.totalCost)) ? "Strong evidence move. Total first-year cost compares each project fairly." : "Useful, but total first-year cost is the cleanest first comparison.") : ""}
    </div>
  `;
}

function renderBudgetSimulator() {
  const selected = getProject(state.selectedProjectId) || PROJECTS[0];
  const percent = Math.round((selected.totalCost / FUND_AMOUNT) * 100);
  return `
    <section>
      ${renderStudentTask("What am I doing?", "Choose a project and turn the budget numbers into evidence.", "Evidence saved: cost, money left, and annual maintenance.")}
      <p class="sentence-frame">Pick one project. Watch what happens to the $25,000 fund.</p>
      <div class="project-grid">
        ${PROJECTS.map((project) => `
          <button type="button" class="project-card ${selected.id === project.id ? "is-selected" : ""}" data-action="select-budget-project" data-project-id="${project.id}">
            ${projectIllustration(project.id)}
            <h3>${escapeHtml(project.shortName)}</h3>
            <p><strong>${formatMoney(project.totalCost)}</strong> first-year cost</p>
            <p>${escapeHtml(project.mainBenefit)}</p>
          </button>
        `).join("")}
      </div>

      <div class="sentence-builder">
        <h3>${escapeHtml(selected.name)}</h3>
        <div class="budget-bar" aria-label="${escapeAttr(selected.name)} uses ${percent} percent of the fund">
          <div class="budget-fill" style="width:${percent}%"></div>
        </div>
        <div class="budget-labels">
          <span>Cost: ${formatMoney(selected.totalCost)}</span>
          <span>Left: ${formatMoney(selected.moneyLeft)}</span>
        </div>
        <p><strong>Annual maintenance:</strong> ${formatMoney(selected.annualMaintenance)}</p>
        <p>${escapeHtml(selected.interpretation)}</p>

        ${renderChipBank("Click the money evidence", [
          chipButton(`${formatMoney(selected.totalCost)} project cost`, "#budgetCost", formatMoney(selected.totalCost), "money", "Project cost added."),
          chipButton(`${formatMoney(selected.moneyLeft)} left`, "#budgetLeft", formatMoney(selected.moneyLeft), "money", "Money left added."),
          chipButton(`${formatMoney(selected.annualMaintenance)} annual maintenance`, "#budgetMaintenance", formatMoney(selected.annualMaintenance), "money", "Maintenance evidence added.")
        ])}
        <div id="budgetPreview" class="sentence-preview"></div>
        <div class="inline-fields">
          <label class="field-control">
            <span>Project cost</span>
            <input id="budgetCost" data-live-preview="budget" inputmode="numeric" value="${escapeAttr(state.budgetFill.cost)}" placeholder="${formatMoney(selected.totalCost)}">
          </label>
          <label class="field-control">
            <span>Money left</span>
            <input id="budgetLeft" data-live-preview="budget" inputmode="numeric" value="${escapeAttr(state.budgetFill.left)}" placeholder="${formatMoney(selected.moneyLeft)}">
          </label>
          <label class="field-control">
            <span>Annual maintenance</span>
            <input id="budgetMaintenance" data-live-preview="budget" inputmode="numeric" value="${escapeAttr(state.budgetFill.maintenance || "")}" placeholder="${formatMoney(selected.annualMaintenance)}">
          </label>
        </div>
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-budget">Save money evidence</button>
          <button type="button" class="ghost-btn" data-action="fill-budget">Use displayed numbers</button>
        </div>
        <div id="budgetFeedback">${state.completed[5] ? renderFeedback("good", "Nice. Now add the money evidence to your decision.") : ""}</div>
      </div>
      ${renderWhyMatters("DOLLAR VALUE helps you support financial decision-making.")}
      ${renderNodeActions(5)}
    </section>
  `;
}

function renderFinancialTool() {
  ensureComparisonDefaults();
  const left = getProject(state.financialComparison.left) || PROJECTS[0];
  const right = getProject(state.financialComparison.right) || PROJECTS[1];
  const cells = state.financialComparison.cells;

  return `
    <section>
      <p class="sentence-frame">Complete the cost-benefit analysis table. Two options is enough for practice.</p>
      <div class="inline-fields">
        <label class="field-control">
          <span>Option A</span>
          <select id="compareLeft">
            ${projectOptions(left.id)}
          </select>
        </label>
        <label class="field-control">
          <span>Option B</span>
          <select id="compareRight">
            ${projectOptions(right.id)}
          </select>
        </label>
      </div>

      <div class="comparison-table-wrap">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Evidence row</th>
              <th>${escapeHtml(left.shortName)}</th>
              <th>${escapeHtml(right.shortName)}</th>
            </tr>
          </thead>
          <tbody>
            ${comparisonRow("total", "Total first-year cost", formatMoney(left.totalCost), formatMoney(right.totalCost))}
            ${comparisonInputRow("maintenance", "Annual maintenance", left, right, "maintenance")}
            ${comparisonInputRow("left", "Money left from budget", left, right, "money left")}
            ${comparisonSelectRow("advantage", "Main financial advantage", left, right, "keyFinancialAdvantage")}
            ${comparisonSelectRow("disadvantage", "Main financial disadvantage", left, right, "keyFinancialDisadvantage")}
            ${comparisonRow("benefit", "Main non-financial benefit", left.mainBenefit, right.mainBenefit)}
            ${comparisonRow("risk", "Main risk", left.mainRisk, right.mainRisk)}
            ${comparisonInputTextRow("reach", "Likely number of students affected", left, right)}
            ${comparisonSelectRow("values", "Fit with school values", left, right, "valuesFit")}
          </tbody>
        </table>
      </div>

      <div class="table-actions">
        <button type="button" class="secondary-btn" data-action="check-financial-tool">Check table</button>
        <button type="button" class="ghost-btn" data-action="hint" data-hint="table1">Show hint</button>
        ${state.mode === "teacher" ? `<button type="button" class="ghost-btn" data-action="teacher-model">Teacher model</button>` : ""}
      </div>
      <div id="financialFeedback">${state.completed[6] ? renderFeedback("good", "Financial tool evidence saved. The table now has dollar values and trade-off clues.") : ""}</div>
      <div id="teacherModel"></div>

      ${renderWhyMatters("Financial data helps you move from preference to supported decision-making.")}
      ${renderNodeActions(6)}
    </section>
  `;
}

function renderDecisionSentence() {
  const selected = getProject(state.decision.projectId || state.selectedProjectId) || PROJECTS[0];
  const priority = state.priority || "not chosen yet";
  const reasonChips = getDecisionReasonChips(selected);
  const dataChips = getFinancialEvidenceChips(selected);
  const interpretationChips = getInterpretationChips(selected);
  return `
    <section>
      ${renderStudentTask("What am I doing?", "Make a decision and justify it with money evidence, not just preference.", "Evidence saved: a polished decision sentence.")}
      <p class="sentence-frame">Choose your final project and build the Achieved-ready decision sentence.</p>
      <div class="sentence-builder">
        <h3>Click-to-build decision</h3>
        <div class="inline-fields">
          <label class="field-control">
            <span>Final project</span>
            <select id="decisionProject" data-live-preview="decision">
              ${projectOptions(selected.id)}
            </select>
          </label>
          <label class="field-control">
            <span>Does it match your priority?</span>
            <select id="matchesPriority">
              <option value="">Choose</option>
              <option value="yes" ${state.decision.matchesPriority === "yes" ? "selected" : ""}>Yes</option>
              <option value="partly" ${state.decision.matchesPriority === "partly" ? "selected" : ""}>Partly</option>
              <option value="no" ${state.decision.matchesPriority === "no" ? "selected" : ""}>No</option>
            </select>
          </label>
        </div>

        <div class="draft-box">
          <h3>You chose: ${escapeHtml(selected.name)}</h3>
          <p><strong>Your financial evidence:</strong> ${formatMoney(selected.totalCost)} cost, ${formatMoney(selected.moneyLeft)} left, ${formatMoney(selected.annualMaintenance)} annual maintenance.</p>
          <p><strong>Your original priority:</strong> ${escapeHtml(priority)}</p>
        </div>

        ${renderChipBank("Need / issue / opportunity evidence", reasonChips.map((chip) => chipButton(chip, "#decisionReason", chip, "strong", "This explains the decision need.")))}
        ${renderChipBank("Dollar evidence", dataChips.map((chip) => chipButton(chip, "#decisionData", chip, "money", "Dollar evidence added.")))}
        ${renderChipBank("Financial interpretation", interpretationChips.map((chip) => chipButton(chip, "#decisionInterpretation", chip, "strong", "This explains what the numbers mean.")))}
        <div id="decisionPreview" class="sentence-preview"></div>
        <div class="inline-fields">
          <label class="field-control wide">
            <span>${state.learningMode === "guided" ? "Edit need reason" : "Write need reason"}</span>
            <textarea id="decisionReason" data-live-preview="decision" placeholder="explain how the project addresses the scenario">${escapeHtml(state.decision.reason)}</textarea>
          </label>
          <label class="field-control wide">
            <span>Dollar evidence</span>
            <textarea id="decisionData" data-live-preview="decision" placeholder="include cost, money left, or maintenance cost">${escapeHtml(state.decision.dataSupport)}</textarea>
          </label>
          <label class="field-control wide">
            <span>What the money means</span>
            <textarea id="decisionInterpretation" data-live-preview="decision" placeholder="explain flexibility, cost pressure, or value">${escapeHtml(state.decision.interpretation)}</textarea>
          </label>
          <label class="field-control wide">
            <span>Optional: edit my full sentence</span>
            <textarea id="decisionCustom" data-live-preview="decision" placeholder="leave blank to use the generated sentence">${escapeHtml(state.decision.customSentence)}</textarea>
          </label>
        </div>
        ${renderModelPair(MODEL_ANSWERS.decision.weak, MODEL_ANSWERS.decision.strong, "The strong version names the project, gives dollar values, and interprets what the money means.")}

        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-decision">Save decision to notebook</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="decision1">Hint 1</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="decision2">Hint 2</button>
        </div>
        <div id="decisionFeedback">${state.completed[7] ? renderFeedback("good", "Strong evidence move. The decision now has project, reason, and dollar support.") : ""}</div>
      </div>

      ${renderCheckpointStrip(["project named", "dollar value", "financial interpretation"], [Boolean(selected), hasMoney(state.decision.dataSupport), Boolean(state.decision.interpretation)])}
      ${renderWhyMatters("DOLLAR VALUE helps you justify the decision, not just announce it.")}
      ${renderNodeActions(7)}
    </section>
  `;
}

function renderStakeholderReactions() {
  const project = getSelectedProjectOrPrompt();
  if (!project) return renderSelectProjectPrompt();

  const cards = STAKEHOLDER_NAMES.map((name) => {
    const reaction = project.stakeholders[name];
    const viewed = state.viewedStakeholders.includes(name);
    const mapValue = state.stakeholderMap[name] || "";
    return `
      <article class="reaction-card ${viewed ? "is-selected" : ""}">
        <h3>${escapeHtml(name)}</h3>
        ${viewed ? `
          <p><strong>Perspective:</strong> ${escapeHtml(reaction.perspective)}</p>
          <p><strong>They value:</strong> ${escapeHtml(reaction.value)}</p>
          <p><strong>Possible concern:</strong> ${escapeHtml(reaction.concern)}</p>
        ` : `<p>Tap to reveal a project-specific reaction.</p>`}
        <button type="button" class="mini-btn" data-action="view-stakeholder" data-stakeholder="${escapeAttr(name)}">${viewed ? "Reaction shown" : "Show reaction"}</button>
        <label class="field-control">
          <span>Conflict map</span>
          <select data-map-stakeholder="${escapeAttr(name)}">
            <option value="">Place stakeholder</option>
            <option value="strong" ${mapValue === "strong" ? "selected" : ""}>strongly supports</option>
            <option value="partial" ${mapValue === "partial" ? "selected" : ""}>partly supports</option>
            <option value="concerned" ${mapValue === "concerned" ? "selected" : ""}>concerned / may oppose</option>
          </select>
        </label>
      </article>
    `;
  }).join("");

  return `
    <section>
      ${renderStudentTask("What am I doing?", "Explain who is affected, why they care, and how the decision affects them.", "Evidence saved: at least two stakeholder perspectives.")}
      <p class="sentence-frame">Click stakeholders. Then save at least two WHO + WHY perspectives.</p>
      <div class="reaction-grid">${cards}</div>

      <div class="sentence-builder">
        <h3>Click-to-build stakeholder perspective</h3>
        <div class="inline-fields">
          <label class="field-control">
            <span>WHO</span>
            <select id="stakeholderWho" data-live-preview="stakeholder">
              <option value="">Choose</option>
              ${STAKEHOLDER_NAMES.map((name) => `<option value="${escapeAttr(name)}" ${state.stakeholderDraft.who === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control">
            <span>Support or concern?</span>
            <select id="stakeholderStance" data-live-preview="stakeholder">
              ${["may support", "may be concerned about"].map((choice) => `<option value="${choice}" ${state.stakeholderDraft.stance === choice ? "selected" : ""}>${choice}</option>`).join("")}
            </select>
          </label>
        </div>
        ${renderChipBank("Use reaction evidence", getStakeholderBuilderChips(project).map((chip) => chipButton(chip.label, chip.target, chip.value, chip.strength, chip.feedback)))}
        <div id="stakeholderPreview" class="sentence-preview"></div>
        <div class="inline-fields">
          <label class="field-control wide">
            <span>WHY</span>
            <textarea id="stakeholderWhy" data-live-preview="stakeholder" placeholder="explain what this stakeholder values or worries about">${escapeHtml(state.stakeholderDraft.why)}</textarea>
          </label>
          <label class="field-control wide">
            <span>They value...</span>
            <input id="stakeholderValue" data-live-preview="stakeholder" value="${escapeAttr(state.stakeholderDraft.value)}" placeholder="learning access, belonging, fairness, budget flexibility">
          </label>
          <label class="field-control wide">
            <span>Specific impact</span>
            <textarea id="stakeholderImpact" data-live-preview="stakeholder" placeholder="explain how this decision affects them">${escapeHtml(state.stakeholderDraft.impact)}</textarea>
          </label>
        </div>
        ${renderModelPair(MODEL_ANSWERS.stakeholder.weak, MODEL_ANSWERS.stakeholder.strong, "The strong version names a stakeholder, why they care, what they value, and the effect on them.")}
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="save-stakeholder">Save stakeholder perspective</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="stakeholder1">Hint 1</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="stakeholder2">Hint 2</button>
        </div>
        <div id="stakeholderFeedback"></div>
      </div>

      <div class="draft-box">
        <h3>Saved perspectives</h3>
        ${state.stakeholderPerspectives.length ? state.stakeholderPerspectives.map((item, index) => `
          <p><strong>${index + 1}.</strong> ${escapeHtml(item.sentence)}</p>
        `).join("") : `<p>No saved stakeholder perspectives yet.</p>`}
      </div>

      <div class="field-frame">
        <h3>Stakeholder Conflict Map</h3>
        <div class="conflict-board">
          ${["strong", "partial", "concerned"].map(renderConflictColumn).join("")}
        </div>
        <p class="sentence-frame">First, name the perspective the decision strongly considers.</p>
        <div class="inline-fields">
          <label class="field-control">
            <span>Strongly considers</span>
            <select id="conflictConsiders">
              <option value="">Choose</option>
              ${STAKEHOLDER_NAMES.map((name) => `<option value="${escapeAttr(name)}" ${state.conflictStatements.considers === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control wide">
            <span>Because</span>
            <input id="conflictConsidersWhy" value="${escapeAttr(state.conflictStatements.considersWhy)}" placeholder="link the decision to their perspective">
          </label>
        </div>
        <p class="sentence-frame">Then, name the perspective the decision does not fully meet.</p>
        <div class="inline-fields">
          <label class="field-control">
            <span>Does not fully meet</span>
            <select id="conflictNotMeet">
              <option value="">Choose</option>
              ${STAKEHOLDER_NAMES.map((name) => `<option value="${escapeAttr(name)}" ${state.conflictStatements.notMeet === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control wide">
            <span>Because</span>
            <input id="conflictNotMeetWhy" value="${escapeAttr(state.conflictStatements.notMeetWhy)}" placeholder="explain what is less considered">
          </label>
        </div>
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-stakeholders">Check stakeholder layer</button>
        </div>
        <div id="conflictFeedback">${state.completed[8] ? renderFeedback("good", "You unlocked the stakeholder layer. Almost Merit-ready. Add consequences next.") : ""}</div>
      </div>

      ${renderWhyMatters("WHO helps you identify stakeholders. WHY helps you explain stakeholder perspectives.")}
      ${renderNodeActions(8)}
    </section>
  `;
}

function renderConflictColumn(level) {
  const labels = {
    strong: "strongly supports",
    partial: "partly supports",
    concerned: "concerned / may oppose"
  };
  const names = STAKEHOLDER_NAMES.filter((name) => state.stakeholderMap[name] === level);
  return `
    <div class="conflict-column">
      <h3>${labels[level]}</h3>
      ${names.length ? names.map((name) => `<span class="mini-badge ${level === "strong" ? "mint" : level === "partial" ? "yellow" : "coral"}">${escapeHtml(name)}</span>`).join(" ") : `<p class="empty-state">No stakeholders placed yet.</p>`}
    </div>
  `;
}

function renderConsequenceSorter() {
  const project = getSelectedProjectOrPrompt();
  if (!project) return renderSelectProjectPrompt();
  const allSorted = project.consequences.every((card) => state.consequenceSort[card.id]);
  const allCorrect = project.consequences.every((card) => state.consequenceSort[card.id] === card.category);
  const positives = project.consequences.filter((card) => card.sentiment === "positive");
  const negatives = project.consequences.filter((card) => card.sentiment === "negative");

  return `
    <section>
      <p class="sentence-frame">Sort each consequence. Good evidence names who or what is affected.</p>
      <div class="sort-board">
        ${Object.entries(CATEGORY_LABELS).map(([key, label]) => `
          <div class="sort-column">
            <h3>${escapeHtml(label)}</h3>
            ${project.consequences.filter((card) => state.consequenceSort[card.id] === key).map((card) => renderSortCard(card, project, allSorted)).join("") || `<p class="empty-state">No cards here yet.</p>`}
          </div>
        `).join("")}
      </div>
      <h3>Unsorted cards</h3>
      <div class="consequence-grid">
        ${project.consequences.filter((card) => !state.consequenceSort[card.id]).map((card) => renderSortCard(card, project, allSorted)).join("") || `<p class="empty-state">All cards have a category. Check them.</p>`}
      </div>

      <div class="field-frame">
        <div class="inline-fields">
          <label class="field-control">
            <span>Positive consequence for notebook</span>
            <select id="positiveConsequence">
              <option value="">Choose</option>
              ${positives.map((card) => `<option value="${escapeAttr(card.text)}" ${state.chosenPositiveConsequence === card.text ? "selected" : ""}>${escapeHtml(card.text)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control">
            <span>Negative consequence for notebook</span>
            <select id="negativeConsequence">
              <option value="">Choose</option>
              ${negatives.map((card) => `<option value="${escapeAttr(card.text)}" ${state.chosenNegativeConsequence === card.text ? "selected" : ""}>${escapeHtml(card.text)}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-consequences">Check sorter</button>
        </div>
        <div id="consequenceFeedback">${state.completed[9] ? renderFeedback("good", "Consequences saved. Positive and negative impacts are now in your evidence chain.") : allSorted && !allCorrect ? renderFeedback("warn", "A few cards need another look. Is the impact on the organisation or a stakeholder?") : ""}</div>
      </div>

      ${renderWhyMatters("CONSEQUENCE helps you move toward Merit because it explains what happens after the decision.")}
      ${renderNodeActions(9)}
    </section>
  `;
}

function renderSortCard(card, project, revealCorrectness) {
  const chosen = state.consequenceSort[card.id] || "";
  const correctnessClass = revealCorrectness && chosen ? (chosen === card.category ? "is-correct" : "is-weak") : "";
  return `
    <article class="sort-card ${correctnessClass}" data-card-id="${card.id}">
      <p>${escapeHtml(card.text)}</p>
      <div class="sort-actions">
        ${Object.entries(CATEGORY_LABELS).map(([key, label]) => `
          <button type="button" class="option-btn ${chosen === key ? "is-selected" : ""}" data-action="sort-consequence" data-card-id="${card.id}" data-category="${key}">
            ${shortCategory(label)}
          </button>
        `).join("")}
      </div>
      ${revealCorrectness && chosen && chosen !== card.category ? `<p class="field-hint">Try: ${escapeHtml(CATEGORY_LABELS[card.category])}.</p>` : ""}
    </article>
  `;
}

function renderConsequenceChain() {
  const project = getSelectedProjectOrPrompt();
  if (!project) return renderSelectProjectPrompt();
  const positive = state.chosenPositiveConsequence || project.positiveConsequences[0];
  const negative = state.chosenNegativeConsequence || project.negativeConsequences[0];

  return `
    <section>
      ${renderStudentTask("What am I doing?", "Turn each consequence into a clear cause → effect → stakeholder explanation.", "Evidence saved: one positive and one negative consequence chain.")}
      <p class="sentence-frame">Build one positive chain and one negative chain. Cause → effect → stakeholder.</p>
      ${renderChainFrame("positive", positive, project)}
      ${renderChainFrame("negative", negative, project)}
      <div class="section-actions">
        <button type="button" class="secondary-btn" data-action="check-chains">Check chains</button>
        <button type="button" class="ghost-btn" data-action="hint" data-hint="chain1">Hint 1</button>
        <button type="button" class="ghost-btn" data-action="hint" data-hint="chain2">Hint 2</button>
      </div>
      <div id="chainFeedback">${state.completed[10] ? renderFeedback("good", "Trade-off spotted next. You now have positive and negative cause-effect evidence.") : ""}</div>
      ${renderWhyMatters("CONSEQUENCE is stronger when you show cause, effect, stakeholder, and why it matters.")}
      ${renderNodeActions(10)}
    </section>
  `;
}

function renderChainFrame(kind, defaultConsequence, project) {
  const chain = state.consequenceChains[kind] || {};
  const tone = kind === "positive" ? "positive" : "negative";
  const consequencePool = kind === "positive" ? project.positiveConsequences : project.negativeConsequences;
  return `
    <div class="sentence-builder">
      <span class="card-kicker ${kind === "positive" ? "mint" : "coral"}">${kind} chain</span>
      ${renderChipBank("Consequence chips", consequencePool.map((chip) => chipButton(chip, `#${kind}Effect`, chip, kind === "positive" ? "strong" : "caution", "Consequence added.")))}
      ${renderChipBank("Why it matters chips", getStakeholderValueChips(project).map((chip) => chipButton(chip, `#${kind}Why`, chip, "strong", "Why-it-matters evidence added.")))}
      <div id="${kind}ChainPreview" class="sentence-preview"></div>
      <div class="inline-fields">
        <label class="field-control wide">
          <span>Effect</span>
          <input id="${kind}Effect" data-live-preview="chain" value="${escapeAttr(chain.effect || defaultConsequence)}" placeholder="${escapeAttr(defaultConsequence)}">
        </label>
        <label class="field-control">
          <span>Stakeholder</span>
          <select id="${kind}Stakeholder" data-live-preview="chain">
            <option value="">Choose</option>
            ${STAKEHOLDER_NAMES.map((name) => `<option value="${escapeAttr(name)}" ${(chain.stakeholder || "") === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}
          </select>
        </label>
        <label class="field-control wide">
          <span>Because they care about...</span>
          <input id="${kind}Why" data-live-preview="chain" value="${escapeAttr(chain.why || "")}" placeholder="learning access, budget flexibility, workload, belonging">
        </label>
        <label class="field-control wide">
          <span>Why this is ${kind}</span>
          <input id="${kind}Reason" data-live-preview="chain" value="${escapeAttr(chain.reason || "")}" placeholder="explain the result, not just good or bad">
        </label>
      </div>
    </div>
  `;
}

function renderTradeoffBuilder() {
  const project = getSelectedProjectOrPrompt();
  if (!project) return renderSelectProjectPrompt();
  if (!hasExcellencePrerequisites()) {
    return `
      <section>
        <div class="meter-lock">
          <h3>Collect the full chain first</h3>
          <p>Excellence thinking needs WHO, WHY, dollar value, positive consequence, and negative consequence.</p>
          ${renderPrerequisiteList()}
        </div>
      </section>
    `;
  }

  const alternatives = PROJECTS.filter((item) => item.id !== project.id);
  return `
    <section>
      ${renderStudentTask("What am I doing?", "Compare who or what is prioritised with who or what is less fully met.", "Evidence saved: one trade-off analysis sentence.")}
      <p class="sentence-frame">Analyse the trade-off. Do not just repeat the benefit.</p>
      <div class="sentence-builder">
        <h3>Click-to-build trade-off</h3>
        ${renderChipBank("Reason chips", getTradeoffReasonChips(project).map((chip) => chipButton(chip, "#tradeReason", chip, hasMoney(chip) ? "money" : "strong", "Trade-off reason added.")))}
        ${renderChipBank("Trade-off chips", getTradeoffChips(project).map((chip) => chipButton(chip, "#tradeTradeoff", chip, "caution", "Trade-off added.")))}
        <div id="tradeoffPreview" class="sentence-preview"></div>
        <div class="inline-fields">
          <label class="field-control">
            <span>Stakeholder A</span>
            <select id="tradeStakeholderA" data-live-preview="tradeoff">
              <option value="">Choose</option>
              ${STAKEHOLDER_NAMES.map((name) => `<option value="${escapeAttr(name)}" ${state.tradeoff.stakeholderA === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control">
            <span>Alternative option</span>
            <select id="tradeAlternative" data-live-preview="tradeoff">
              <option value="">Choose</option>
              ${alternatives.map((item) => `<option value="${escapeAttr(item.name)}" ${state.tradeoff.alternative === item.name ? "selected" : ""}>${escapeHtml(item.name)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control">
            <span>Prioritises</span>
            <select id="tradePriority" data-live-preview="tradeoff">
              <option value="">Choose</option>
              ${[...STAKEHOLDER_NAMES, "Akoranga", "Whanaungatanga", "financial flexibility", "learning access"].map((item) => `<option value="${escapeAttr(item)}" ${state.tradeoff.priority === item ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control wide">
            <span>Because</span>
            <input id="tradeReason" data-live-preview="tradeoff" value="${escapeAttr(state.tradeoff.reason)}" placeholder="include a dollar value or a clear reason">
          </label>
        </div>

        <p class="sentence-frame">Now explain what is considered and what is less fully met.</p>
        <div class="inline-fields">
          <label class="field-control">
            <span>Considered</span>
            <input id="tradeConsidered" data-live-preview="tradeoff" value="${escapeAttr(state.tradeoff.considered)}" placeholder="who or what is prioritised">
          </label>
          <label class="field-control">
            <span>Not fully met</span>
            <input id="tradeNotMet" data-live-preview="tradeoff" value="${escapeAttr(state.tradeoff.notMet)}" placeholder="who or what misses out">
          </label>
        </div>

        <p class="sentence-frame">Finish by stating the trade-off clearly.</p>
        <label class="field-control wide">
          <span>Trade-off</span>
          <textarea id="tradeTradeoff" data-live-preview="tradeoff" placeholder="Who gains? Who loses? What is sacrificed?">${escapeHtml(state.tradeoff.tradeoff)}</textarea>
        </label>

        <div class="draft-box">
          <h3>Example moves</h3>
          <p>Compare the chosen project with one not chosen.</p>
          <p>Name who gains, who loses, and why the decision is still reasonable.</p>
        </div>

        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-tradeoff">Check trade-off</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="tradeoff1">Hint 1</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="tradeoff2">Hint 2</button>
        </div>
        <div id="tradeoffFeedback">${state.completed[11] ? renderFeedback("good", "This is the kind of trade-off thinking that supports Excellence.") : ""}</div>
      </div>
      ${renderWhyMatters("Trade-off thinking analyses how the decision considers some perspectives more than others.")}
      ${renderNodeActions(11)}
    </section>
  `;
}

function renderResponseBuilder() {
  const project = getSelectedProjectOrPrompt();
  if (!project) return renderSelectProjectPrompt();
  const negativeOptions = [
    state.chosenNegativeConsequence,
    ...project.negativeConsequences,
    ...project.consequences.filter((card) => card.sentiment === "negative").map((card) => card.text)
  ].filter(Boolean);
  const uniqueNegativeOptions = [...new Set(negativeOptions)];

  return `
    <section>
      ${renderStudentTask("What am I doing?", "Choose a negative consequence and build a specific response action.", "Evidence saved: one action with resource, person or timing, and impact.")}
      <p class="sentence-frame">Choose one negative consequence. Make the response specific enough to reduce it.</p>
      <div class="sentence-builder">
        <h3>Click-to-build response strategy</h3>
        ${renderChipBank("Strong action chips", project.possibleResponseActions.map((chip) => chipButton(chip, "#responseAction", chip, "strong", "Specific action added.")))}
        ${renderChipBank("Resource / timing chips", getResponseResourceChips(project).map((chip) => chipButton(chip.label, chip.target, chip.value, chip.strength, chip.feedback)))}
        <div id="responsePreview" class="sentence-preview"></div>
        <div class="inline-fields">
          <label class="field-control wide">
            <span>Negative consequence</span>
            <select id="responseConsequence" data-live-preview="response">
              <option value="">Choose</option>
              ${uniqueNegativeOptions.map((text) => `<option value="${escapeAttr(text)}" ${state.response.consequence === text ? "selected" : ""}>${escapeHtml(text)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control">
            <span>Who is affected?</span>
            <select id="responseWho" data-live-preview="response">
              <option value="">Choose</option>
              ${STAKEHOLDER_NAMES.map((name) => `<option value="${escapeAttr(name)}" ${state.response.who === name ? "selected" : ""}>${escapeHtml(name)}</option>`).join("")}
            </select>
          </label>
          <label class="field-control wide">
            <span>Why does it matter?</span>
            <input id="responseWhy" data-live-preview="response" value="${escapeAttr(state.response.why)}" placeholder="explain why this consequence matters">
          </label>
          <label class="field-control wide">
            <span>What action will the school take?</span>
            <input id="responseAction" data-live-preview="response" value="${escapeAttr(state.response.action)}" placeholder="specific action">
          </label>
          <label class="field-control">
            <span>Cost or resource</span>
            <input id="responseResource" data-live-preview="response" value="${escapeAttr(state.response.resource)}" placeholder="$1,500, club leaders, four weeks">
          </label>
          <label class="field-control">
            <span>When?</span>
            <input id="responseWhen" data-live-preview="response" value="${escapeAttr(state.response.when)}" placeholder="during lunch, after four weeks">
          </label>
          <label class="field-control wide">
            <span>How will it reduce the consequence?</span>
            <textarea id="responseHow" data-live-preview="response" placeholder="link the action back to the negative consequence">${escapeHtml(state.response.how)}</textarea>
          </label>
        </div>
        ${renderModelPair(MODEL_ANSWERS.response.weak, MODEL_ANSWERS.response.strong, "The strong version says who does what, using what resource, when, and how it reduces the consequence.")}
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-response">Check response strategy</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="response1">Hint 1</button>
          <button type="button" class="ghost-btn" data-action="hint" data-hint="response2">Hint 2</button>
        </div>
        <div id="responseFeedback">${state.completed[12] ? renderFeedback("good", "This is getting stronger. The action is specific and linked to the consequence.") : ""}</div>
      </div>
      ${renderWhyMatters("RESPONSE ACTION helps you move toward Excellence because it explains how the organisation could reduce a consequence.")}
      ${renderNodeActions(12)}
    </section>
  `;
}

function renderExitTicket() {
  const project = getSelectedProjectOrPrompt();
  const draft = buildExitDraft(project);
  const finalAnswer = state.finalAnswer || buildFinalAnswerText();
  return `
    <section>
      ${renderStudentTask("What am I doing?", "Assemble the evidence you built into one coherent Commerce answer.", "Evidence saved: final answer draft.")}
      <p class="sentence-frame">Finish with a concise exit ticket. This is an evidence readiness check, not an official grade.</p>
      ${renderReadinessFull()}
      <div class="sentence-builder">
        <h3>Final answer draft</h3>
        <div class="sentence-preview">${escapeHtml(finalAnswer)}</div>
        <label class="field-control wide">
          <span>Edit final answer</span>
          <textarea id="finalAnswer" data-live-preview="exit" placeholder="edit the full answer if you want">${escapeHtml(finalAnswer)}</textarea>
        </label>
        <h3>Quick exit ticket</h3>
        <label class="field-control wide">
          <span>1. My decision is...</span>
          <input id="exitDecision" data-live-preview="exit" value="${escapeAttr(state.exitTicket.decision || draft.decision)}">
        </label>
        <label class="field-control wide">
          <span>2. One dollar value that supports my decision is...</span>
          <input id="exitDollar" data-live-preview="exit" value="${escapeAttr(state.exitTicket.dollar || draft.dollar)}">
        </label>
        <label class="field-control wide">
          <span>3. One stakeholder perspective I considered is...</span>
          <input id="exitStakeholder" data-live-preview="exit" value="${escapeAttr(state.exitTicket.stakeholder || draft.stakeholder)}">
        </label>
        <label class="field-control wide">
          <span>4. One possible negative consequence is...</span>
          <input id="exitNegative" data-live-preview="exit" value="${escapeAttr(state.exitTicket.negative || draft.negative)}">
        </label>
        <label class="field-control wide">
          <span>5. One specific response strategy is...</span>
          <textarea id="exitResponse" data-live-preview="exit">${escapeHtml(state.exitTicket.response || draft.response)}</textarea>
        </label>
        <div class="section-actions">
          <button type="button" class="secondary-btn" data-action="check-exit">Save final answer</button>
          <button type="button" class="primary-btn" data-action="copy-exit">Copy exit ticket</button>
          <button type="button" class="primary-btn" data-action="copy-final">Copy final answer</button>
          <button type="button" class="ghost-btn" data-action="print-exit">Print exit ticket</button>
          <button type="button" class="ghost-btn" data-action="placeholder-submit">Submit through Google Classroom or Google Form</button>
        </div>
        <div id="exitFeedback">${state.completed[13] ? renderFeedback("good", "Exit ticket ready. The evidence chain is visible.") : ""}</div>
      </div>
      ${renderWhyMatters("The exit ticket pulls the same answer together: decision → dollar value → stakeholder → consequence → response.")}
      ${renderNodeActions(13)}
    </section>
  `;
}

function bindNodeHandlers(nodeId) {
  const root = elements.nodeContent;
  root.querySelectorAll("[data-action='choose-priority']").forEach((button) => {
    button.addEventListener("click", () => {
      state.priority = button.dataset.priority;
      addNotebook("priority", `My decision priority is "${state.priority}". I will check whether my final project matches this priority.`);
      completeNode(1, "Priority saved. Your evidence path is open.");
    });
  });

  root.querySelectorAll("[data-action='choose-need-type']").forEach((button) => {
    button.addEventListener("click", () => {
      state.needType = button.dataset.type;
      persist();
      renderNode();
    });
  });

  root.querySelectorAll("[data-action='choose-putake']").forEach((button) => {
    button.addEventListener("click", () => {
      state.putakeValue = button.dataset.value;
      persist();
      renderNode();
    });
  });

  root.querySelectorAll("[data-action='explore-project']").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.projectId;
      state.openProjectId = state.openProjectId === id ? "" : id;
      if (!state.exploredProjects.includes(id)) state.exploredProjects.push(id);
      maybeCompleteProjectOptions(false);
      persist();
      renderNode();
    });
  });

  root.querySelectorAll("[data-action='micro-answer']").forEach((button) => {
    button.addEventListener("click", () => {
      state.microAnswers[button.dataset.projectId] = button.dataset.answer;
      maybeCompleteProjectOptions(true);
      saveAndRender();
    });
  });

  root.querySelectorAll("[data-action='select-budget-project']").forEach((button) => {
    button.addEventListener("click", () => {
      selectProjectForBudget(button.dataset.projectId);
      saveAndRender();
    });
  });

  root.querySelectorAll("[data-action='sort-consequence']").forEach((button) => {
    button.addEventListener("click", () => {
      state.consequenceSort[button.dataset.cardId] = button.dataset.category;
      persist();
      renderNode();
    });
  });

  root.querySelectorAll("[data-action='view-stakeholder']").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.stakeholder;
      if (!state.viewedStakeholders.includes(name)) state.viewedStakeholders.push(name);
      persist();
      renderNode();
    });
  });

  root.querySelectorAll("[data-action='use-chip']").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.target;
      const value = button.dataset.value || "";
      const mode = button.dataset.fillMode || "replace";
      setFieldFromChip(target, value, mode);
      updateLivePreviews();
      showToast(button.dataset.feedback || "Evidence chip added.");
    });
  });

  root.querySelectorAll("[data-live-preview]").forEach((field) => {
    field.addEventListener("input", updateLivePreviews);
    field.addEventListener("change", updateLivePreviews);
  });

  root.querySelectorAll("[data-map-stakeholder]").forEach((select) => {
    select.addEventListener("change", () => {
      state.stakeholderMap[select.dataset.mapStakeholder] = select.value;
      persist();
      renderNode();
    });
  });

  const handlers = {
    "check-need": checkNeed,
    "check-putake": checkPutake,
    "check-budget": checkBudget,
    "fill-budget": fillBudgetNumbers,
    "check-financial-tool": checkFinancialTool,
    "teacher-model": showTeacherModel,
    "check-decision": checkDecision,
    "save-stakeholder": saveStakeholderPerspective,
    "check-stakeholders": checkStakeholderLayer,
    "check-consequences": checkConsequences,
    "check-chains": checkChains,
    "check-tradeoff": checkTradeoff,
    "check-response": checkResponse,
    "check-exit": checkExitTicket,
    "copy-exit": copyExitTicket,
    "copy-final": () => {
      captureExitTicket();
      copyText(buildFinalAnswerText(), "Final answer copied.");
    },
    "print-exit": () => openPrintView("exit"),
    "placeholder-submit": () => showToast("Placeholder only. Use your class Google Classroom or Form link.")
  };

  Object.entries(handlers).forEach(([action, handler]) => {
    root.querySelectorAll(`[data-action='${action}']`).forEach((button) => {
      button.addEventListener("click", handler);
    });
  });

  const compareLeft = root.querySelector("#compareLeft");
  const compareRight = root.querySelector("#compareRight");
  if (compareLeft) {
    compareLeft.addEventListener("change", () => {
      state.financialComparison.left = compareLeft.value;
      if (state.financialComparison.left === state.financialComparison.right) {
        state.financialComparison.right = PROJECTS.find((project) => project.id !== compareLeft.value).id;
      }
      state.financialComparison.cells = {};
      saveAndRender();
    });
  }
  if (compareRight) {
    compareRight.addEventListener("change", () => {
      state.financialComparison.right = compareRight.value;
      if (state.financialComparison.left === state.financialComparison.right) {
        state.financialComparison.left = PROJECTS.find((project) => project.id !== compareRight.value).id;
      }
      state.financialComparison.cells = {};
      saveAndRender();
    });
  }

  const decisionProject = root.querySelector("#decisionProject");
  if (decisionProject) {
    decisionProject.addEventListener("change", () => {
      const previous = state.selectedProjectId;
      state.decision.projectId = decisionProject.value;
      state.selectedProjectId = decisionProject.value;
      if (previous && previous !== decisionProject.value) resetProjectDependentWork();
      persist();
      renderNode();
    });
  }

  bindHints(root);
  updateLivePreviews();
}

function bindGenericHandlers() {
  elements.nodeContent.querySelectorAll("[data-action='go-next']").forEach((button) => {
    button.addEventListener("click", goNext);
  });
  elements.nodeContent.querySelectorAll("[data-action='go-previous']").forEach((button) => {
    button.addEventListener("click", goPrevious);
  });
  elements.nodeContent.querySelectorAll("[data-action='add-current-note']").forEach((button) => {
    button.addEventListener("click", () => {
      const noteKey = button.dataset.noteKey;
      if (state.notebook[noteKey]) {
        showToast("Already in your notebook.");
      } else {
        showToast("Complete this activity first.");
      }
    });
  });
}

function bindHints(root) {
  root.querySelectorAll("[data-action='hint']").forEach((button) => {
    button.addEventListener("click", () => showHint(button.dataset.hint));
  });
}

function showHint(key) {
  const hints = {
    need1: "Try naming the limited $25,000 fund.",
    need2: "A strong answer says the school cannot fund everything and wants to improve student life or learning.",
    putake1: "Pick one value and connect it to the decision purpose.",
    putake2: "Example structure: This connects to [value] because it helps students [specific reason].",
    table1: "Use the same type of dollar evidence for both options: total cost, money left, and annual maintenance.",
    decision1: "Name the project and add a dollar value.",
    decision2: "Try: The financial data supports this because it costs $____ and leaves $____.",
    stakeholder1: "WHO is affected? Choose a real stakeholder group.",
    stakeholder2: "WHY means what they value, need, or worry about.",
    chain1: "Cause is the chosen project. Effect is what happens after.",
    chain2: "Add a stakeholder and explain why the effect matters to them.",
    tradeoff1: "Excellence thinking usually compares the chosen project with an option not chosen.",
    tradeoff2: "Ask: who gains, who loses, and what is sacrificed?",
    response1: "Make the action specific: person or team, money or resource, and timing.",
    response2: "Link the action directly to reducing the negative consequence."
  };
  showToast(hints[key] || "Try adding a specific WHO, WHY, dollar value, consequence, or action.");
}

function checkNeed() {
  const reason = getValue("#needReason");
  state.needReason = reason;
  const feedback = document.querySelector("#needFeedback");
  if (!state.needType) {
    feedback.innerHTML = renderFeedback("warn", "Choose Need, Issue, or Opportunity first.");
    persist();
    return;
  }
  if (isVague(reason) || reason.length < 12) {
    feedback.innerHTML = renderFeedback("warn", "Explain how this option addresses the need, issue, or opportunity.");
    persist();
    return;
  }
  const hasBudget = /budget|fund|\$|25,?000|cannot fund|limited/i.test(reason);
  const hasPurpose = /student|life|learning|wellbeing|belonging|school/i.test(reason);
  if (!hasBudget || !hasPurpose) {
    feedback.innerHTML = renderFeedback("warn", "Good start. Mention the limited budget and improving student life or learning.");
    persist();
    return;
  }
  const article = state.needType === "Opportunity" || state.needType === "Issue" ? "an" : "a";
  const sentence = `The school is responding to ${article} ${state.needType.toLowerCase()} because ${reason}`;
  addNotebook("need", sentence.endsWith(".") ? sentence : `${sentence}.`);
  feedback.innerHTML = renderFeedback("good", "Strong. You kept the starting point short and clear.");
  completeNode(2, "Need / issue / opportunity saved.");
}

function checkPutake() {
  const reason = getValue("#putakeReason");
  state.putakeReason = reason;
  const feedback = document.querySelector("#putakeFeedback");
  if (!state.putakeValue) {
    feedback.innerHTML = renderFeedback("warn", "Choose one value first.");
    persist();
    return;
  }
  if (isVague(reason) || reason.length < 12) {
    feedback.innerHTML = renderFeedback("warn", "Add a because link. How does this value connect to the decision?");
    persist();
    return;
  }
  addNotebook("putake", `This decision connects to ${state.putakeValue} because ${reason}`);
  feedback.innerHTML = renderFeedback("good", "Pūtake saved. Now the grade evidence still needs dollars and consequences.");
  completeNode(3, "Pūtake saved.");
}

function maybeCompleteProjectOptions(fromAnswer) {
  const correctAnswers = Object.entries(state.microAnswers).filter(([projectId, answer]) => {
    const project = getProject(projectId);
    return project && answer.startsWith(formatMoney(project.totalCost));
  }).length;
  if (state.exploredProjects.length >= 2 && correctAnswers >= 1) {
    const explored = state.exploredProjects.slice(0, 2).map(getProject);
    addNotebook("options", `${explored[0].name} costs ${formatMoney(explored[0].totalCost)} and ${explored[1].name} costs ${formatMoney(explored[1].totalCost)}, so total first-year cost is useful for comparing options.`);
    if (fromAnswer) completeNode(4, "Project options compared.");
  }
}

function selectProjectForBudget(projectId) {
  state.selectedProjectId = projectId;
  if (!state.decision.projectId) state.decision.projectId = projectId;
  state.budgetFill = { cost: "", left: "", maintenance: "" };
}

function fillBudgetNumbers() {
  const project = getSelectedProjectOrPrompt() || PROJECTS[0];
  state.budgetFill.cost = formatMoney(project.totalCost);
  state.budgetFill.left = formatMoney(project.moneyLeft);
  state.budgetFill.maintenance = formatMoney(project.annualMaintenance);
  persist();
  renderNode();
}

function checkBudget() {
  const project = getSelectedProjectOrPrompt() || PROJECTS[0];
  const cost = getValue("#budgetCost");
  const left = getValue("#budgetLeft");
  const maintenance = getValue("#budgetMaintenance");
  state.budgetFill.cost = cost;
  state.budgetFill.left = left;
  state.budgetFill.maintenance = maintenance;
  const feedback = document.querySelector("#budgetFeedback");
  if (parseMoney(cost) !== project.totalCost || parseMoney(left) !== project.moneyLeft || parseMoney(maintenance || formatMoney(project.annualMaintenance)) !== project.annualMaintenance) {
    feedback.innerHTML = renderFeedback("warn", `Check the dollar values. ${project.shortName} costs ${formatMoney(project.totalCost)}, leaves ${formatMoney(project.moneyLeft)}, and has ${formatMoney(project.annualMaintenance)} annual maintenance.`);
    persist();
    return;
  }
  addNotebook("dollar", `${project.name} costs ${formatMoney(project.totalCost)}. This leaves ${formatMoney(project.moneyLeft)} from the ${formatMoney(FUND_AMOUNT)} budget and has ${formatMoney(project.annualMaintenance)} annual maintenance.`);
  feedback.innerHTML = renderFeedback("good", "Nice. Now add the money evidence.");
  completeNode(5, "Budget evidence saved.");
}

function checkFinancialTool() {
  ensureComparisonDefaults();
  captureComparisonCells();
  const left = getProject(state.financialComparison.left);
  const right = getProject(state.financialComparison.right);
  const cells = state.financialComparison.cells;
  const feedback = document.querySelector("#financialFeedback");

  if (!left || !right || left.id === right.id) {
    feedback.innerHTML = renderFeedback("warn", "Choose two different options.");
    persist();
    return;
  }

  const checks = [
    parseMoney(cells[`${left.id}-maintenance`]) === left.annualMaintenance,
    parseMoney(cells[`${right.id}-maintenance`]) === right.annualMaintenance,
    parseMoney(cells[`${left.id}-left`]) === left.moneyLeft,
    parseMoney(cells[`${right.id}-left`]) === right.moneyLeft,
    cells[`${left.id}-advantage`] === left.keyFinancialAdvantage,
    cells[`${right.id}-advantage`] === right.keyFinancialAdvantage,
    cells[`${left.id}-disadvantage`] === left.keyFinancialDisadvantage,
    cells[`${right.id}-disadvantage`] === right.keyFinancialDisadvantage,
    cells[`${left.id}-values`] === left.valuesFit,
    cells[`${right.id}-values`] === right.valuesFit,
    (cells[`${left.id}-reach`] || "").length > 6,
    (cells[`${right.id}-reach`] || "").length > 6
  ];

  if (!checks.every(Boolean)) {
    feedback.innerHTML = renderFeedback("warn", "Some cells need checking. Use actual dollar values and choose the advantage, disadvantage, and values fit that match each project.");
    persist();
    return;
  }

  const sentence = `The financial tool compares ${left.name} (${formatMoney(left.totalCost)}, ${formatMoney(left.moneyLeft)} left) with ${right.name} (${formatMoney(right.totalCost)}, ${formatMoney(right.moneyLeft)} left).`;
  addNotebook("financialTool", sentence);
  feedback.innerHTML = renderFeedback("good", "Financial tool evidence saved. This is stronger than a guess.");
  completeNode(6, "Financial table completed.");
}

function showTeacherModel() {
  ensureComparisonDefaults();
  const left = getProject(state.financialComparison.left);
  const right = getProject(state.financialComparison.right);
  const target = document.querySelector("#teacherModel");
  target.innerHTML = `
    <div class="teacher-note">
      <h3>Teacher model</h3>
      <p>${left.name}: ${formatMoney(left.totalCost)} cost, ${formatMoney(left.moneyLeft)} left, ${formatMoney(left.annualMaintenance)} annual maintenance. ${escapeHtml(left.keyFinancialAdvantage)}</p>
      <p>${right.name}: ${formatMoney(right.totalCost)} cost, ${formatMoney(right.moneyLeft)} left, ${formatMoney(right.annualMaintenance)} annual maintenance. ${escapeHtml(right.keyFinancialAdvantage)}</p>
      <p>Model use: students should still explain what this data means for the decision.</p>
    </div>
  `;
}

function checkDecision() {
  const projectId = getValue("#decisionProject");
  const selected = getProject(projectId);
  const reason = getValue("#decisionReason");
  const dataSupport = getValue("#decisionData");
  const interpretation = getValue("#decisionInterpretation");
  const customSentence = getValue("#decisionCustom");
  const matchesPriority = getValue("#matchesPriority");
  const feedback = document.querySelector("#decisionFeedback");

  state.decision = { projectId, reason, dataSupport, interpretation, customSentence, matchesPriority };
  if (selected && state.selectedProjectId !== selected.id) {
    const previous = state.selectedProjectId;
    state.selectedProjectId = selected.id;
    if (previous && previous !== selected.id) resetProjectDependentWork();
  }

  if (!selected) {
    feedback.innerHTML = renderFeedback("warn", "Name the option you chose.");
    persist();
    return;
  }
  if (!hasMoney(dataSupport)) {
    feedback.innerHTML = renderFeedback("warn", "Add a dollar value. Financial decision-making needs money evidence.");
    persist();
    return;
  }
  if (isVague(reason) || reason.length < 16) {
    feedback.innerHTML = renderFeedback("warn", "Explain how this option addresses the need, issue, or opportunity.");
    persist();
    return;
  }
  if (!interpretation || interpretation.length < 8) {
    feedback.innerHTML = renderFeedback("warn", "Add what the financial data means for the school, such as flexibility, cost pressure, or value.");
    persist();
    return;
  }
  const sentence = customSentence || buildDecisionSentence(selected, reason, dataSupport, interpretation);
  addNotebook("decision", sentence);
  addNotebook("dollar", `${selected.name} costs ${formatMoney(selected.totalCost)}, leaves ${formatMoney(selected.moneyLeft)}, and has ${formatMoney(selected.annualMaintenance)} annual maintenance.`);
  feedback.innerHTML = renderFeedback("good", "Strong evidence move. You named the decision and used dollar evidence.");
  completeNode(7, "Decision sentence saved.");
}

function saveStakeholderPerspective() {
  const who = getValue("#stakeholderWho");
  const stance = getValue("#stakeholderStance") || "may support";
  const why = getValue("#stakeholderWhy");
  const value = getValue("#stakeholderValue");
  const impact = getValue("#stakeholderImpact");
  const feedback = document.querySelector("#stakeholderFeedback");
  state.stakeholderDraft = { who, stance, why, value, impact };

  if (!who) {
    feedback.innerHTML = renderFeedback("warn", "Who is affected?");
    persist();
    return;
  }
  if (why.length < 12 || isVague(why)) {
    feedback.innerHTML = renderFeedback("warn", "Why would this stakeholder think that?");
    persist();
    return;
  }
  if (value.length < 4 || impact.length < 10) {
    feedback.innerHTML = renderFeedback("warn", "Add what this stakeholder values and the specific effect on them.");
    persist();
    return;
  }

  const sentence = `${who} ${stance} this decision because ${why}. They value ${value}, so this decision affects them by ${impact}.`;
  const existingIndex = state.stakeholderPerspectives.findIndex((item) => item.who === who);
  const item = { who, stance, why, value, impact, sentence };
  if (existingIndex >= 0) {
    state.stakeholderPerspectives[existingIndex] = item;
  } else {
    state.stakeholderPerspectives.push(item);
  }
  state.stakeholderDraft = { who: "", stance: "may support", why: "", value: "", impact: "" };
  addNotebook("stakeholder", state.stakeholderPerspectives.map((entry) => entry.sentence).join(" "));
  feedback.innerHTML = renderFeedback("good", "Good start. WHO and WHY are connected.");
  persist();
  renderNode();
}

function checkStakeholderLayer() {
  const feedback = document.querySelector("#conflictFeedback");
  state.conflictStatements = {
    considers: getValue("#conflictConsiders"),
    considersWhy: getValue("#conflictConsidersWhy"),
    notMeet: getValue("#conflictNotMeet"),
    notMeetWhy: getValue("#conflictNotMeetWhy")
  };
  const mapValues = Object.values(state.stakeholderMap);
  const hasSupport = mapValues.includes("strong") || mapValues.includes("partial");
  const hasConcern = mapValues.includes("concerned");

  if (state.stakeholderPerspectives.length < 2) {
    feedback.innerHTML = renderFeedback("warn", "Save at least two stakeholder perspectives first.");
    persist();
    return;
  }
  if (!hasSupport || !hasConcern) {
    feedback.innerHTML = renderFeedback("warn", "Map at least one supporter and one concerned stakeholder.");
    persist();
    return;
  }
  if (!state.conflictStatements.considers || !state.conflictStatements.notMeet || state.conflictStatements.considersWhy.length < 8 || state.conflictStatements.notMeetWhy.length < 8) {
    feedback.innerHTML = renderFeedback("warn", "Finish both conflict map sentences.");
    persist();
    return;
  }

  const conflictSentence = `The decision strongly considers ${state.conflictStatements.considers} because ${state.conflictStatements.considersWhy}. The decision does not fully meet ${state.conflictStatements.notMeet} because ${state.conflictStatements.notMeetWhy}.`;
  addNotebook("stakeholder", `${state.stakeholderPerspectives.map((entry) => entry.sentence).join(" ")} ${conflictSentence}`);
  feedback.innerHTML = renderFeedback("good", "You unlocked the stakeholder layer. This is moving toward Merit.");
  completeNode(8, "Stakeholder layer completed.");
}

function checkConsequences() {
  const project = getSelectedProjectOrPrompt();
  const feedback = document.querySelector("#consequenceFeedback");
  state.chosenPositiveConsequence = getValue("#positiveConsequence");
  state.chosenNegativeConsequence = getValue("#negativeConsequence");

  const allSorted = project.consequences.every((card) => state.consequenceSort[card.id]);
  const allCorrect = project.consequences.every((card) => state.consequenceSort[card.id] === card.category);
  if (!allSorted) {
    feedback.innerHTML = renderFeedback("warn", "Sort every consequence card first.");
    persist();
    return;
  }
  if (!allCorrect) {
    feedback.innerHTML = renderFeedback("warn", "Some cards are in the wrong place. Check organisation vs stakeholder and positive vs negative.");
    persist();
    renderNode();
    return;
  }
  if (!state.chosenPositiveConsequence || !state.chosenNegativeConsequence) {
    feedback.innerHTML = renderFeedback("warn", "Choose one positive and one negative consequence for your notebook.");
    persist();
    return;
  }

  addNotebook("positiveConsequence", state.chosenPositiveConsequence);
  addNotebook("negativeConsequence", state.chosenNegativeConsequence);
  feedback.innerHTML = renderFeedback("good", "Almost Merit-ready. You have positive and negative consequences.");
  completeNode(9, "Consequences saved.");
}

function checkChains() {
  const positive = captureChain("positive");
  const negative = captureChain("negative");
  const feedback = document.querySelector("#chainFeedback");
  const positiveCheck = validateChain(positive);
  const negativeCheck = validateChain(negative);

  state.consequenceChains.positive = positive;
  state.consequenceChains.negative = negative;

  if (!positiveCheck.ok) {
    feedback.innerHTML = renderFeedback("warn", `Positive chain: ${positiveCheck.message}`);
    persist();
    return;
  }
  if (!negativeCheck.ok) {
    feedback.innerHTML = renderFeedback("warn", `Negative chain: ${negativeCheck.message}`);
    persist();
    return;
  }
  const project = getSelectedProjectOrPrompt();
  const sentence = `Because the school chooses ${project.name}, this may lead to ${positive.effect}. This affects ${positive.stakeholder} because ${positive.why}. A negative chain is ${negative.effect}, affecting ${negative.stakeholder} because ${negative.why}.`;
  addNotebook("chain", sentence);
  feedback.innerHTML = renderFeedback("good", "Cause, effect, and stakeholder are connected.");
  completeNode(10, "Consequence chains completed.");
}

function checkTradeoff() {
  const feedback = document.querySelector("#tradeoffFeedback");
  state.tradeoff = {
    stakeholderA: getValue("#tradeStakeholderA"),
    alternative: getValue("#tradeAlternative"),
    priority: getValue("#tradePriority"),
    reason: getValue("#tradeReason"),
    considered: getValue("#tradeConsidered"),
    notMet: getValue("#tradeNotMet"),
    tradeoff: getValue("#tradeTradeoff")
  };

  if (!state.tradeoff.alternative) {
    feedback.innerHTML = renderFeedback("warn", "Excellence thinking usually compares what was chosen with what was not chosen.");
    persist();
    return;
  }
  if (!state.tradeoff.stakeholderA || !state.tradeoff.priority || state.tradeoff.reason.length < 8) {
    feedback.innerHTML = renderFeedback("warn", "Who gains, who loses, or what is sacrificed?");
    persist();
    return;
  }
  if (state.tradeoff.tradeoff.length < 16 || isVague(state.tradeoff.tradeoff)) {
    feedback.innerHTML = renderFeedback("warn", "Who gains? Who loses? Why is the decision still reasonable?");
    persist();
    return;
  }
  const hasComparison = state.tradeoff.tradeoff.toLowerCase().includes("but") || state.tradeoff.tradeoff.toLowerCase().includes("while") || state.tradeoff.tradeoff.toLowerCase().includes("whereas") || state.tradeoff.notMet.length > 3;
  if (!hasComparison) {
    feedback.innerHTML = renderFeedback("warn", "Add a clear trade-off: who or what is less considered?");
    persist();
    return;
  }

  const sentence = `Although ${state.tradeoff.stakeholderA} may prefer ${state.tradeoff.alternative}, the decision prioritises ${state.tradeoff.priority} because ${state.tradeoff.reason}. This shows the school has considered ${state.tradeoff.considered}, but it may not fully meet ${state.tradeoff.notMet}. The trade-off is ${state.tradeoff.tradeoff}.`;
  addNotebook("tradeoff", sentence);
  feedback.innerHTML = renderFeedback("good", "Trade-off spotted.");
  completeNode(11, "Trade-off saved.");
}

function checkResponse() {
  const feedback = document.querySelector("#responseFeedback");
  state.response = {
    consequence: getValue("#responseConsequence"),
    who: getValue("#responseWho"),
    why: getValue("#responseWhy"),
    action: getValue("#responseAction"),
    resource: getValue("#responseResource"),
    when: getValue("#responseWhen"),
    how: getValue("#responseHow")
  };

  const allText = `${state.response.action} ${state.response.how}`.toLowerCase();
  const vague = VAGUE_PHRASES.find((phrase) => allText.includes(phrase));

  if (!state.response.consequence) {
    feedback.innerHTML = renderFeedback("warn", "Choose a negative consequence first.");
    persist();
    return;
  }
  if (!state.response.who) {
    feedback.innerHTML = renderFeedback("warn", "Who is affected?");
    persist();
    return;
  }
  if (state.response.why.length < 10) {
    feedback.innerHTML = renderFeedback("warn", "Why does this consequence matter?");
    persist();
    return;
  }
  if (vague) {
    feedback.innerHTML = renderFeedback("warn", `That sounds too vague. Try this structure:<br>The school could [specific action] by [person/team] using [money/resource/time]. This would reduce [negative consequence] because [reason].`);
    persist();
    return;
  }
  if (state.response.action.length < 10 || state.response.how.length < 12) {
    feedback.innerHTML = renderFeedback("warn", "Make the response specific: who does what, when, using what money or resource?");
    persist();
    return;
  }
  if (!state.response.resource && !hasMoney(state.response.action) && !state.response.when) {
    feedback.innerHTML = renderFeedback("warn", "Include cost, resource, person responsible, or timing.");
    persist();
    return;
  }
  if (!linksActionToConsequence(state.response.how, state.response.consequence)) {
    feedback.innerHTML = renderFeedback("warn", "Explain how the action reduces the consequence.");
    persist();
    return;
  }

  const sentence = `To reduce ${state.response.consequence}, the school could ${state.response.action} for ${state.response.who} using ${state.response.resource || "a named resource"}${state.response.when ? ` by ${state.response.when}` : ""}. This would help because ${state.response.how}.`;
  addNotebook("response", sentence.replace(/\s+/g, " "));
  feedback.innerHTML = renderFeedback("good", "This is getting stronger. Now make sure it appears in the exit ticket.");
  completeNode(12, "Response strategy saved.");
}

function checkExitTicket() {
  const feedback = document.querySelector("#exitFeedback");
  state.exitTicket = {
    decision: getValue("#exitDecision"),
    dollar: getValue("#exitDollar"),
    stakeholder: getValue("#exitStakeholder"),
    negative: getValue("#exitNegative"),
    response: getValue("#exitResponse")
  };
  state.finalAnswer = getValue("#finalAnswer") || buildFinalAnswerText();

  if (!state.exitTicket.decision || !state.exitTicket.stakeholder || !state.exitTicket.negative || !state.exitTicket.response) {
    feedback.innerHTML = renderFeedback("warn", "Complete all five exit ticket prompts.");
    persist();
    return;
  }
  if (!hasMoney(state.exitTicket.dollar)) {
    feedback.innerHTML = renderFeedback("warn", "Add a dollar value. Financial decision-making needs money evidence.");
    persist();
    return;
  }
  if (isVague(state.exitTicket.response)) {
    feedback.innerHTML = renderFeedback("warn", "That response needs a real action. Say who will do what, when, with what resource.");
    persist();
    return;
  }

  addNotebook("exitTicket", state.finalAnswer || buildExitTicketText());
  feedback.innerHTML = renderFeedback("good", "Exit ticket ready. Strong evidence move.");
  completeNode(13, "Exit ticket completed.");
}

function completeNode(nodeId, message) {
  const wasComplete = Boolean(state.completed[nodeId]);
  state.completed[nodeId] = true;
  if (!wasComplete) state.xp += 10;

  const nextId = nodeId + 1;
  if (nextId <= NODE_LIST.length) {
    if (nextId === 11 && !hasExcellencePrerequisites()) {
      showToast("Collect WHO, WHY, $, positive and negative consequence before Excellence Builder.");
    } else if (!state.unlocked.includes(nextId)) {
      state.unlocked.push(nextId);
      showToast(message || "Next activity unlocked.");
    } else {
      showToast(message || "Saved.");
    }
  } else {
    showToast(message || "Challenge complete.");
  }

  if (nodeId === 10 && hasExcellencePrerequisites() && !state.unlocked.includes(11)) {
    state.unlocked.push(11);
  }

  persist();
  renderApp();
}

function goNext() {
  const next = state.currentNode + 1;
  if (next <= NODE_LIST.length && isNodeAvailable(next)) {
    state.currentNode = next;
    saveAndRender();
    setTimeout(() => elements.nodeContent.focus(), 0);
  } else if (next === 11 && !hasExcellencePrerequisites()) {
    showToast("The Excellence Builder needs WHO, WHY, $, positive and negative consequence first.");
  } else {
    showToast("Complete this activity to unlock the next one.");
  }
}

function goPrevious() {
  const previous = state.currentNode - 1;
  if (previous >= 1 && isNodeAvailable(previous)) {
    state.currentNode = previous;
    saveAndRender();
    setTimeout(() => elements.nodeContent.focus(), 0);
  }
}

function isNodeAvailable(nodeId) {
  if (!state.unlocked.includes(nodeId)) return false;
  if (nodeId === 11 && !hasExcellencePrerequisites()) return false;
  return true;
}

function hasExcellencePrerequisites() {
  const evidence = getChainEvidence();
  return evidence.who && evidence.why && evidence.dollar && evidence.positiveConsequence && evidence.negativeConsequence;
}

function getChainEvidence() {
  const stakeholderHasWhy = state.stakeholderPerspectives.some((item) => item.who && item.why && item.why.length > 8);
  return {
    who: state.stakeholderPerspectives.length > 0 || Boolean(state.response.who),
    why: stakeholderHasWhy || Boolean(state.response.why),
    dollar: hasMoney(state.notebook.dollar) || hasMoney(state.notebook.financialTool) || hasMoney(state.notebook.decision),
    positiveConsequence: Boolean(state.chosenPositiveConsequence || state.consequenceChains.positive.effect),
    negativeConsequence: Boolean(state.chosenNegativeConsequence || state.consequenceChains.negative.effect),
    action: Boolean(state.notebook.response)
  };
}

function renderChainMeter() {
  const evidence = getChainEvidence();
  const chips = [
    ["who", "WHO", "W"],
    ["why", "WHY", "?"],
    ["dollar", "$", "$"],
    ["consequence", "CONSEQUENCE", "!"],
    ["action", "ACTION", "→"]
  ];
  elements.chainMeter.innerHTML = chips.map(([key, label, icon]) => {
    const done = key === "consequence" ? evidence.positiveConsequence && evidence.negativeConsequence : evidence[key];
    return `
      <span class="chain-chip ${done ? "is-done" : ""}" title="${done ? "Complete" : "Still building"}">
        <span class="chain-dot" aria-hidden="true">${done ? "✓" : icon}</span>
        ${label}
      </span>
    `;
  }).join("");
}

function renderPrerequisiteList() {
  const evidence = getChainEvidence();
  const items = [
    ["WHO", evidence.who],
    ["WHY", evidence.why],
    ["DOLLAR VALUE", evidence.dollar],
    ["POSITIVE CONSEQUENCE", evidence.positiveConsequence],
    ["NEGATIVE CONSEQUENCE", evidence.negativeConsequence]
  ];
  return `<ul class="readiness-list">${items.map(([label, done]) => `<li class="${done ? "is-ready" : ""}"><span class="check-icon">${done ? "✓" : "•"}</span><span>${label}</span></li>`).join("")}</ul>`;
}

function addNotebook(key, text) {
  state.notebook[key] = text;
}

function renderNotebook() {
  const groups = NOTE_GROUPS.map((group) => ({
    ...group,
    notes: group.keys.map((key) => [key, state.notebook[key]]).filter(([, value]) => value)
  })).filter((group) => group.notes.length);

  elements.notebookList.innerHTML = groups.length ? groups.map((group) => `
    <section class="notebook-group">
      <h3>${escapeHtml(group.title)}</h3>
      ${group.notes.map(([key, value]) => `
        <article class="note-fragment">
          <strong>${escapeHtml(NOTE_LABELS[key])}</strong>
          <span>${escapeHtml(value)}</span>
        </article>
      `).join("")}
    </section>
  `).join("") : `<p class="empty-state">Notebook evidence will appear here as you complete activities.</p>`;
}

function clearNotebook() {
  if (!confirm("Clear notebook notes from this browser? Lesson progress will stay unlocked.")) return;
  state.notebook = { ...DEFAULT_NOTEBOOK };
  persist();
  renderApp();
  showToast("Notebook cleared.");
}

function buildNotebookText() {
  const lines = ["Budget Battle notebook", ""];
  NOTE_GROUPS.forEach((group) => {
    const notes = group.keys.filter((key) => state.notebook[key]);
    if (!notes.length) return;
    lines.push(group.title);
    lines.push("-".repeat(group.title.length));
    notes.forEach((key) => {
      lines.push(`${NOTE_LABELS[key]}: ${state.notebook[key]}`);
    });
    lines.push("");
  });
  lines.push("Final answer draft");
  lines.push("------------------");
  lines.push(buildFinalAnswerText());
  if (lines.length === 2) lines.push("No notebook evidence yet.");
  return lines.join("\n");
}

function renderReadinessMini() {
  const readiness = getReadinessChecks();
  elements.readinessMini.innerHTML = `
    <h3>Evidence readiness</h3>
    <ul class="readiness-list">
      <li class="${readiness.achieved.every((item) => item.ready) ? "is-ready" : ""}">
        <span class="check-icon">${readiness.achieved.every((item) => item.ready) ? "✓" : "•"}</span>
        <span>Achieved-ready checks</span>
      </li>
      <li class="${readiness.merit.every((item) => item.ready) ? "is-ready" : ""}">
        <span class="check-icon">${readiness.merit.every((item) => item.ready) ? "✓" : "•"}</span>
        <span>Merit-ready checks</span>
      </li>
      <li class="${readiness.excellence.every((item) => item.ready) ? "is-ready" : ""}">
        <span class="check-icon">${readiness.excellence.every((item) => item.ready) ? "✓" : "•"}</span>
        <span>Excellence-ready checks</span>
      </li>
    </ul>
  `;
}

function renderReadinessFull() {
  const readiness = getReadinessChecks();
  return `
    <div class="readiness-grid">
      ${renderReadinessCard("Achieved-ready", readiness.achieved)}
      ${renderReadinessCard("Merit-ready", readiness.merit)}
      ${renderReadinessCard("Excellence-ready", readiness.excellence)}
    </div>
  `;
}

function renderReadinessCard(title, checks) {
  return `
    <article class="readiness-card">
      <h3>${title}</h3>
      <ul class="readiness-list">
        ${checks.map((item) => `
          <li class="${item.ready ? "is-ready" : ""}">
            <span class="check-icon">${item.ready ? "✓" : "•"}</span>
            <span>${escapeHtml(item.label)}</span>
          </li>
        `).join("")}
      </ul>
    </article>
  `;
}

function getReadinessChecks() {
  const consequenceCategories = Object.values(state.consequenceSort);
  return {
    achieved: [
      { label: "I described at least two options.", ready: state.exploredProjects.length >= 2 || Boolean(state.notebook.options) },
      { label: "I made a clear decision.", ready: Boolean(state.notebook.decision) },
      { label: "I linked the decision to the need / issue / opportunity.", ready: Boolean(state.notebook.need && state.notebook.decision) },
      { label: "I used dollar values from a financial tool.", ready: hasMoney(state.notebook.financialTool) || hasMoney(state.notebook.dollar) },
      { label: "I mentioned pūtake / values.", ready: Boolean(state.notebook.putake) }
    ],
    merit: [
      { label: "I explained stakeholder perspectives.", ready: state.stakeholderPerspectives.length >= 2 },
      { label: "I explained possible consequences.", ready: Boolean(state.notebook.positiveConsequence && state.notebook.negativeConsequence) },
      { label: "I included organisation and stakeholder impacts.", ready: consequenceCategories.some((item) => item.includes("organisation")) && consequenceCategories.some((item) => item.includes("stakeholder")) },
      { label: "I included at least one negative consequence.", ready: Boolean(state.notebook.negativeConsequence) }
    ],
    excellence: [
      { label: "I analysed trade-offs between stakeholders.", ready: Boolean(state.notebook.tradeoff) },
      { label: "I explained whose perspective is prioritised and why.", ready: Boolean(state.tradeoff.priority && state.tradeoff.reason) },
      { label: "I explained whose perspective is less considered.", ready: Boolean(state.tradeoff.notMet || state.conflictStatements.notMeet) },
      { label: "I proposed a specific response to a possible consequence.", ready: Boolean(state.notebook.response) },
      { label: "I explained how the response reduces the consequence.", ready: Boolean(state.response.how && state.notebook.response) }
    ]
  };
}

function openPrintView(type) {
  elements.printBody.textContent = type === "exit" ? buildExitTicketText() : buildNotebookText();
  elements.printPanel.classList.remove("is-hidden");
}

function closePrintView() {
  elements.printPanel.classList.add("is-hidden");
}

function copyExitTicket() {
  captureExitTicket();
  copyText(buildExitTicketText(), "Exit ticket copied.");
}

function captureExitTicket() {
  const defaults = buildExitDraft(getSelectedProjectOrPrompt());
  state.exitTicket = {
    decision: getValue("#exitDecision") || defaults.decision,
    dollar: getValue("#exitDollar") || defaults.dollar,
    stakeholder: getValue("#exitStakeholder") || defaults.stakeholder,
    negative: getValue("#exitNegative") || defaults.negative,
    response: getValue("#exitResponse") || defaults.response
  };
  state.finalAnswer = getValue("#finalAnswer") || state.finalAnswer || buildFinalAnswerText();
  persist();
}

function buildExitTicketText() {
  const ticket = state.exitTicket;
  return [
    "Budget Battle exit ticket",
    "",
    `1. My decision is: ${ticket.decision || ""}`,
    `2. One dollar value that supports my decision is: ${ticket.dollar || ""}`,
    `3. One stakeholder perspective I considered is: ${ticket.stakeholder || ""}`,
    `4. One possible negative consequence is: ${ticket.negative || ""}`,
    `5. One specific response strategy is: ${ticket.response || ""}`
  ].join("\n");
}

function buildFinalAnswerText() {
  if (state.finalAnswer && !document.querySelector("#finalAnswer")) return state.finalAnswer;
  const project = getSelectedProjectOrPrompt();
  const parts = [];

  if (state.notebook.decision) {
    parts.push(state.notebook.decision);
  } else if (project) {
    parts.push(`The school should choose ${project.name}.`);
  }

  if (state.notebook.putake) parts.push(state.notebook.putake);
  if (state.notebook.financialTool) parts.push(state.notebook.financialTool);
  if (state.notebook.stakeholder) parts.push(state.notebook.stakeholder);

  const consequenceParts = [state.notebook.positiveConsequence, state.notebook.negativeConsequence, state.notebook.chain].filter(Boolean);
  if (consequenceParts.length) parts.push(consequenceParts.join(" "));

  if (state.notebook.tradeoff) parts.push(state.notebook.tradeoff);
  if (state.notebook.response) parts.push(state.notebook.response);

  if (!parts.length) {
    return "Build your evidence through the lesson, then your final answer will appear here.";
  }
  return parts.join("\n\n");
}

function buildExitDraft(project) {
  const selected = project || getProject(state.selectedProjectId);
  const firstStakeholder = state.stakeholderPerspectives[0];
  return {
    decision: selected ? `The school should choose ${selected.name}.` : "",
    dollar: selected ? `${selected.name} costs ${formatMoney(selected.totalCost)} and leaves ${formatMoney(selected.moneyLeft)} from the ${formatMoney(FUND_AMOUNT)} fund.` : "",
    stakeholder: firstStakeholder ? firstStakeholder.sentence : "",
    negative: state.chosenNegativeConsequence || "",
    response: state.notebook.response || ""
  };
}

function ensureComparisonDefaults() {
  if (!state.financialComparison.left) {
    state.financialComparison.left = state.selectedProjectId || PROJECTS[0].id;
  }
  if (!state.financialComparison.right || state.financialComparison.right === state.financialComparison.left) {
    state.financialComparison.right = PROJECTS.find((project) => project.id !== state.financialComparison.left).id;
  }
}

function captureComparisonCells() {
  document.querySelectorAll("[data-cell-key]").forEach((input) => {
    state.financialComparison.cells[input.dataset.cellKey] = input.value;
  });
}

function comparisonRow(rowId, label, leftValue, rightValue) {
  return `
    <tr data-row="${rowId}">
      <td>${escapeHtml(label)}</td>
      <td>${escapeHtml(leftValue)}</td>
      <td>${escapeHtml(rightValue)}</td>
    </tr>
  `;
}

function comparisonInputRow(rowId, label, left, right, placeholder) {
  return `
    <tr data-row="${rowId}">
      <td>${escapeHtml(label)}</td>
      <td><input data-cell-key="${left.id}-${rowId}" value="${escapeAttr(state.financialComparison.cells[`${left.id}-${rowId}`] || "")}" placeholder="${placeholder === "maintenance" ? formatMoney(left.annualMaintenance) : formatMoney(left.moneyLeft)}"></td>
      <td><input data-cell-key="${right.id}-${rowId}" value="${escapeAttr(state.financialComparison.cells[`${right.id}-${rowId}`] || "")}" placeholder="${placeholder === "maintenance" ? formatMoney(right.annualMaintenance) : formatMoney(right.moneyLeft)}"></td>
    </tr>
  `;
}

function comparisonInputTextRow(rowId, label, left, right) {
  return `
    <tr data-row="${rowId}">
      <td>${escapeHtml(label)}</td>
      <td><input data-cell-key="${left.id}-${rowId}" value="${escapeAttr(state.financialComparison.cells[`${left.id}-${rowId}`] || "")}" placeholder="${escapeAttr(left.likelyReach)}"></td>
      <td><input data-cell-key="${right.id}-${rowId}" value="${escapeAttr(state.financialComparison.cells[`${right.id}-${rowId}`] || "")}" placeholder="${escapeAttr(right.likelyReach)}"></td>
    </tr>
  `;
}

function comparisonSelectRow(rowId, label, left, right, property) {
  return `
    <tr data-row="${rowId}">
      <td>${escapeHtml(label)}</td>
      <td>${comparisonSelect(left, rowId, property)}</td>
      <td>${comparisonSelect(right, rowId, property)}</td>
    </tr>
  `;
}

function comparisonSelect(project, rowId, property) {
  const key = `${project.id}-${rowId}`;
  const pool = PROJECTS.map((item) => item[property]);
  return `
    <select data-cell-key="${key}">
      <option value="">Choose</option>
      ${pool.map((value) => `<option value="${escapeAttr(value)}" ${state.financialComparison.cells[key] === value ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}
    </select>
  `;
}

function projectOptions(selectedId) {
  return PROJECTS.map((project) => `<option value="${project.id}" ${selectedId === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("");
}

function resetProjectDependentWork() {
  [8, 9, 10, 11, 12, 13].forEach((id) => {
    delete state.completed[id];
    state.unlocked = state.unlocked.filter((nodeId) => nodeId < 8);
  });
  if (!state.unlocked.includes(8) && state.completed[7]) state.unlocked.push(8);
  state.viewedStakeholders = [];
  state.stakeholderPerspectives = [];
  state.stakeholderDraft = { who: "", stance: "may support", why: "", value: "", impact: "" };
  state.stakeholderMap = {};
  state.conflictStatements = { considers: "", considersWhy: "", notMeet: "", notMeetWhy: "" };
  state.consequenceSort = {};
  state.chosenPositiveConsequence = "";
  state.chosenNegativeConsequence = "";
  state.consequenceChains = { positive: {}, negative: {} };
  state.tradeoff = { stakeholderA: "", alternative: "", priority: "", reason: "", considered: "", notMet: "", tradeoff: "" };
  state.response = { consequence: "", who: "", why: "", action: "", resource: "", when: "", how: "" };
  state.finalAnswer = "";
  state.exitTicket = { decision: "", dollar: "", stakeholder: "", negative: "", response: "" };
  ["stakeholder", "positiveConsequence", "negativeConsequence", "chain", "tradeoff", "response", "exitTicket"].forEach((key) => {
    state.notebook[key] = "";
  });
}

function renderNodeActions(nodeId) {
  const previous = nodeId > 1 && isNodeAvailable(nodeId - 1);
  const complete = Boolean(state.completed[nodeId]);
  const next = nodeId < NODE_LIST.length;
  return `
    <div class="node-actions">
      ${previous ? `<button type="button" class="ghost-btn" data-action="go-previous">Back</button>` : ""}
      ${complete && next ? `<button type="button" class="primary-btn" data-action="go-next">Next activity</button>` : ""}
      ${complete ? `<button type="button" class="secondary-btn" data-action="add-current-note" data-note-key="${escapeAttr(noteKeyForNode(nodeId))}">Add to my notebook</button>` : ""}
    </div>
  `;
}

function noteKeyForNode(nodeId) {
  return {
    1: "priority",
    2: "need",
    3: "putake",
    4: "options",
    5: "dollar",
    6: "financialTool",
    7: "decision",
    8: "stakeholder",
    9: "positiveConsequence",
    10: "chain",
    11: "tradeoff",
    12: "response",
    13: "exitTicket"
  }[nodeId] || "priority";
}

function getSelectedProjectOrPrompt() {
  return getProject(state.selectedProjectId || state.decision.projectId);
}

function renderSelectProjectPrompt() {
  return `
    <section>
      <div class="meter-lock">
        <h3>Choose a project first</h3>
        <p>Go back to the Budget Simulator or Decision Sentence Builder and choose a project.</p>
      </div>
      ${renderNodeActions(state.currentNode)}
    </section>
  `;
}

function getProject(projectId) {
  return PROJECTS.find((project) => project.id === projectId);
}

function captureChain(kind) {
  return {
    effect: getValue(`#${kind}Effect`),
    stakeholder: getValue(`#${kind}Stakeholder`),
    why: getValue(`#${kind}Why`),
    reason: getValue(`#${kind}Reason`)
  };
}

function validateChain(chain) {
  if (!chain.effect || chain.effect.length < 8) {
    return { ok: false, message: "What actually happens as a result of the decision?" };
  }
  if (!chain.stakeholder) {
    return { ok: false, message: "Add a stakeholder." };
  }
  if (!chain.why || chain.why.length < 8) {
    return { ok: false, message: "Explain why it matters to that stakeholder." };
  }
  if (/^(good|bad|nice|better)$/i.test(chain.reason.trim()) || chain.reason.length < 8) {
    return { ok: false, message: "Make the positive or negative result more specific." };
  }
  return { ok: true, message: "" };
}

function linksActionToConsequence(how, consequence) {
  if (!how || how.length < 12) return false;
  const consequenceWords = consequence.toLowerCase().split(/\W+/).filter((word) => word.length > 5);
  return consequenceWords.some((word) => how.toLowerCase().includes(word)) || /reduce|less|fair|repair|replace|access|booking|sign-out|fund|review|adjust|because/i.test(how);
}

function renderStudentTask(title, doing, evidence) {
  return `
    <div class="student-task-card">
      <span class="card-kicker sky">${escapeHtml(title)}</span>
      <h3>${escapeHtml(doing)}</h3>
      <p>${escapeHtml(evidence)}</p>
    </div>
  `;
}

function renderChipBank(title, chips) {
  if (state.learningMode === "independent") {
    return `
      <div class="builder-section">
        <span class="builder-section-title">${escapeHtml(title)}</span>
        <p class="field-hint">Independent mode: use the examples only if you get stuck.</p>
        <details>
          <summary>Show evidence chips</summary>
          <div class="chip-bank">${chips.join("")}</div>
        </details>
      </div>
    `;
  }
  return `
    <div class="builder-section">
      <span class="builder-section-title">${escapeHtml(title)}</span>
      <div class="chip-bank">${chips.join("")}</div>
    </div>
  `;
}

function chipButton(label, target, value, strength = "strong", feedback = "Evidence chip added.") {
  return `
    <button type="button" class="evidence-chip" data-action="use-chip" data-target="${escapeAttr(target)}" data-value="${escapeAttr(value)}" data-strength="${escapeAttr(strength)}" data-feedback="${escapeAttr(feedback)}">
      ${escapeHtml(label)}
    </button>
  `;
}

function renderModelPair(weak, strong, why) {
  return `
    <div class="example-pair">
      <article class="model-answer-card weak">
        <span class="card-kicker coral">weak</span>
        <p>${escapeHtml(weak)}</p>
      </article>
      <article class="model-answer-card strong">
        <span class="card-kicker mint">strong</span>
        <p>${escapeHtml(strong)}</p>
        <p><strong>Why stronger:</strong> ${escapeHtml(why)}</p>
      </article>
    </div>
  `;
}

function renderCheckpointStrip(labels, checks) {
  return `
    <div class="checkpoint-strip" aria-label="Micro-checkpoints">
      ${labels.map((label, index) => `
        <span class="checkpoint-pill ${checks[index] ? "is-ready" : ""}">
          <span class="check-icon">${checks[index] ? "✓" : "•"}</span>
          ${escapeHtml(label)}
        </span>
      `).join("")}
    </div>
  `;
}

function getPutakeChips() {
  const value = state.putakeValue;
  if (value === "Akoranga") return ["it supports learning by improving access to study tools, spaces, or resources", "it helps students practise good decision-making using evidence"];
  if (value === "Whanaungatanga") return ["it strengthens belonging, relationships, and connection across student groups", "it helps students feel included in school life"];
  if (value === "Respect") return ["it encourages students to look after shared spaces and resources", "it considers fair use of a limited school fund"];
  if (value === "Excellence") return ["it supports students to do their best through better access and clearer priorities", "it uses financial evidence to choose a strong option"];
  return ["it connects the decision to student learning, wellbeing, belonging, or responsible use of money"];
}

function getDecisionReasonChips(project) {
  const base = [
    "students need better access to resources that support learning and wellbeing",
    "the school needs to choose one project because the $25,000 fund cannot pay for everything"
  ];
  const byProject = {
    outdoor: ["it improves wet-weather lunch space and gives many students a more comfortable place to connect"],
    study: ["it improves access to quiet study space, charging, and device support for learning"],
    equipment: ["it supports clubs, lunchtime activity, wellbeing, and belonging through shared resources"]
  };
  return [...(byProject[project.id] || []), ...base];
}

function getFinancialEvidenceChips(project) {
  return [
    `${project.name} costs ${formatMoney(project.totalCost)}`,
    `it leaves ${formatMoney(project.moneyLeft)} from the ${formatMoney(FUND_AMOUNT)} fund`,
    `it has ${formatMoney(project.annualMaintenance)} annual maintenance`,
    `${project.keyFinancialAdvantage}`
  ];
}

function getInterpretationChips(project) {
  if (project.id === "study") {
    return ["it fits within the budget but leaves limited flexibility for other needs", "the high cost is justified if learning access is the priority"];
  }
  if (project.id === "equipment") {
    return ["it gives the school the most financial flexibility, but access and management need clear rules", "the lower first-year cost leaves money for future projects or replacement"];
  }
  return ["it gives the school some flexibility for smaller improvements or maintenance", "it supports wellbeing while leaving money for related learning needs"];
}

function getStakeholderBuilderChips(project) {
  const chips = [];
  STAKEHOLDER_NAMES.forEach((name) => {
    const reaction = project.stakeholders[name];
    if (!reaction) return;
    chips.push({ label: `${name}: why`, target: "#stakeholderWhy", value: reaction.perspective.replace(/^They may |^Students who need quiet study or device access may |^Many students may /, "").replace(/\.$/, ""), strength: reaction.level === "concerned" ? "caution" : "strong", feedback: `${name} reason added.` });
    chips.push({ label: `${name}: value`, target: "#stakeholderValue", value: reaction.value, strength: "strong", feedback: `${name} value added.` });
    chips.push({ label: `${name}: impact`, target: "#stakeholderImpact", value: reaction.concern, strength: reaction.level === "concerned" ? "caution" : "strong", feedback: `${name} impact added.` });
  });
  return chips;
}

function getStakeholderValueChips(project) {
  return [...new Set(STAKEHOLDER_NAMES.map((name) => project.stakeholders[name]?.value).filter(Boolean))];
}

function getTradeoffReasonChips(project) {
  return [
    `${project.name} costs ${formatMoney(project.totalCost)} and leaves ${formatMoney(project.moneyLeft)}`,
    project.keyFinancialAdvantage,
    project.mainBenefit,
    project.valuesFit
  ];
}

function getTradeoffChips(project) {
  const alternatives = PROJECTS.filter((item) => item.id !== project.id).map((item) => item.shortName).join(" or ");
  return [
    `${project.shortName} is funded while ${alternatives} are not funded now`,
    `some stakeholders gain from ${project.shortName}, while others may feel their preferred option is delayed`,
    `the decision uses the fund for ${project.mainBenefit.toLowerCase()}, but it sacrifices some flexibility for other needs`
  ];
}

function getResponseResourceChips(project) {
  return [
    { label: `${formatMoney(project.moneyLeft)} remaining budget`, target: "#responseResource", value: `${formatMoney(project.moneyLeft)} remaining budget`, strength: "money", feedback: "Budget resource added." },
    { label: `${formatMoney(project.annualMaintenance)} annual maintenance`, target: "#responseResource", value: `${formatMoney(project.annualMaintenance)} annual maintenance`, strength: "money", feedback: "Maintenance resource added." },
    { label: "within four weeks", target: "#responseWhen", value: "within four weeks", strength: "strong", feedback: "Timing added." },
    { label: "student leaders / staff team", target: "#responseResource", value: "student leaders and a staff team", strength: "strong", feedback: "People resource added." }
  ];
}

function setFieldFromChip(selector, value, mode) {
  const field = document.querySelector(selector);
  if (!field) return;
  if (mode === "append" && field.value.trim()) {
    field.value = `${field.value.trim()} ${value}`.trim();
  } else {
    field.value = value;
  }
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
}

function updateLivePreviews() {
  const needPreview = document.querySelector("#needPreview");
  if (needPreview) {
    const type = state.needType || "opportunity";
    const article = type === "Opportunity" || type === "Issue" || type === "opportunity" || type === "issue" ? "an" : "a";
    const reason = getValue("#needReason") || "[choose a reason chip]";
    needPreview.textContent = `The school is responding to ${article} ${type.toLowerCase()} because ${reason}.`;
  }

  const putakePreview = document.querySelector("#putakePreview");
  if (putakePreview) {
    putakePreview.textContent = `This decision connects to ${state.putakeValue || "[choose a value]"} because ${getValue("#putakeReason") || "[choose a because-link]"}.`;
  }

  const budgetPreview = document.querySelector("#budgetPreview");
  if (budgetPreview) {
    const project = getSelectedProjectOrPrompt() || PROJECTS[0];
    budgetPreview.textContent = `${project.name} costs ${getValue("#budgetCost") || formatMoney(project.totalCost)}. This leaves ${getValue("#budgetLeft") || formatMoney(project.moneyLeft)} from the ${formatMoney(FUND_AMOUNT)} budget and has ${getValue("#budgetMaintenance") || formatMoney(project.annualMaintenance)} annual maintenance.`;
  }

  const decisionPreview = document.querySelector("#decisionPreview");
  if (decisionPreview) {
    const project = getProject(getValue("#decisionProject")) || getSelectedProjectOrPrompt() || PROJECTS[0];
    const custom = getValue("#decisionCustom");
    decisionPreview.textContent = custom || buildDecisionSentence(project, getValue("#decisionReason") || "[choose a need reason]", getValue("#decisionData") || "[choose dollar evidence]", getValue("#decisionInterpretation") || "[choose what the money means]");
  }

  const stakeholderPreview = document.querySelector("#stakeholderPreview");
  if (stakeholderPreview) {
    const who = getValue("#stakeholderWho") || "[stakeholder]";
    const stance = getValue("#stakeholderStance") || "may support";
    stakeholderPreview.textContent = `${who} ${stance} this decision because ${getValue("#stakeholderWhy") || "[why they care]"}. They value ${getValue("#stakeholderValue") || "[value]"}, so this decision affects them by ${getValue("#stakeholderImpact") || "[specific impact]"}.`;
  }

  ["positive", "negative"].forEach((kind) => {
    const preview = document.querySelector(`#${kind}ChainPreview`);
    if (!preview) return;
    const project = getSelectedProjectOrPrompt() || PROJECTS[0];
    preview.textContent = `Because the school chooses ${project.name}, ${getValue(`#${kind}Effect`) || "[consequence]"}. This affects ${getValue(`#${kind}Stakeholder`) || "[stakeholder]"} because ${getValue(`#${kind}Why`) || "[why it matters]"}.`;
  });

  const tradeoffPreview = document.querySelector("#tradeoffPreview");
  if (tradeoffPreview) {
    tradeoffPreview.textContent = `Although ${getValue("#tradeStakeholderA") || "[stakeholder A]"} may prefer ${getValue("#tradeAlternative") || "[alternative option]"}, the school prioritises ${getValue("#tradePriority") || "[chosen priority]"} because ${getValue("#tradeReason") || "[reason]"}. This shows the decision considers ${getValue("#tradeConsidered") || "[stakeholder/value]"}, but it may not fully meet ${getValue("#tradeNotMet") || "[other stakeholder/value]"}.`;
  }

  const responsePreview = document.querySelector("#responsePreview");
  if (responsePreview) {
    responsePreview.textContent = `To reduce ${getValue("#responseConsequence") || "[negative consequence]"}, the school could ${getValue("#responseAction") || "[specific action]"} using ${getValue("#responseResource") || "[resource/cost]"} by ${getValue("#responseWhen") || "[time/person]"}. This would help because ${getValue("#responseHow") || "[how it reduces the consequence]"}.`;
  }
}

function buildDecisionSentence(project, reason, dataSupport, interpretation) {
  return `The school should choose ${project.name} because it addresses this learning and student-life priority: ${reason}. The financial data supports this decision because ${dataSupport}, which means ${interpretation}.`;
}

function getValue(selector) {
  const element = document.querySelector(selector);
  return element ? element.value.trim() : "";
}

function formatMoney(amount) {
  return `$${Number(amount).toLocaleString("en-NZ")}`;
}

function parseMoney(value) {
  const number = String(value).replace(/[^0-9.-]/g, "");
  return Number(number);
}

function hasMoney(text) {
  return /\$\s?\d|\b\d{1,3}(,\d{3})+\b|\b\d{4,}\b/.test(String(text));
}

function isVague(text) {
  const lower = String(text).toLowerCase();
  return VAGUE_PHRASES.some((phrase) => lower.includes(phrase)) || /because it is good|it is better|students will like it/i.test(lower);
}

function renderFeedback(kind, message) {
  return `<div class="feedback ${kind}">${message}</div>`;
}

function renderWhyMatters(text) {
  return `<div class="why-matters"><strong>Why this matters:</strong> ${escapeHtml(text)}</div>`;
}

function wordChip(text) {
  return `<span class="word-chip" aria-hidden="true">${escapeHtml(text)}</span>`;
}

function priorityMicrocopy(priority) {
  const copy = {
    "helps the most students": "Wide reach. Now prove it with consequences.",
    "costs the least": "Budget-friendly. Now check whether it solves enough.",
    "improves learning": "Learning first. Now find the strongest dollar data.",
    "improves wellbeing": "Good wellbeing lens. Now link it to stakeholders.",
    "supports belonging": "Whanaungatanga radar on. Now watch for trade-offs.",
    "easiest to maintain": "Long-term thinking. Now check the annual costs."
  };
  return copy[priority] || "Choose and test it with evidence.";
}

function shortCategory(label) {
  return label
    .replace(" consequence for the ", " ")
    .replace("organisation", "org")
    .replace("stakeholders", "stakeholders");
}

function titleCase(text) {
  return text.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2800);
}

function copyText(text, successMessage) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMessage))
      .catch(() => fallbackCopy(text, successMessage));
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast(successMessage);
  } catch (error) {
    showToast("Copy did not work in this browser. Use the print-friendly view.");
  }
  textarea.remove();
}

function projectIllustration(projectId) {
  const common = `fill="none" stroke="#121212" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
  if (projectId === "outdoor") {
    return `
      <svg class="project-illustration" viewBox="0 0 240 140" role="img" aria-label="Line art covered outdoor seating">
        <rect x="22" y="92" width="196" height="22" rx="5" fill="#9ee7c8" stroke="#121212" stroke-width="5"/>
        <path d="M38 92 V52 M202 92 V52" ${common}/>
        <path d="M20 55 C70 20, 166 20, 220 55 Z" fill="#ffd95a" stroke="#121212" stroke-width="5"/>
        <path d="M66 112 L52 132 M174 112 L188 132" ${common}/>
        <circle cx="74" cy="76" r="9" fill="#90d7ff" stroke="#121212" stroke-width="4"/>
        <circle cx="166" cy="76" r="9" fill="#ff7b6e" stroke="#121212" stroke-width="4"/>
        <path d="M100 75 H140" ${common}/>
      </svg>
    `;
  }
  if (projectId === "study") {
    return `
      <svg class="project-illustration" viewBox="0 0 240 140" role="img" aria-label="Line art study and charging hub">
        <rect x="44" y="40" width="152" height="78" rx="8" fill="#c9c7ff" stroke="#121212" stroke-width="5"/>
        <path d="M74 118 L62 134 M166 118 L178 134" ${common}/>
        <rect x="72" y="58" width="46" height="34" rx="4" fill="#fffdf7" stroke="#121212" stroke-width="4"/>
        <rect x="132" y="58" width="36" height="48" rx="4" fill="#90d7ff" stroke="#121212" stroke-width="4"/>
        <path d="M91 92 C91 105, 132 105, 150 106" ${common}/>
        <path d="M149 70 L158 70 M153 64 V76" ${common}/>
        <path d="M52 28 L38 14 M188 28 L204 14" ${common}/>
      </svg>
    `;
  }
  return `
    <svg class="project-illustration" viewBox="0 0 240 140" role="img" aria-label="Line art sports arts and culture equipment">
      <circle cx="58" cy="86" r="26" fill="#ff7b6e" stroke="#121212" stroke-width="5"/>
      <path d="M36 72 C52 82, 70 82, 84 72 M36 100 C52 90, 70 90, 84 100" ${common}/>
      <rect x="110" y="50" width="52" height="66" rx="6" fill="#ffd95a" stroke="#121212" stroke-width="5"/>
      <path d="M122 66 H150 M122 82 H150 M122 98 H142" ${common}/>
      <path d="M181 108 C198 92, 202 70, 190 48" ${common}/>
      <path d="M190 48 C210 55, 216 75, 204 92" ${common}/>
      <path d="M176 44 L190 48 L184 62" fill="#9ee7c8" stroke="#121212" stroke-width="5"/>
    </svg>
  `;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}
