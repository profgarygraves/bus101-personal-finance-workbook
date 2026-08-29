import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getModule, type CalculatorId } from "../content/modules";
import { unitTheme } from "../content/units";
import { useWorkbook } from "../data/store";
import { Card, Button, Pill, SectionTitle } from "../components/ui";
import AiActivity from "../components/AiActivity";
import KnowledgeCheck from "../components/KnowledgeCheck";
import Reflection from "../components/Reflection";
import Celebration from "../components/Celebration";
import CompanionGuide from "../components/CompanionGuide";
import GoalBuilder from "../calculators/GoalBuilder";
import GoalQuickAdd from "../calculators/GoalQuickAdd";
import MoneyPersonalityQuiz from "../calculators/MoneyPersonalityQuiz";
import CareerPlanner from "../calculators/CareerPlanner";
import TvmCalculator from "../calculators/TvmCalculator";
import NetWorthCalculator from "../calculators/NetWorthCalculator";
import BudgetBuilder from "../calculators/BudgetBuilder";
import DebtPayoffCalculator from "../calculators/DebtPayoffCalculator";
import CreditScoreSimulator from "../calculators/CreditScoreSimulator";
import SavingsSimulator from "../calculators/SavingsSimulator";
import InvestmentGrowthCalculator from "../calculators/InvestmentGrowthCalculator";
import LoanCalculator from "../calculators/LoanCalculator";
import RentVsBuyCalculator from "../calculators/RentVsBuyCalculator";
import RetirementCalculator from "../calculators/RetirementCalculator";
import FutureIncomeCalculator from "../calculators/FutureIncomeCalculator";
import TaxCalculator from "../calculators/TaxCalculator";
import InsuranceWorksheet from "../calculators/InsuranceWorksheet";

const CALCULATORS: Record<CalculatorId, (p: { moduleId: string }) => React.ReactNode> = {
  goals: GoalBuilder,
  goalAdd: GoalQuickAdd,
  moneyType: MoneyPersonalityQuiz,
  career: CareerPlanner,
  tvm: TvmCalculator,
  netWorth: NetWorthCalculator,
  budget: BudgetBuilder,
  debtPayoff: DebtPayoffCalculator,
  creditScore: CreditScoreSimulator,
  savings: SavingsSimulator,
  investment: InvestmentGrowthCalculator,
  loan: LoanCalculator,
  rentVsBuy: RentVsBuyCalculator,
  retirement: RetirementCalculator,
  futureIncome: FutureIncomeCalculator,
  tax: TaxCalculator,
  insurance: InsuranceWorksheet,
};

function Calculator({ id, moduleId }: { id: CalculatorId; moduleId: string }) {
  const Comp = CALCULATORS[id];
  return Comp ? <Comp moduleId={moduleId} /> : null;
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <Card>
      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
          {n}
        </span>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      </div>
      {children}
    </Card>
  );
}

export default function ModulePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const module = id ? getModule(id) : undefined;

  const progress = useWorkbook((s) => (id ? s.workbook.modules[id] : undefined));
  const completeModule = useWorkbook((s) => s.completeModule);
  const award = useWorkbook((s) => s.award);
  const zip = useWorkbook((s) => s.workbook.profile.zipCode);

  if (!module) {
    return (
      <Card>
        <p className="text-slate-700">Module not found.</p>
        <Link to="/" className="text-brand-700 underline">
          Back to dashboard
        </Link>
      </Card>
    );
  }

  const isComplete = progress?.status === "complete";
  const [celebrating, setCelebrating] = useState(false);

  const finish = () => {
    completeModule(module.id);
    award(`Completed ${module.id}: ${module.title}`);
    setCelebrating(true);
  };

  // M20 is a bonus module with a custom guide layout instead of the standard steps.
  const isCustom = module.id === "M20";
  // goalAdd renders in its own "Set a goal" step, not among the calculators.
  const hasGoalAdd = module.calculators.includes("goalAdd");
  const doCalcs = module.calculators.filter((c) => c !== "goalAdd");

  let step = 0;

  return (
    <div className="space-y-5">
      {celebrating && (
        <Celebration
          title="Module complete!"
          subtitle={`You added "${module.planBlock}" to your Financial Plan.`}
          onDone={() => navigate("/")}
        />
      )}
      <div>
        <Link to="/" className="text-sm font-semibold text-brand-700">
          ← Dashboard
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${unitTheme(module.unit).chip}`}>
            {module.unit}
          </span>
          <span className="text-sm font-bold text-slate-400">{module.id}</span>
          {isComplete && <Pill tone="green">✓ Complete</Pill>}
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">{module.title}</h1>
        <p className="mt-1 text-slate-600">{module.blurb}</p>
      </div>

      {isCustom && <CompanionGuide />}

      {!isCustom && (
      <>
      <Step n={++step} title="Learn">
        <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {module.objectives.map((o) => (
            <li key={o}>
              <span className="font-medium">Objective:</span> {o}
            </li>
          ))}
        </ul>
        <div className="space-y-3">
          {module.concepts.map((c, i) => (
            <p key={i} className="text-sm leading-relaxed text-slate-700">
              {c}
            </p>
          ))}
        </div>
      </Step>

      {doCalcs.length > 0 && (
        <Step n={++step} title="Do — interactive exercise">
          <div className="space-y-8">
            {doCalcs.map((c) => (
              <Calculator key={c} id={c} moduleId={module.id} />
            ))}
          </div>
        </Step>
      )}

      {hasGoalAdd && (
        <Step n={++step} title="Set a goal for this topic">
          <GoalQuickAdd moduleId={module.id} />
        </Step>
      )}

      <Step n={++step} title="Reflect">
        <p className="mb-4 text-sm text-slate-600">
          Take a moment to connect this topic to <em>your</em> life. Strong reflections note: what you learned, why
          it matters to you, and one thing you'll do differently. These notes are saved and appear in your Financial
          Plan — they're often the most personal, valuable part of it.
        </p>
        <Reflection moduleId={module.id} prompts={module.reflectionPrompts} />
      </Step>

      <Step n={++step} title="AI coach">
        <p className="mb-3 text-sm text-slate-600">
          Generate a personalized prompt, run it in your own AI tool, then paste the answer back to keep it with
          your work.
        </p>
        <AiActivity module={module} />
      </Step>

      <Step n={++step} title="Knowledge check">
        <KnowledgeCheck moduleId={module.id} questions={module.knowledgeCheck} />
      </Step>

      {module.resources && module.resources.length > 0 && (
        <Step n={++step} title="Resources">
          <p className="mb-3 text-sm text-slate-600">Trusted places to go next (opens in a new tab):</p>
          <ul className="space-y-3">
            {module.resources.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-semibold text-brand-700 underline underline-offset-2"
                >
                  {r.label} ↗
                </a>
                {r.local && zip?.trim() && (
                  <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">near {zip.trim()}</span>
                )}
                {r.note && <p className="text-sm text-slate-600">{r.note}</p>}
              </li>
            ))}
          </ul>
          {module.resources.some((r) => r.local) && !zip?.trim() && (
            <p className="mt-3 text-xs text-slate-500">
              💡 Add your ZIP code on the dashboard to tailor the location-based resources above.
            </p>
          )}
        </Step>
      )}
      </>
      )}

      <Card className="border-emerald-200 bg-emerald-50">
        <SectionTitle>Completion</SectionTitle>
        <p className="mb-3 text-sm text-slate-700">
          {isCustom
            ? "Mark this bonus module complete once you've set up your AI companion."
            : (<>Finishing this module adds <strong>{module.planBlock}</strong> to your Financial Plan portfolio.</>)}
        </p>
        <Button onClick={finish}>{isComplete ? "Mark complete again" : "Mark module complete"}</Button>
      </Card>
    </div>
  );
}
