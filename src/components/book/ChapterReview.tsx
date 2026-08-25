import { useState } from "react";
import confetti from "canvas-confetti";
import {
  CheckCircle,
  HelpCircle,
  Sparkles,
  Star,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Trophy,
} from "lucide-react";
import type { Lang } from "@/lib/store";
import { isUrdu, pickBi } from "./blocks";
import { playCorrect, playWrong, playFanfare, playStars } from "@/lib/sound";

export type McqItem = {
  q: { en: string; ur: string };
  options: { en: string; ur: string }[];
  answer: number;
  explanation?: { en: string; ur: string };
};

export type OpenQuestionItem = {
  q: { en: string; ur: string };
  answer: { en: string; ur: string };
  hint?: { en: string; ur: string };
};

export type ChapterReviewData = {
  chapterId: string;
  chapterTitle: { en: string; ur: string };
  mcqs: McqItem[];
  questions: OpenQuestionItem[];
};

export function ChapterReviewView({ data, lang }: { data: ChapterReviewData; lang: Lang }) {
  const ur = isUrdu(lang);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});

  const handleSelect = (qIdx: number, optIdx: number) => {
    const isAlreadySelected = selectedAnswers[qIdx] !== undefined;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    const isRight = optIdx === data.mcqs[qIdx]?.answer;
    if (isRight) {
      playCorrect();
      // Check if all 10 correct
      const newSelections = { ...selectedAnswers, [qIdx]: optIdx };
      const allCorrect = data.mcqs.every((m, i) => newSelections[i] === m.answer);
      if (allCorrect) {
        playFanfare();
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#166534", "#B45309", "#F59E0B", "#10B981"],
        });
      }
    } else {
      playWrong();
    }
  };

  const toggleReveal = (idx: number) => {
    setRevealedAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }));
    playStars(1);
  };

  const resetAll = () => {
    setSelectedAnswers({});
    setRevealedAnswers({});
  };

  const correctCount = data.mcqs.filter((m, i) => selectedAnswers[i] === m.answer).length;
  const isComplete = Object.keys(selectedAnswers).length === data.mcqs.length;

  return (
    <div
      className="w-full space-y-8 rounded-3xl border-2 border-amber-300 bg-gradient-to-b from-amber-50/40 via-white to-emerald-50/30 p-6 sm:p-8 shadow-sm"
      dir={ur ? "rtl" : "ltr"}
    >
      {/* Header Banner */}
      <div className="text-center space-y-2 border-b-2 border-amber-200 pb-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
          <Trophy className="h-4 w-4" />
          <span>{ur ? "جامع تربیتی جائزہ و امتحان" : "Mega Chapter Assessment"}</span>
        </div>
        <h2
          className={`text-2xl font-bold text-amber-950 sm:text-3xl ${ur ? "urdu" : "font-display"}`}
        >
          {ur ? `مکمل جائزہ: ${data.chapterTitle.ur}` : `Review: ${data.chapterTitle.en}`}
        </h2>
        <p className="text-xs sm:text-sm text-stone-600">
          {ur
            ? "۱۰ کثیر الانتخابی سوالات (MCQs) اور ۱۰ فکری و تربیتی سوالات — بچے خود حل کر کے ستارے کمائیں!"
            : "10 Interactive MCQs + 10 Thought & Reflection Questions to master the chapter!"}
        </p>

        {/* Score Pill */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-bold text-emerald-900 border border-emerald-300">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            <span>{ur ? `صحیح جوابات: ${correctCount} / 10` : `Score: ${correctCount} / 10`}</span>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            {ur ? "دوبارہ حل کریں" : "Reset Quiz"}
          </button>
        </div>

        {/* Congratulatory message when all 10 correct */}
        {correctCount === 10 && (
          <div className="animate-star-pop rounded-xl border-2 border-emerald-500 bg-emerald-50 p-3 text-center text-emerald-900 shadow-sm mt-3">
            <p className="text-sm font-bold flex items-center justify-center gap-1.5">
              <Sparkles className="h-5 w-5 text-amber-500" />
              {ur
                ? "ماشاء اللہ! آپ نے تمام ۱۰ سوالات کے درست جوابات دیے ہیں! شاندار کامیابی! 🎉"
                : "MashaAllah! You answered all 10 MCQs correctly! Outstanding! 🎉"}
            </p>
          </div>
        )}
      </div>

      {/* SECTION 1: 10 MCQS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-amber-200 pb-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
            A
          </span>
          <h3 className={`text-xl font-bold text-amber-950 ${ur ? "urdu" : "font-display"}`}>
            {ur
              ? "حصہ اول: ۱۰ کثیر الانتخابی سوالات (10 MCQs)"
              : "Part 1: 10 Multiple Choice Questions"}
          </h3>
        </div>

        <div className="space-y-4">
          {data.mcqs.map((mcq, qIdx) => {
            const chosen = selectedAnswers[qIdx];
            const isAnswered = chosen !== undefined;
            const isRight = chosen === mcq.answer;

            return (
              <div
                key={qIdx}
                className={`rounded-2xl border-2 p-4 sm:p-5 transition-all ${
                  isAnswered
                    ? isRight
                      ? "border-emerald-400 bg-emerald-50/50 shadow-sm"
                      : "border-red-300 bg-red-50/30"
                    : "border-amber-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className={`font-bold text-stone-900 ${ur ? "urdu text-lg" : "text-base"}`}>
                    <span className="text-amber-700 me-2">{qIdx + 1}.</span>
                    {pickBi(mcq.q, lang)}
                  </p>
                  {isAnswered && (
                    <span className="shrink-0">
                      {isRight ? (
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                      ) : (
                        <HelpCircle className="h-5 w-5 text-red-500" />
                      )}
                    </span>
                  )}
                </div>

                {/* Options Grid */}
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {mcq.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isTheCorrectAnswer = optIdx === mcq.answer;

                    let btnClass = "border-stone-200 bg-white text-stone-800 hover:bg-amber-50/60";
                    if (isAnswered) {
                      if (isTheCorrectAnswer) {
                        btnClass =
                          "border-emerald-500 bg-emerald-100/90 text-emerald-950 font-bold ring-2 ring-emerald-300 shadow-sm";
                      } else if (isSelected && !isTheCorrectAnswer) {
                        btnClass = "border-red-400 bg-red-100 text-red-950";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelect(qIdx, optIdx)}
                        className={`flex items-center gap-2.5 rounded-xl border-2 p-3 text-start transition-all ${btnClass}`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-bold ${
                            isAnswered && isTheCorrectAnswer
                              ? "bg-emerald-600 text-white"
                              : isSelected
                                ? "bg-stone-800 text-white"
                                : "bg-stone-100 text-stone-700 border border-stone-300"
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className={`text-xs sm:text-sm ${ur ? "urdu" : ""}`}>
                          {pickBi(opt, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Explanation on Answer */}
                {isAnswered && mcq.explanation && (
                  <p
                    className={`mt-2.5 rounded-lg bg-white/80 p-2 text-xs text-stone-600 border border-stone-200 ${ur ? "urdu" : ""}`}
                  >
                    💡 <span className="font-bold">{ur ? "وضاحت:" : "Explanation:"}</span>{" "}
                    {pickBi(mcq.explanation, lang)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: 10 THOUGHT & REFLECTION QUESTIONS */}
      <div className="space-y-4 pt-4 border-t-2 border-amber-200">
        <div className="flex items-center gap-2 border-b border-amber-200 pb-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
            B
          </span>
          <h3 className={`text-xl font-bold text-emerald-950 ${ur ? "urdu" : "font-display"}`}>
            {ur
              ? "حصہ دوم: ۱۰ فکری و تربیتی سوالات (10 Reflection Questions)"
              : "Part 2: 10 Reflection & Knowledge Questions"}
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {data.questions.map((item, idx) => {
            const isOpen = revealedAnswers[idx];
            return (
              <div
                key={idx}
                className="rounded-2xl border-2 border-stone-200 bg-white p-4 shadow-sm hover:border-amber-300 transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className={`font-bold text-stone-900 ${ur ? "urdu text-base" : "text-sm"}`}>
                    <span className="text-emerald-700 me-2">Q{idx + 1}.</span>
                    {pickBi(item.q, lang)}
                  </p>
                </div>

                {item.hint && (
                  <p className="text-[0.7rem] text-stone-500 italic">
                    🔍 {ur ? "اشارہ:" : "Hint:"} {pickBi(item.hint, lang)}
                  </p>
                )}

                {/* Reveal Answer Button */}
                <button
                  type="button"
                  onClick={() => toggleReveal(idx)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-colors"
                >
                  {isOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                  {isOpen
                    ? ur
                      ? "جواب چھپائیں"
                      : "Hide Answer"
                    : ur
                      ? "صحیح جواب دیکھیں"
                      : "Reveal Answer"}
                </button>

                {/* Answer Content */}
                {isOpen && (
                  <div className="animate-in fade-in-50 rounded-xl bg-emerald-50 p-3 border border-emerald-200">
                    <p
                      className={`text-xs sm:text-sm font-semibold text-emerald-950 ${ur ? "urdu leading-relaxed" : ""}`}
                    >
                      ✨ <span className="font-bold">{ur ? "ماڈل جواب:" : "Model Answer:"}</span>{" "}
                      {pickBi(item.answer, lang)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
