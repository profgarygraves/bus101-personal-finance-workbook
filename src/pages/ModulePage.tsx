import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getLocalizedModule, type CalculatorId } from "../content/modules";
import { unitTheme, unitLabel } from "../content/units";
import { useI18n } from "../i18n/i18n";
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
import BondCalculator from "../calculators/BondCalculator";
import DtiCalculator from "../calculators/DtiCalculator";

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
  bond: BondCalculator,
  dti: DtiCalculator,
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
  const t = useI18n((s) => s.t);
  const lang = useI18n((s) => s.lang);
  const module = id ? getLocalizedModule(id, lang) : undefined;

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
          title={t("celebration.title")}
          subtitle={`${t("completion.adds")} "${module.planBlock}" ${t("completion.toPlan")}`}
          onDone={() => navigate("/")}
        />
      )}
      <div>
        <Link to="/" className="text-sm font-semibold text-brand-700">
          {t("back.dashboard")}
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${unitTheme(module.unit).chip}`}>
            {unitLabel(module.unit, lang)}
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
      <Step n={++step} title={t("step.learn")}>
        <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {module.objectives.map((o) => (
            <li key={o}>
              <span className="font-medium">{t("module.objective")}</span> {o}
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
        <Step n={++step} title={t("step.do")}>
          <div className="space-y-8">
            {doCalcs.map((c) => (
              <Calculator key={c} id={c} moduleId={module.id} />
            ))}
          </div>
        </Step>
      )}

      {hasGoalAdd && (
        <Step n={++step} title={t("step.goal")}>
          <GoalQuickAdd moduleId={module.id} />
        </Step>
      )}

      <Step n={++step} title={t("step.reflect")}>
        <p className="mb-4 text-sm text-slate-600">{t("reflect.guidance")}</p>
        <Reflection moduleId={module.id} prompts={module.reflectionPrompts} />
      </Step>

      <Step n={++step} title={t("step.ai")}>
        <p className="mb-3 text-sm text-slate-600">{t("ai.stepIntro")}</p>
        <AiActivity module={module} />
      </Step>

      <Step n={++step} title={t("step.check")}>
        <KnowledgeCheck moduleId={module.id} questions={module.knowledgeCheck} />
      </Step>

      {module.resources && module.resources.length > 0 && (
        <Step n={++step} title={t("step.resources")}>
          <p className="mb-3 text-sm text-slate-600">{t("resources.intro")}</p>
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
            <p className="mt-3 text-xs text-slate-500">{t("resources.zipTip")}</p>
          )}
        </Step>
      )}
      </>
      )}

      <Card className="border-emerald-200 bg-emerald-50">
        <SectionTitle>{t("step.completion")}</SectionTitle>
        <p className="mb-3 text-sm text-slate-700">
          {isCustom ? (
            t("completion.custom")
          ) : (
            <>
              {t("completion.adds")} <strong>{module.planBlock}</strong> {t("completion.toPlan")}
            </>
          )}
        </p>
        <Button onClick={finish}>{isComplete ? t("completion.again") : t("completion.mark")}</Button>
      </Card>
    </div>
  );
}
