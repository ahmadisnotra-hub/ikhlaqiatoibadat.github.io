import { useState } from "react";
import type { Quiz as QuizType, Question } from "@/data/book";
import { strings } from "@/data/book";
import type { Lang } from "@/lib/store";
import { useBook } from "@/lib/store";
import { playCorrect, playWrong, playStars } from "@/lib/sound";
import { isUrdu, textClass } from "./blocks";

type Given = number | boolean | string | null;

function normalise(s: string) {
  return s
    .toLowerCase()
    .replace(/[.,!?'"’‘“”…]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(q: Question, given: Given, lang: Lang) {
  if (given === null || given === "") return false;
  if (q.type === "mcq") return given === q.answer;
  if (q.type === "tf") return given === q.answer;
  const expected = [normalise(q.answer.en), normalise(q.answer.ur)];
  return expected.includes(normalise(String(given)));
}

export function QuizView({ quiz, lang }: { quiz: QuizType; lang: Lang }) {
  const ur = isUrdu(lang);
  const tc = textClass(lang);
  const saveScore = useBook((s) => s.saveScore);
  const stored = useBook((s) => s.scores[quiz.id]);
  const [given, setGiven] = useState<Given[]>(() => quiz.questions.map(() => null));
  const [checked, setChecked] = useState(false);

  const correctCount = quiz.questions.filter((q, i) => isCorrect(q, given[i] ?? null, lang)).length;
  const total = quiz.questions.length;
  const ratio = correctCount / total;
  const stars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio > 0 ? 1 : 0;

  const set = (i: number, v: Given) => {
    setGiven((prev) => prev.map((p, idx) => (idx === i ? v : p)));
    if (checked) setChecked(false);
  };

  const check = () => {
    setChecked(true);
    saveScore(quiz.id, correctCount, total);
    if (correctCount === total) playCorrect();
    else if (correctCount === 0) playWrong();
    else playCorrect();
    playStars(stars);
  };

  const reset = () => {
    setGiven(quiz.questions.map(() => null));
    setChecked(false);
  };

  const state = (i: number) => {
    if (!checked) return "idle" as const;
    const q = quiz.questions[i];
    if (!q) return "idle" as const;
    return isCorrect(q, given[i] ?? null, lang) ? ("right" as const) : ("wrong" as const);
  };

  return (
    <div className={ur ? "text-right" : ""} dir={ur ? "rtl" : "ltr"}>
      <header className="mb-3 border-b-2 border-ink pb-2">
        <span className="font-display text-[0.62rem] tracking-[0.22em] uppercase">
          {strings.quiz[lang]}
        </span>
        <h2 className={`font-display text-lg font-semibold ${ur ? "urdu" : ""}`}>
          {quiz.title[lang]}
        </h2>
        {stored ? (
          <p className={`mt-1 text-[0.72rem] text-ink-soft ${ur ? "urdu" : ""}`}>
            {strings.score[lang]}: {stored.correct}/{stored.total} · {"★".repeat(stored.stars)}
            {"☆".repeat(3 - stored.stars)}
          </p>
        ) : null}
      </header>

      <ol className="space-y-3">
        {quiz.questions.map((q, i) => {
          const st = state(i);
          const frame =
            st === "right"
              ? "border-ink bg-secondary"
              : st === "wrong"
                ? "border-ink border-dashed animate-shake"
                : "border-rule";
          return (
            <li key={i} className={`border-2 px-3 py-2 ${frame}`}>
              <p className={`mb-2 font-medium ${tc}`}>
                <span className="font-display me-1">{i + 1}.</span>
                {q.q[lang]}
              </p>

              {q.type === "mcq" ? (
                <div className="grid gap-1">
                  {q.options.map((opt, oi) => {
                    const selected = given[i] === oi;
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => set(i, oi)}
                        className={`flex items-center gap-2 border px-2 py-1 text-start transition-colors ${
                          selected
                            ? "border-ink bg-ink text-paper"
                            : "border-rule hover:bg-secondary"
                        } ${tc}`}
                      >
                        <span
                          aria-hidden
                          className={`inline-block h-2.5 w-2.5 shrink-0 rotate-45 border ${
                            selected ? "border-paper bg-paper" : "border-ink"
                          }`}
                        />
                        {opt[lang]}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {q.type === "tf" ? (
                <div className="flex gap-2">
                  {[true, false].map((v) => (
                    <button
                      key={String(v)}
                      type="button"
                      onClick={() => set(i, v)}
                      className={`border px-3 py-1 transition-colors ${
                        given[i] === v
                          ? "border-ink bg-ink text-paper"
                          : "border-rule hover:bg-secondary"
                      } ${tc}`}
                    >
                      {v ? strings.true[lang] : strings.false[lang]}
                    </button>
                  ))}
                </div>
              ) : null}

              {q.type === "fill" ? (
                <input
                  value={typeof given[i] === "string" ? (given[i] as string) : ""}
                  onChange={(e) => set(i, e.target.value)}
                  placeholder={strings.typeHere[lang]}
                  className={`w-full border-b-2 border-ink bg-transparent px-1 py-1 outline-none ${tc}`}
                />
              ) : null}

              {checked && st === "wrong" ? (
                <p className={`mt-1 text-[0.72rem] text-ink-soft ${ur ? "urdu" : ""}`}>
                  {q.type === "fill"
                    ? `✔ ${q.answer[lang]}`
                    : q.type === "tf"
                      ? `✔ ${q.answer ? strings.true[lang] : strings.false[lang]}`
                      : `✔ ${q.options[q.answer]?.[lang] ?? ""}`}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-ink pt-3">
        <button
          type="button"
          onClick={check}
          className="border-2 border-ink bg-ink px-3 py-1.5 font-display text-[0.72rem] tracking-[0.18em] text-paper uppercase"
        >
          {strings.check[lang]}
        </button>
        <button
          type="button"
          onClick={reset}
          className="border-2 border-ink px-3 py-1.5 font-display text-[0.72rem] tracking-[0.18em] uppercase hover:bg-secondary"
        >
          {strings.retry[lang]}
        </button>
        {checked ? (
          <span className={`ms-auto text-sm ${ur ? "urdu" : "font-display"}`}>
            {strings.score[lang]}: {correctCount}/{total}
            <span className="animate-star-pop ms-2 inline-block text-base">
              {"★".repeat(stars)}
              {"☆".repeat(3 - stars)}
            </span>
          </span>
        ) : null}
      </div>
    </div>
  );
}
