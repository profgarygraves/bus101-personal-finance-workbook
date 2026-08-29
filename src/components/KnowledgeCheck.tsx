import { useState } from "react";
import type { QuizQuestion } from "../content/modules";
import { useWorkbook } from "../data/store";
import { useI18n } from "../i18n/i18n";
import { Button } from "./ui";
import { formatPercent } from "../lib/format";

export default function KnowledgeCheck({ moduleId, questions }: { moduleId: string; questions: QuizQuestion[] }) {
  const setModuleScore = useWorkbook((s) => s.setModuleScore);
  const t = useI18n((s) => s.t);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((_, i) => answers[i] !== undefined);
  const correct = questions.filter((q, i) => answers[i] === q.answerIndex).length;
  const score = questions.length ? correct / questions.length : 0;

  const submit = () => {
    setSubmitted(true);
    setModuleScore(moduleId, score);
  };

  return (
    <div className="space-y-5">
      {questions.map((q, i) => (
        <fieldset key={i} className="rounded-xl border border-slate-200 p-4">
          <legend className="px-1 text-sm font-semibold text-slate-800">
            {i + 1}. {q.q}
          </legend>
          <div className="mt-2 space-y-2">
            {q.options.map((opt, oi) => {
              const chosen = answers[i] === oi;
              const isAnswer = q.answerIndex === oi;
              const stateClass = submitted
                ? isAnswer
                  ? "border-emerald-400 bg-emerald-50"
                  : chosen
                    ? "border-rose-300 bg-rose-50"
                    : "border-slate-200"
                : chosen
                  ? "border-brand-400 bg-brand-50"
                  : "border-slate-200 hover:bg-slate-50";
              return (
                <label
                  key={oi}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${stateClass}`}
                >
                  <input
                    type="radio"
                    name={`q-${moduleId}-${i}`}
                    checked={chosen}
                    disabled={submitted}
                    onChange={() => setAnswers({ ...answers, [i]: oi })}
                  />
                  <span>{opt}</span>
                </label>
              );
            })}
          </div>
          {submitted && <p className="mt-2 text-xs text-slate-600">{q.explanation}</p>}
        </fieldset>
      ))}

      {!submitted ? (
        <Button onClick={submit} disabled={!allAnswered}>
          {t("quiz.check")}
        </Button>
      ) : (
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="font-bold text-slate-900">
            {t("quiz.scored")} {correct} / {questions.length} ({formatPercent(score)})
          </p>
          {score < 1 && (
            <Button
              variant="secondary"
              className="mt-2"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
              }}
            >
              {t("quiz.tryAgain")}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
