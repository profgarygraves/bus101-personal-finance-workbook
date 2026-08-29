/**
 * modules.ts — the full BUS 101 curriculum as data (19 modules, 6 units).
 * Each module follows the same 8-part template so authoring and UI stay
 * consistent. Content ships statically in the repo (no CMS), keeping the app
 * forkable as an OER — adapt titles, concepts, quizzes, and prompts here
 * without touching app code.
 */
import { MODULES_ES } from "./modules.es";

export type CalculatorId =
  | "goals"
  | "goalAdd"
  | "moneyType"
  | "career"
  | "tvm"
  | "netWorth"
  | "budget"
  | "debtPayoff"
  | "creditScore"
  | "savings"
  | "investment"
  | "loan"
  | "rentVsBuy"
  | "retirement"
  | "futureIncome"
  | "tax"
  | "insurance"
  | "bond"
  | "dti";

export interface QuizQuestion {
  q: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Resource {
  label: string;
  url: string;
  note?: string;
  /** When true, the UI appends the student's zip to help them search locally. */
  local?: boolean;
}

export interface ModuleDef {
  id: string;
  unit: string;
  title: string;
  blurb: string;
  objectives: string[];
  concepts: string[];
  calculators: CalculatorId[];
  reflectionPrompts: string[];
  aiTopic: string;
  aiAsks: string[];
  knowledgeCheck: QuizQuestion[];
  planBlock: string;
  /** Trusted external resources (gov / nonprofit). Optional per module. */
  resources?: Resource[];
}

const U1 = "Unit 1 — Foundations & Mindset";
const U2 = "Unit 2 — Money Management Core";
const U3 = "Unit 3 — Credit & Debt";
const U4 = "Unit 4 — Protection & Obligations";
const U5 = "Unit 5 — Building Wealth";
const U6 = "Unit 6 — Big Decisions & The Plan";
const BONUS = "Bonus — Your AI Companion";

export const MODULES: ModuleDef[] = [
  /* ----------------------------- UNIT 1 ----------------------------- */
  {
    id: "M0",
    unit: U1,
    title: "Welcome & Money Mindset",
    blurb: "Why personal finance matters, and the beliefs you bring to money.",
    objectives: [
      "Identify your personal money story and beliefs.",
      "Distinguish needs from wants.",
      "Set expectations for the workbook journey.",
    ],
    concepts: [
      "A goal is a dream with a deadline. This workbook turns your hopes into a written, numbers-backed plan.",
      "Needs are what you must have to live (food, basic shelter, transportation to work). Wants make life better but you could live without them. When money is tight, needs come first.",
      "Your 'money story' — what you saw and felt about money growing up — shapes how you spend and save today. Naming it is the first step to changing it.",
    ],
    calculators: ["moneyType"],
    reflectionPrompts: [
      "What did money feel like in your household growing up?",
      "Name one money habit you'd like to change this semester.",
    ],
    aiTopic: "reflecting on your money mindset and setting a learning intention",
    aiAsks: ["Ask thoughtful follow-up questions about my money story.", "Suggest one small habit I could build this semester."],
    knowledgeCheck: [
      {
        q: "Which of these is a NEED rather than a want?",
        options: ["A streaming subscription", "Groceries", "Designer jeans", "A concert ticket"],
        answerIndex: 1,
        explanation: "Groceries are essential to live; the others are wants.",
      },
      {
        q: "'A goal is a dream with a ____.'",
        options: ["budget", "deadline", "spreadsheet", "wish"],
        answerIndex: 1,
        explanation: "A deadline turns a vague hope into a goal you can plan for.",
      },
      {
        q: "When money is tight, what should come first?",
        options: ["Wants", "Needs", "Subscriptions", "Entertainment"],
        answerIndex: 1,
        explanation: "Needs (food, shelter, transport to work) come before wants.",
      },
      {
        q: "Your 'money story' refers to:",
        options: ["Your credit score", "The beliefs and experiences about money you grew up with", "Your bank balance", "A budgeting app"],
        answerIndex: 1,
        explanation: "It's the attitudes about money you absorbed growing up.",
      },
    ],
    planBlock: "Money Story narrative",
    resources: [
      { label: "MyMoney.gov", url: "https://www.mymoney.gov", note: "The U.S. government's hub for financial education." },
      { label: "CFPB — Consumer Financial Protection Bureau", url: "https://www.consumerfinance.gov", note: "Plain-language guides on every money topic." },
    ],
  },
  {
    id: "M1",
    unit: U1,
    title: "Goal Setting",
    blurb: "Write specific, time-bound goals across the five areas of your life.",
    objectives: [
      "Write SMART (specific, measurable, time-bound) financial goals.",
      "Categorize goals across career, community, education, family, and personal life.",
      "Prioritize your top goals.",
    ],
    concepts: [
      "A weak goal: 'I want to pay down my credit cards.' A strong goal: 'Pay my card balance down to $1,000 by December and pay it off fully within 18 months.'",
      "Good goals are specific and time-driven. Always attach an amount and a deadline.",
      "Spread goals across five areas: Career, Community/Religious, Education, Family, and Personal.",
    ],
    calculators: ["goals"],
    reflectionPrompts: ["Which one goal, if achieved, would change your life the most? Why?"],
    aiTopic: "turning rough goals into specific, time-bound SMART goals and an action plan",
    aiAsks: [
      "Rewrite each of my goals to be specific, measurable, and time-bound.",
      "Build a simple month-by-month action plan for my most important goal.",
    ],
    knowledgeCheck: [
      {
        q: "Which is the strongest goal?",
        options: ["Save more money.", "Get out of debt soon.", "Save $1,500 for an emergency fund by next June.", "Be better with money."],
        answerIndex: 2,
        explanation: "It names an amount and a deadline — specific and time-bound.",
      },
      {
        q: "How many life areas does the workbook suggest spreading goals across?",
        options: ["2", "3", "5", "10"],
        answerIndex: 2,
        explanation: "Career, Community, Education, Family, and Personal.",
      },
      {
        q: "A SMART goal must include a number and a:",
        options: ["Feeling", "Deadline", "Category", "App"],
        answerIndex: 1,
        explanation: "A deadline makes the goal time-bound.",
      },
    ],
    planBlock: "Goals list (Section One of the capstone)",
  },

  /* ----------------------------- UNIT 2 ----------------------------- */
  {
    id: "M2",
    unit: U2,
    title: "Budgeting",
    blurb: "Build a category budget and put the 50/30/20 rule to work.",
    objectives: [
      "Build a monthly budget by category.",
      "Apply the 50/30/20 framework.",
      "Spot common budget leaks.",
    ],
    concepts: [
      "A budget is a plan for your money before you spend it. Track actual spending first, then set targets.",
      "The 50/30/20 rule: aim for ~50% of take-home pay on needs, ~30% on wants, ~20% on savings and debt payoff.",
      "Small leaks sink budgets: unused subscriptions, frequent dining out, late fees, and impulse buys. Find them before they find you.",
    ],
    calculators: ["budget", "goalAdd"],
    reflectionPrompts: ["Which spending category surprised you the most, and why?"],
    aiTopic: "reviewing your budget and finding realistic places to save",
    aiAsks: ["Review my budget and point out my three biggest opportunities to save.", "Suggest 50/30/20 targets based on my income."],
    knowledgeCheck: [
      {
        q: "Under 50/30/20, roughly what share goes to savings and debt payoff?",
        options: ["50%", "30%", "20%", "10%"],
        answerIndex: 2,
        explanation: "20% is the target for savings and debt payoff.",
      },
      {
        q: "Under 50/30/20, about 50% of take-home pay goes to:",
        options: ["Wants", "Needs", "Savings", "Debt only"],
        answerIndex: 1,
        explanation: "~50% needs, ~30% wants, ~20% savings/debt.",
      },
      {
        q: "Which is a common budget leak?",
        options: ["Paying rent", "Unused subscriptions", "Saving automatically", "Earning interest"],
        answerIndex: 1,
        explanation: "Forgotten subscriptions quietly drain a budget.",
      },
    ],
    planBlock: "Working budget",
    resources: [
      { label: "CFPB — Budgeting worksheet & tips", url: "https://www.consumerfinance.gov/consumer-tools/budgeting/", note: "Free worksheets and a 50/30/20 explainer." },
      { label: "America Saves", url: "https://americasaves.org", note: "Nonprofit; make a savings plan and take the pledge." },
    ],
  },
  {
    id: "M3",
    unit: U2,
    title: "Cash Flow & Income/Expenditure",
    blurb: "Track what comes in and goes out, and find your monthly surplus.",
    objectives: [
      "Build an income and expenditure statement.",
      "Compute monthly cash surplus or deficit.",
      "Explain why positive cash flow drives every goal.",
    ],
    concepts: [
      "Cash flow = total income minus total expenditures. A surplus means money to save or invest; a deficit means you're falling behind.",
      "An income/expenditure statement lists every inflow and outflow for a month so nothing hides.",
      "Positive cash flow is the fuel for every other goal — debt payoff, an emergency fund, investing. Without it, plans stall.",
    ],
    calculators: ["budget", "goalAdd"],
    reflectionPrompts: ["Is your monthly cash flow positive or negative right now? What is one move to improve it by $50?"],
    aiTopic: "improving your monthly cash flow",
    aiAsks: ["Given my income and expenses, suggest specific ways to turn a deficit into a surplus.", "Help me build a realistic plan to free up $100/month."],
    knowledgeCheck: [
      {
        q: "Your income is $2,000 and expenses are $2,300. You have a:",
        options: ["$300 surplus", "$300 deficit", "balanced budget", "$4,300 cash flow"],
        answerIndex: 1,
        explanation: "Spending exceeds income by $300 — a deficit.",
      },
      {
        q: "Cash flow equals:",
        options: ["Income + expenses", "Income − expenses", "Assets − liabilities", "Income × expenses"],
        answerIndex: 1,
        explanation: "Cash flow is income minus expenditures.",
      },
      {
        q: "Positive cash flow matters because it:",
        options: ["Lowers your credit score", "Funds saving, investing, and debt payoff", "Increases your taxes", "Is required by law"],
        answerIndex: 1,
        explanation: "Surplus is the fuel for every other financial goal.",
      },
    ],
    planBlock: "Current cash-flow statement",
  },
  {
    id: "M4",
    unit: U2,
    title: "Banking & Account Basics",
    blurb: "Choose the right accounts, avoid fees, and keep good records.",
    objectives: [
      "Compare checking, savings, and money-market accounts.",
      "Identify and avoid common bank fees.",
      "Keep secure records of your accounts and cards.",
    ],
    concepts: [
      "Checking is for spending, savings is for goals, and a high-yield savings or money-market account earns more interest on cash you don't need right away.",
      "Watch for overdraft, monthly maintenance, ATM, and minimum-balance fees. Credit unions and online banks often charge fewer fees.",
      "Keep a secure record of account numbers and cards (offline). If a wallet is lost, you'll know exactly what to cancel.",
    ],
    calculators: [],
    reflectionPrompts: ["What fees, if any, have you paid in the last year — and how could you avoid them?"],
    aiTopic: "choosing accounts and cutting bank fees",
    aiAsks: ["Help me decide what mix of checking and savings accounts fits my situation.", "List questions I should ask before opening a new account."],
    knowledgeCheck: [
      {
        q: "Which account is generally best for an emergency fund you rarely touch?",
        options: ["Checking account", "High-yield savings", "Cash under the mattress", "Gift card"],
        answerIndex: 1,
        explanation: "High-yield savings keeps cash accessible while earning more interest.",
      },
      {
        q: "Which is a fee to watch for?",
        options: ["Interest earned", "Overdraft fee", "Direct deposit", "A mobile app"],
        answerIndex: 1,
        explanation: "Overdraft, maintenance, and ATM fees add up.",
      },
      {
        q: "Checking accounts are mainly for:",
        options: ["Long-term goals", "Everyday spending", "Retirement", "Investing"],
        answerIndex: 1,
        explanation: "Checking is for spending; savings is for goals.",
      },
    ],
    planBlock: "Banking setup checklist",
    resources: [
      { label: "NCUA — Find a Credit Union near you", url: "https://mapping.ncua.gov/findacreditunion", note: "Search for a local credit union to join.", local: true },
      { label: "FDIC BankFind", url: "https://banks.data.fdic.gov/bankfind-suite/bankfind", note: "Confirm a bank is FDIC-insured." },
      { label: "CFPB — Opening a bank account", url: "https://www.consumerfinance.gov/consumer-tools/bank-accounts/", note: "What to look for and how to avoid fees." },
    ],
  },

  /* ----------------------------- UNIT 3 ----------------------------- */
  {
    id: "M5",
    unit: U3,
    title: "Credit Scores",
    blurb: "What a credit score is, how it's built, and how to improve yours.",
    objectives: [
      "Explain the five factors in a FICO score.",
      "Identify actions that help and hurt your score.",
      "List concrete steps to build credit.",
    ],
    concepts: [
      "A FICO score is built from five factors: Payment history (35%), Amounts owed / utilization (30%), Length of credit history (15%), New credit (10%), and Types of credit used (10%).",
      "What hurts: missing payments, maxing out cards, opening many accounts at once. What does NOT affect it: income, age, race, gender, or marital status.",
      "To build credit: pay every bill on time, keep balances low relative to limits, and don't close old accounts (it shrinks your available credit).",
    ],
    calculators: ["creditScore", "goalAdd"],
    reflectionPrompts: ["Which single habit would most improve your score over the next year?"],
    aiTopic: "understanding and improving your specific credit situation",
    aiAsks: ["Explain how my credit score is calculated using my numbers.", "Give me three specific actions to improve my score this semester."],
    knowledgeCheck: [
      {
        q: "Which factor is the LARGEST part of a FICO score?",
        options: ["Length of credit history", "Payment history", "New credit", "Types of credit"],
        answerIndex: 1,
        explanation: "Payment history is 35% — the single biggest factor.",
      },
      {
        q: "Which does NOT affect your credit score?",
        options: ["Your income", "Maxing out a card", "Missing a payment", "Opening many new accounts"],
        answerIndex: 0,
        explanation: "Income is not part of the score (though lenders consider it separately).",
      },
      {
        q: "Credit utilization means:",
        options: ["How often you check your score", "The share of your available credit you're using", "Your income", "Your age"],
        answerIndex: 1,
        explanation: "Utilization is balances ÷ credit limits; keep it low.",
      },
      {
        q: "Closing an old credit card can hurt your score because it:",
        options: ["Raises your income", "Reduces your available credit", "Adds an inquiry", "Improves your mix"],
        answerIndex: 1,
        explanation: "Less available credit can raise your utilization.",
      },
    ],
    planBlock: "Credit action steps",
    resources: [
      { label: "AnnualCreditReport.com", url: "https://www.annualcreditreport.com", note: "The ONLY federally authorized site for your free credit reports." },
      { label: "CFPB — Credit reports & scores", url: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/", note: "How scores work and how to dispute errors." },
    ],
  },
  {
    id: "M6",
    unit: U3,
    title: "Debt Management",
    blurb: "Good vs. bad debt, and a payoff strategy that actually works.",
    objectives: [
      "Distinguish good debt from bad debt.",
      "Compare the avalanche and snowball payoff strategies.",
      "Build a concrete debt payoff timeline.",
    ],
    concepts: [
      "Good debt can build wealth or income (education, a home, a car to get to work). Bad debt funds things that lose value fast (vacations, dining, impulse buys).",
      "Avalanche pays the highest-interest debt first — it saves the most money. Snowball pays the smallest balance first — it builds momentum and motivation.",
      "Warning signs of too much debt: only making minimum payments, near your credit limits, or using cash advances to pay other bills.",
    ],
    calculators: ["debtPayoff", "dti", "goalAdd"],
    reflectionPrompts: ["Which payoff strategy fits you better — avalanche (least cost) or snowball (most motivation)? Why?"],
    aiTopic: "building a debt payoff plan that fits you",
    aiAsks: ["Compare avalanche vs. snowball for my debts and recommend one.", "Build me a month-by-month payoff schedule with my budget."],
    knowledgeCheck: [
      {
        q: "The avalanche method pays off which debt first?",
        options: ["The smallest balance", "The highest interest rate", "The newest debt", "The largest balance"],
        answerIndex: 1,
        explanation: "Avalanche targets the highest APR first to minimize total interest.",
      },
      {
        q: "The snowball method targets which debt first?",
        options: ["Highest interest rate", "Smallest balance", "Largest balance", "Newest debt"],
        answerIndex: 1,
        explanation: "Snowball pays the smallest balance first for momentum.",
      },
      {
        q: "Which is an example of 'good debt'?",
        options: ["A vacation on a credit card", "A loan for job-relevant education", "Dining out", "Impulse buys"],
        answerIndex: 1,
        explanation: "Good debt can build income or wealth over time.",
      },
    ],
    planBlock: "Debt payoff plan",
    resources: [
      { label: "NFCC — Free/low-cost credit counseling", url: "https://www.nfcc.org", note: "Nonprofit counselors who can help build a payoff plan." },
      { label: "CFPB — Dealing with debt", url: "https://www.consumerfinance.gov/consumer-tools/debt-collection/", note: "Know your rights and your options." },
    ],
  },
  {
    id: "M7",
    unit: U3,
    title: "Student Loans",
    blurb: "Understand your loans and pick a smart repayment approach.",
    objectives: [
      "Distinguish subsidized from unsubsidized federal loans.",
      "Compare standard vs. income-driven repayment.",
      "Estimate your monthly payment and total interest.",
    ],
    concepts: [
      "Subsidized federal loans don't accrue interest while you're in school; unsubsidized loans do. Federal loans usually beat private loans on flexibility and protections.",
      "Standard repayment is fixed over 10 years. Income-driven plans lower payments based on income but can cost more interest over time.",
      "Always know your servicer, balance, and interest rate. Paying even a little extra toward principal shortens the loan.",
    ],
    calculators: ["loan", "goalAdd"],
    reflectionPrompts: ["What is your rough total student-loan balance, and what monthly payment would feel manageable after graduation?"],
    aiTopic: "choosing a student-loan repayment strategy",
    aiAsks: ["Explain my repayment options in plain language for my balance.", "Show how paying extra each month changes my payoff time."],
    knowledgeCheck: [
      {
        q: "Which loan does NOT accrue interest while you're in school?",
        options: ["Unsubsidized federal", "Subsidized federal", "Private loan", "Credit card"],
        answerIndex: 1,
        explanation: "Subsidized federal loans have interest covered while you're enrolled.",
      },
      {
        q: "Federal loans usually offer more ___ than private loans.",
        options: ["Interest", "Flexibility and protections", "Fees", "Risk"],
        answerIndex: 1,
        explanation: "Federal loans have income-driven plans and other protections.",
      },
      {
        q: "Paying extra toward principal each month:",
        options: ["Lengthens the loan", "Shortens the loan", "Raises the rate", "Has no effect"],
        answerIndex: 1,
        explanation: "Extra principal reduces the balance and total interest.",
      },
    ],
    planBlock: "Student-loan strategy",
    resources: [
      { label: "Federal Student Aid (studentaid.gov)", url: "https://studentaid.gov", note: "See your federal loans, servicer, and repayment plans." },
      { label: "Loan Simulator", url: "https://studentaid.gov/loan-simulator/", note: "Compare repayment plans and monthly payments." },
      { label: "Fullerton College — Financial Aid", url: "https://financialaid.fullcoll.edu/", note: "Your campus financial aid office — grants, loans, and help applying." },
    ],
  },

  /* ----------------------------- UNIT 4 ----------------------------- */
  {
    id: "M8",
    unit: U4,
    title: "Taxes",
    blurb: "Brackets, withholding, and what actually lands in your paycheck.",
    objectives: [
      "Explain marginal tax brackets and the standard deduction.",
      "Estimate take-home pay from gross income.",
      "Distinguish a deduction from a credit.",
    ],
    concepts: [
      "The U.S. uses marginal brackets: only the income within each bracket is taxed at that bracket's rate, so a raise never lowers your take-home pay.",
      "The standard deduction reduces taxable income before brackets apply. Most students take it rather than itemizing.",
      "A deduction lowers taxable income; a credit lowers your tax bill dollar-for-dollar. Credits (like education credits) are usually more valuable.",
    ],
    calculators: ["tax"],
    reflectionPrompts: ["Were you surprised by the gap between gross pay and take-home pay? What does that mean for budgeting?"],
    aiTopic: "understanding your taxes and take-home pay",
    aiAsks: ["Explain my estimated federal tax and take-home pay in simple terms.", "List tax credits a community college student might qualify for."],
    knowledgeCheck: [
      {
        q: "In a marginal tax system, a raise into a higher bracket means:",
        options: ["All your income is taxed higher", "Only the income in the new bracket is taxed higher", "You take home less overall", "Your deduction disappears"],
        answerIndex: 1,
        explanation: "Only the portion within the higher bracket is taxed at that rate.",
      },
      {
        q: "The standard deduction:",
        options: ["Increases your tax", "Reduces taxable income before brackets apply", "Is a tax credit", "Is only for businesses"],
        answerIndex: 1,
        explanation: "It lowers the income that brackets are applied to.",
      },
      {
        q: "Which lowers your tax bill dollar-for-dollar?",
        options: ["A deduction", "A credit", "Gross income", "A bracket"],
        answerIndex: 1,
        explanation: "Credits reduce tax directly; deductions reduce taxable income.",
      },
    ],
    planBlock: "Tax snapshot",
    resources: [
      { label: "IRS — official site", url: "https://www.irs.gov", note: "Forms, withholding estimator, and guidance." },
      { label: "IRS Free File", url: "https://www.irs.gov/filing/free-file-do-your-federal-taxes-for-free", note: "Free tax filing if you qualify by income." },
      { label: "Free tax prep (VITA) near you", url: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers", note: "Free in-person help for students and lower incomes.", local: true },
    ],
  },
  {
    id: "M9",
    unit: U4,
    title: "Insurance",
    blurb: "Transfer risk so one bad event doesn't wreck your finances.",
    objectives: [
      "Explain how insurance transfers risk.",
      "Identify which coverages you actually need now.",
      "Understand premiums, deductibles, and coverage limits.",
    ],
    concepts: [
      "Insurance trades a small, known cost (the premium) for protection against a large, unknown loss. It's risk transfer, not an investment.",
      "Prioritize coverage for catastrophes you couldn't pay for yourself: health, auto liability, and renters. Life insurance matters most when others depend on your income.",
      "A higher deductible lowers your premium but means you pay more out of pocket when you file a claim. Match it to your emergency fund.",
    ],
    calculators: ["insurance", "goalAdd"],
    reflectionPrompts: ["Which risk would hurt your finances most right now if you had no insurance?"],
    aiTopic: "deciding what insurance you actually need",
    aiAsks: ["Based on my situation, which insurance coverages should I prioritize?", "Explain the trade-off between a higher deductible and a higher premium for me."],
    knowledgeCheck: [
      {
        q: "Insurance is best described as:",
        options: ["A way to grow wealth", "Transferring the risk of a big loss for a small premium", "A type of savings account", "A tax credit"],
        answerIndex: 1,
        explanation: "Insurance transfers the risk of a large loss in exchange for a premium.",
      },
      {
        q: "A higher deductible usually means:",
        options: ["A higher premium", "A lower premium", "No coverage", "More claims"],
        answerIndex: 1,
        explanation: "You pay more out of pocket, so the premium drops.",
      },
      {
        q: "Which coverage matters most when others depend on your income?",
        options: ["Renters", "Life insurance", "Phone insurance", "Travel insurance"],
        answerIndex: 1,
        explanation: "Life insurance protects dependents who rely on your income.",
      },
    ],
    planBlock: "Coverage checklist",
    resources: [
      { label: "HealthCare.gov", url: "https://www.healthcare.gov", note: "Health coverage options and enrollment." },
      { label: "NAIC — Insurance consumer help", url: "https://content.naic.org/consumer.htm", note: "Unbiased basics on auto, renters, life, and more." },
    ],
  },
  {
    id: "M10",
    unit: U4,
    title: "Consumer Protection & Fraud",
    blurb: "Spot scams, protect your identity, and know your rights.",
    objectives: [
      "Recognize common scams and red flags.",
      "Protect against identity theft.",
      "Know your rights to dispute errors and check your credit report.",
    ],
    concepts: [
      "Red flags of a scam: urgency, requests for gift cards or wire transfers, 'too good to be true' offers, and pressure to act now. Legitimate institutions don't work that way.",
      "You're entitled to a free credit report from each bureau every year at annualcreditreport.com. Review it for accounts you didn't open.",
      "If you spot an error or fraud, you have the right to dispute it. Freeze your credit to stop new accounts being opened in your name.",
    ],
    calculators: [],
    reflectionPrompts: ["What is one step you'll take this month to protect your identity?"],
    aiTopic: "protecting yourself from fraud and identity theft",
    aiAsks: ["Give me a personal checklist to protect my identity.", "Help me draft what to do if my identity were stolen."],
    knowledgeCheck: [
      {
        q: "Which is a classic scam red flag?",
        options: ["A written contract", "Being asked to pay with gift cards urgently", "A free annual credit report", "A bank statement"],
        answerIndex: 1,
        explanation: "Urgent demands for gift cards or wires are a hallmark of scams.",
      },
      {
        q: "How often can you get a free credit report from each bureau?",
        options: ["Never", "At least once a year", "Only monthly for a fee", "Only if denied credit"],
        answerIndex: 1,
        explanation: "Free annual reports are available at annualcreditreport.com.",
      },
      {
        q: "Freezing your credit helps by:",
        options: ["Raising your score", "Stopping new accounts opened in your name", "Paying your bills", "Removing late payments"],
        answerIndex: 1,
        explanation: "A freeze blocks new credit being opened by fraudsters.",
      },
    ],
    planBlock: "Protection plan + records",
    resources: [
      { label: "IdentityTheft.gov (FTC)", url: "https://www.identitytheft.gov", note: "Report identity theft and get a recovery plan." },
      { label: "FTC — Report fraud", url: "https://reportfraud.ftc.gov", note: "Report scams to the Federal Trade Commission." },
      { label: "AnnualCreditReport.com", url: "https://www.annualcreditreport.com", note: "Check your reports for accounts you didn't open." },
    ],
  },

  /* ----------------------------- UNIT 5 ----------------------------- */
  {
    id: "M11",
    unit: U5,
    title: "Time Value of Money",
    blurb: "The engine behind every financial decision: a dollar today vs. later.",
    objectives: [
      "Compute future and present value of a lump sum and an annuity.",
      "Interpret what the result means for a real decision.",
      "See how compounding rewards starting early.",
    ],
    concepts: [
      "Time value of money is the basis of all financial decision making. A dollar today is worth more than a dollar tomorrow because it can earn a return.",
      "Future Value grows a sum forward in time; Present Value discounts a future sum back to today. An annuity is a stream of equal payments.",
      "Compounding is dramatic over long horizons: $4,000/yr for 40 years at 12% becomes over $3 million. Starting early matters more than starting big.",
    ],
    calculators: ["tvm"],
    reflectionPrompts: ["How much would you have at retirement if you invested $200/month starting now? Try it in the calculator."],
    aiTopic: "applying time value of money to one of your real goals",
    aiAsks: ["Using my goal and timeline, show how much I'd need to save monthly to reach it.", "Explain in plain language why starting earlier beats saving more later."],
    knowledgeCheck: [
      {
        q: "A dollar received today is worth ___ a dollar received in five years.",
        options: ["less than", "the same as", "more than", "impossible to compare"],
        answerIndex: 2,
        explanation: "Today's dollar can be invested to grow, so it's worth more.",
      },
      {
        q: "Future value:",
        options: ["Discounts money to today", "Grows a sum forward in time", "Is always negative", "Ignores interest"],
        answerIndex: 1,
        explanation: "FV projects a sum forward; PV brings it back to today.",
      },
      {
        q: "Compounding rewards those who:",
        options: ["Wait until later", "Start early", "Avoid investing", "Only save once"],
        answerIndex: 1,
        explanation: "Starting early gives money more time to compound.",
      },
    ],
    planBlock: "TVM scenarios for your goals",
    resources: [
      { label: "Investor.gov — Compound interest calculator", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator", note: "See compounding in action (SEC)." },
    ],
  },
  {
    id: "M12",
    unit: U5,
    title: "Saving & Emergency Fund",
    blurb: "Pay yourself first and build a cushion against life's surprises.",
    objectives: [
      "Explain 'pay yourself first' and automation.",
      "Size an emergency fund for your situation.",
      "Calculate the monthly savings needed to hit a goal.",
    ],
    concepts: [
      "Pay yourself first: automate a transfer to savings on payday before you can spend it. What you don't see, you don't miss.",
      "An emergency fund of 3–6 months of essential expenses protects you from going into debt when the unexpected hits. Start with a $500–$1,000 starter fund.",
      "Reaching a savings goal is just time value of money in reverse: pick a target and a date, and the calculator tells you the monthly amount.",
    ],
    calculators: ["savings", "goalAdd"],
    reflectionPrompts: ["What is your emergency-fund target, and what monthly amount gets you there in a year?"],
    aiTopic: "building a savings plan and emergency fund",
    aiAsks: ["Help me set an emergency-fund target for my situation.", "Build a realistic monthly savings plan to reach my goal."],
    knowledgeCheck: [
      {
        q: "A common emergency-fund target is:",
        options: ["1 week of expenses", "3–6 months of essential expenses", "10 years of income", "Whatever is left over"],
        answerIndex: 1,
        explanation: "3–6 months of essential expenses is the standard guideline.",
      },
      {
        q: "'Pay yourself first' means:",
        options: ["Pay bills last", "Automate savings before you can spend it", "Spend then save what's left", "Borrow to save"],
        answerIndex: 1,
        explanation: "Automating savings on payday makes it stick.",
      },
      {
        q: "Hitting a savings goal by a set date is:",
        options: ["Impossible to plan", "Time value of money in reverse", "Only for the wealthy", "A type of loan"],
        answerIndex: 1,
        explanation: "Pick a target + date and solve for the monthly amount.",
      },
    ],
    planBlock: "Savings plan",
    resources: [
      { label: "America Saves", url: "https://americasaves.org", note: "Set a savings goal and automate it." },
      { label: "CFPB — Saving & emergency funds", url: "https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/", note: "How to build a starter emergency fund." },
    ],
  },
  {
    id: "M13",
    unit: U5,
    title: "Investing",
    blurb: "Risk, return, diversification, and the power of compounding.",
    objectives: [
      "Explain the risk/return trade-off and diversification.",
      "Describe common account types and index funds.",
      "Project investment growth over time.",
    ],
    concepts: [
      "Higher potential returns come with higher risk. Diversification — owning many investments — reduces the risk of any single one hurting you.",
      "Low-cost index funds let you own the whole market cheaply. Time in the market generally beats trying to time the market.",
      "Tax-advantaged accounts (Roth IRA, 401(k)) supercharge growth. Even small amounts invested early compound dramatically.",
    ],
    calculators: ["investment", "bond", "goalAdd"],
    reflectionPrompts: ["If you invested $100/month from now until retirement, what surprised you about the result?"],
    aiTopic: "starting to invest as a beginner",
    aiAsks: ["Explain index funds and how I could start investing with a small amount.", "Project my investment growth and explain what drives it."],
    knowledgeCheck: [
      {
        q: "Diversification mainly helps to:",
        options: ["Guarantee profits", "Reduce the risk from any single investment", "Avoid all taxes", "Time the market"],
        answerIndex: 1,
        explanation: "Spreading money across investments lowers single-investment risk.",
      },
      {
        q: "A low-cost index fund lets you:",
        options: ["Pick single winners", "Own the whole market cheaply", "Avoid all risk", "Time the market"],
        answerIndex: 1,
        explanation: "Index funds give broad, low-cost diversification.",
      },
      {
        q: "Higher potential returns generally come with:",
        options: ["Lower risk", "Higher risk", "No risk", "Guaranteed gains"],
        answerIndex: 1,
        explanation: "Risk and return move together.",
      },
    ],
    planBlock: "Investment approach",
    resources: [
      { label: "Investor.gov (SEC)", url: "https://www.investor.gov", note: "Unbiased basics on investing and avoiding scams." },
      { label: "FINRA — Fund Analyzer", url: "https://tools.finra.org/fund_analyzer/", note: "Compare fund fees and their long-term impact." },
    ],
  },
  {
    id: "M14",
    unit: U5,
    title: "Retirement",
    blurb: "401(k)s, IRAs, employer match, and how much you can withdraw.",
    objectives: [
      "Describe 401(k) and IRA accounts and the employer match.",
      "Project a retirement nest egg.",
      "Estimate a sustainable withdrawal in retirement.",
    ],
    concepts: [
      "An employer 401(k) match is free money — always contribute at least enough to get the full match.",
      "A Roth IRA grows tax-free; a traditional IRA/401(k) gives a tax break now. Both reward decades of compounding.",
      "Your nest egg must last through retirement. A rough rule is withdrawing about 4% per year, adjusted for your own numbers.",
    ],
    calculators: ["retirement", "goalAdd"],
    reflectionPrompts: ["At what age do you want to retire, and what monthly income would you want then?"],
    aiTopic: "planning for retirement",
    aiAsks: ["Explain how my nest egg and withdrawals were calculated.", "Tell me the single most impactful change I could make to retire comfortably."],
    knowledgeCheck: [
      {
        q: "An employer 401(k) match is best described as:",
        options: ["A loan", "Free money you should capture", "A tax penalty", "A type of insurance"],
        answerIndex: 1,
        explanation: "Matching contributions are free money — contribute enough to get the full match.",
      },
      {
        q: "A Roth IRA grows:",
        options: ["Tax-free", "With extra fees", "Only for employers", "At a fixed 1%"],
        answerIndex: 0,
        explanation: "Roth contributions grow and are withdrawn tax-free in retirement.",
      },
      {
        q: "A rough sustainable withdrawal guideline is about:",
        options: ["0.5% per year", "4% per year", "20% per year", "50% per year"],
        answerIndex: 1,
        explanation: "The ~4% rule is a common starting point.",
      },
    ],
    planBlock: "Retirement projection",
    resources: [
      { label: "SSA — my Social Security", url: "https://www.ssa.gov/myaccount/", note: "See your estimated future Social Security benefits." },
      { label: "Investor.gov — Retirement", url: "https://www.investor.gov/additional-resources/retirement-toolkit", note: "401(k), IRA, and Roth basics." },
    ],
  },

  /* ----------------------------- UNIT 6 ----------------------------- */
  {
    id: "M15",
    unit: U6,
    title: "Major Purchases (incl. Auto)",
    blurb: "Total cost of ownership and financing big-ticket buys wisely.",
    objectives: [
      "Compute the total cost of ownership, not just the sticker price.",
      "Compare financing vs. paying cash.",
      "Estimate a loan payment you can afford.",
    ],
    concepts: [
      "The price tag is only the start. A car also costs insurance, fuel, maintenance, registration, and depreciation — the total cost of ownership.",
      "Financing lets you buy sooner but adds interest. A bigger down payment and shorter term cut total interest.",
      "Borrow only what fits your budget. A common guideline keeps a car payment under ~10–15% of take-home pay.",
    ],
    calculators: ["loan", "goalAdd"],
    reflectionPrompts: ["For your next major purchase, what's the realistic total cost of ownership — not just the price?"],
    aiTopic: "making a smart major purchase decision",
    aiAsks: ["Help me estimate the true total cost of owning the car I want.", "Tell me whether financing or saving up makes more sense for me."],
    knowledgeCheck: [
      {
        q: "'Total cost of ownership' for a car includes:",
        options: ["Only the purchase price", "Price plus insurance, fuel, and maintenance", "Only the loan payment", "Only the down payment"],
        answerIndex: 1,
        explanation: "Ownership costs go well beyond the sticker price.",
      },
      {
        q: "Financing a purchase instead of paying cash usually adds:",
        options: ["Equity", "Interest cost", "Tax credits", "A warranty"],
        answerIndex: 1,
        explanation: "Borrowing means paying interest over time.",
      },
      {
        q: "A bigger down payment and shorter term generally:",
        options: ["Raise total interest", "Cut total interest", "Lower your credit score", "Are not allowed"],
        answerIndex: 1,
        explanation: "Less borrowed over less time means less interest.",
      },
    ],
    planBlock: "Major-purchase analysis",
    resources: [
      { label: "CFPB — Auto loans", url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/", note: "Shop for financing and avoid common traps." },
      { label: "FTC — Buying a car", url: "https://consumer.ftc.gov/articles/buying-new-car", note: "What to know before you sign." },
    ],
  },
  {
    id: "M16",
    unit: U6,
    title: "Housing (Rent vs. Buy)",
    blurb: "Weigh renting against buying with real mortgage math.",
    objectives: [
      "Compare the true costs of renting vs. buying.",
      "Understand mortgage basics and a down payment.",
      "Estimate what home price is affordable for you.",
    ],
    concepts: [
      "Buying builds equity but adds property tax, insurance, maintenance, and closing costs. Renting is flexible and predictable but builds no equity.",
      "A mortgage payment includes principal, interest, taxes, and insurance (PITI). A larger down payment lowers your payment and may avoid extra insurance.",
      "Rent-vs-buy depends on how long you'll stay. Buying usually wins only if you stay several years.",
    ],
    calculators: ["rentVsBuy", "goalAdd"],
    reflectionPrompts: ["How many years would you realistically stay in one place? How does that change the rent-vs-buy answer?"],
    aiTopic: "deciding whether to rent or buy",
    aiAsks: ["Given my numbers, walk me through whether renting or buying is smarter.", "Explain what home price I could realistically afford."],
    knowledgeCheck: [
      {
        q: "Buying a home usually beats renting financially when you:",
        options: ["Move every year", "Stay several years", "Never do maintenance", "Skip the down payment"],
        answerIndex: 1,
        explanation: "Buying costs pay off over a longer stay; short stays favor renting.",
      },
      {
        q: "A mortgage payment often includes principal, interest, taxes, and:",
        options: ["Tips", "Insurance", "Groceries", "Fuel"],
        answerIndex: 1,
        explanation: "PITI = principal, interest, taxes, and insurance.",
      },
      {
        q: "Building equity means:",
        options: ["Renting longer", "Owning more of your home over time", "Paying more rent", "Lowering your income"],
        answerIndex: 1,
        explanation: "Each principal payment increases your ownership stake.",
      },
    ],
    planBlock: "Housing decision",
    resources: [
      { label: "CFPB — Owning a home", url: "https://www.consumerfinance.gov/owning-a-home/", note: "Mortgage basics and a rate-shopping toolkit." },
      { label: "HUD — Housing counseling", url: "https://www.hud.gov/findacounselor", note: "Free/low-cost HUD-approved housing counselors.", local: true },
    ],
  },
  {
    id: "M17",
    unit: U6,
    title: "Career & Income Planning",
    blurb: "Project your future income and weigh the ROI of education.",
    objectives: [
      "Project income 1, 3, and 5 years out.",
      "Connect career choices to earning potential.",
      "Evaluate the return on education and skills.",
    ],
    concepts: [
      "Your income is your biggest wealth-building tool. Projecting it forward (with raises) makes long-term plans concrete.",
      "Education and skills are investments: weigh their cost against the higher income and opportunities they unlock.",
      "Use future-value math on your income the same way you do on savings — small annual raises compound into big differences.",
    ],
    calculators: ["career", "futureIncome", "goalAdd"],
    reflectionPrompts: ["What career are you aiming for, and what does the income projection tell you about your plans?"],
    aiTopic: "recommending careers from your degree and planning your income growth",
    aiAsks: [
      "Based on my degree/major and interests, recommend 3–5 specific career paths with typical entry pay, growth outlook, and the next step to get there.",
      "Project my income with realistic raises and explain what it means for my goals.",
      "Suggest skills or certifications that would most raise my earning potential.",
    ],
    knowledgeCheck: [
      {
        q: "Projecting future income uses which concept?",
        options: ["Present value only", "Future value (growth over time)", "Net worth", "Credit scoring"],
        answerIndex: 1,
        explanation: "Income grows over time, so we use future value.",
      },
      {
        q: "Investing in education and skills is best seen as:",
        options: ["Always a waste", "An investment weighed by cost vs. higher income", "Only for the wealthy", "Tax-free income"],
        answerIndex: 1,
        explanation: "Weigh the cost against the higher earnings it can unlock.",
      },
      {
        q: "Small annual raises over many years:",
        options: ["Barely matter", "Compound into large differences", "Lower your income", "Are taxed at 100%"],
        answerIndex: 1,
        explanation: "Raises compound just like investment returns.",
      },
    ],
    planBlock: "1/3/5-year income statements",
    resources: [
      { label: "BLS — Occupational Outlook Handbook", url: "https://www.bls.gov/ooh/", note: "Pay, growth, and education for hundreds of careers." },
      { label: "O*NET OnLine", url: "https://www.onetonline.org", note: "Match your interests and skills to careers." },
      { label: "CareerOneStop", url: "https://www.careeronestop.org", note: "Training, salaries, and local job resources (U.S. Dept. of Labor).", local: true },
      { label: "Fullerton College — Career Center", url: "https://careercenter.fullcoll.edu/", note: "Campus career help: resumes, job search, and planning." },
      { label: "Fullerton College — Transfer Center", url: "https://transfer.fullcoll.edu/", note: "Help transferring to a 4-year university." },
    ],
  },
  {
    id: "M18",
    unit: U6,
    title: "Financial Emergencies & Resilience",
    blurb: "Spot warning signs early and build a crisis playbook.",
    objectives: [
      "Recognize early warning signs of financial trouble.",
      "Build a step-by-step crisis playbook.",
      "Know where to find help before things spiral.",
    ],
    concepts: [
      "Warning signs: more than 20% of take-home pay going to non-mortgage debt, borrowing to make payments, or paying only minimums. Catching these early is everything.",
      "A crisis playbook: cut non-essentials, prioritize housing and food, contact creditors early to arrange payments, and tap your emergency fund — not new debt.",
      "Help exists: nonprofit credit counseling, campus resources, and creditor hardship programs. Bankruptcy is a last resort.",
    ],
    calculators: [],
    reflectionPrompts: ["If your income dropped 30% next month, what are the first three things you would do?"],
    aiTopic: "preparing for and handling a financial emergency",
    aiAsks: ["Help me build a personal crisis playbook for a job loss.", "List resources I could turn to if I couldn't pay my bills."],
    knowledgeCheck: [
      {
        q: "An early warning sign of financial trouble is:",
        options: ["Paying bills in full", "Only making minimum payments and borrowing to cover loans", "Having an emergency fund", "Earning a raise"],
        answerIndex: 1,
        explanation: "Relying on minimums and new borrowing signals trouble ahead.",
      },
      {
        q: "In a financial crisis, you should prioritize:",
        options: ["Subscriptions", "Housing and food", "Taking on new debt", "Vacations"],
        answerIndex: 1,
        explanation: "Cover essentials first: keep a roof and food before anything else.",
      },
      {
        q: "Bankruptcy should be:",
        options: ["The first choice", "A last resort", "Avoided by borrowing more", "Illegal"],
        answerIndex: 1,
        explanation: "Explore counseling and hardship plans before bankruptcy.",
      },
    ],
    planBlock: "Contingency plan",
    resources: [
      { label: "211 — Local help (United Way)", url: "https://www.211.org", note: "Find local help with rent, food, utilities, and more.", local: true },
      { label: "NFCC — Credit counseling", url: "https://www.nfcc.org", note: "Talk to a nonprofit counselor before things spiral." },
    ],
  },
  {
    id: "M19",
    unit: U6,
    title: "Financial Independence & Your Plan",
    blurb: "Measure your net worth and compile your complete Financial Plan.",
    objectives: [
      "Compute your net worth (assets minus liabilities).",
      "Define what financial independence means for you.",
      "Compile your plan blocks into a finished portfolio.",
    ],
    concepts: [
      "Net worth = everything you own (assets) minus everything you owe (liabilities). It's the single best snapshot of financial position.",
      "Financial independence is when your assets generate enough income to cover your needs. Your net-worth trajectory is the path there.",
      "Your Financial Plan brings together your goals, budget, credit steps, and projections into one document you own for life. Compile it on the Portfolio page.",
    ],
    calculators: ["netWorth"],
    reflectionPrompts: ["What is one number in your net worth you most want to change in three years — and your first step?"],
    aiTopic: "interpreting your net worth and finalizing your financial plan",
    aiAsks: ["Interpret my net worth given that I'm a student, and tell me what to focus on first.", "Outline a one-page financial plan from my goals, budget, and net worth."],
    knowledgeCheck: [
      {
        q: "Net worth is:",
        options: ["Total income for the year", "Assets minus liabilities", "Money in checking", "Your credit score"],
        answerIndex: 1,
        explanation: "Net worth = what you own minus what you owe.",
      },
      {
        q: "A negative net worth for a student with loans is:",
        options: ["A disaster", "Normal — watch the trajectory over time", "Impossible", "Illegal"],
        answerIndex: 1,
        explanation: "What matters is the direction it moves over time.",
      },
      {
        q: "Financial independence is when:",
        options: ["You have a credit card", "Your assets generate enough income to cover your needs", "You earn minimum wage", "You stop budgeting"],
        answerIndex: 1,
        explanation: "FI means your assets can cover your living costs.",
      },
    ],
    planBlock: "Net worth snapshot + compiled Financial Plan",
    resources: [
      { label: "CFPB — Financial well-being", url: "https://www.consumerfinance.gov/consumer-tools/financial-well-being/", note: "Measure your financial well-being score." },
      { label: "Investor.gov", url: "https://www.investor.gov", note: "Keep building wealth toward financial independence." },
    ],
  },
  /* ----------------------------- BONUS ----------------------------- */
  {
    id: "M20",
    unit: BONUS,
    title: "Build Your AI Money Companion",
    blurb: "Turn everything you've built into a personal AI coach for money, career, and life.",
    objectives: [
      "Export your plan and use it as an AI's knowledge.",
      "Build a custom GPT, Gemini Gem, or Claude Project with custom instructions.",
      "Use AI safely — without sharing sensitive personal information.",
    ],
    concepts: [],
    calculators: [],
    reflectionPrompts: [],
    aiTopic: "using your finished plan with a personal AI companion",
    aiAsks: [],
    knowledgeCheck: [],
    planBlock: "AI companion setup",
  },
];

export function getModule(id: string): ModuleDef | undefined {
  return MODULES.find((m) => m.id === id);
}

/** A module with its Spanish content merged in when lang is "es". */
export function getLocalizedModule(id: string, lang: "en" | "es"): ModuleDef | undefined {
  const base = getModule(id);
  if (!base) return undefined;
  if (lang === "es" && MODULES_ES[id]) return { ...base, ...MODULES_ES[id] };
  return base;
}

/** All modules, localized. Unit keys stay in English (used for grouping/theming). */
export function getLocalizedModules(lang: "en" | "es"): ModuleDef[] {
  if (lang !== "es") return MODULES;
  return MODULES.map((m) => (MODULES_ES[m.id] ? { ...m, ...MODULES_ES[m.id] } : m));
}

/** Human label for the topic a goal came from (used to group the master list). */
export function goalTopicLabel(sourceModule?: string): string {
  if (!sourceModule || sourceModule === "M1") return "General goals";
  const m = getModule(sourceModule);
  return m ? `${m.id} — ${m.title}` : "General goals";
}
