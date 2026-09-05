import { useState } from "react";
import confetti from "canvas-confetti";
import { Award, Printer, Sparkles, Star, Edit3, Check, UserCheck } from "lucide-react";
import { images } from "@/data/book";
import type { Lang } from "@/lib/store";
import { useBook } from "@/lib/store";
import { isUrdu } from "./blocks";
import { playFanfare, playStars } from "@/lib/sound";

export function CertificateView({ lang }: { lang: Lang }) {
  const ur = isUrdu(lang);
  const studentName = useBook((s) => s.studentName);
  const setStudentName = useBook((s) => s.setStudentName);
  const earnedStars = useBook((s) => s.earnedStars);
  const setEarnedStars = useBook((s) => s.setEarnedStars);
  const [isEditingName, setIsEditingName] = useState(false);

  const triggerCelebration = () => {
    playFanfare();
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#B45309", "#166534", "#F59E0B", "#38BDF8", "#F43F5E"],
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full space-y-5" dir={ur ? "rtl" : "ltr"}>
      {/* Controls Bar for Kids / Teacher */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50/90 p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-700" />
          <span className="text-sm font-bold text-amber-950">
            {ur ? "سند کی ترتیبات (Certificate Customizer):" : "Certificate Customizer:"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Direct Name Input in settings bar */}
          <div className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 border border-amber-200 shadow-xs">
            <span className="text-xs font-semibold text-stone-700 whitespace-nowrap">
              {ur ? "طالب علم کا نام:" : "Student Name:"}
            </span>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder={ur ? "نام درج کریں..." : "Enter name..."}
              className="w-36 sm:w-44 rounded border border-amber-300 bg-amber-50/50 px-2 py-0.5 text-xs font-bold text-amber-950 focus:border-amber-600 focus:outline-none"
            />
          </div>

          {/* Star customizer */}
          <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 border border-amber-200 shadow-xs">
            <span className="text-xs font-semibold text-stone-700 whitespace-nowrap">
              {ur ? "ستارے:" : "Stars:"}
            </span>
            <input
              type="range"
              min={0}
              max={27}
              value={earnedStars}
              onChange={(e) => {
                const val = Number(e.target.value);
                setEarnedStars(val);
                playStars(1);
              }}
              className="h-2 w-20 sm:w-24 accent-amber-600 cursor-pointer"
            />
            <span className="text-xs font-bold text-amber-800">{earnedStars} / 27</span>
          </div>

          {/* Toggle In-Place Edit Mode */}
          <button
            type="button"
            onClick={() => setIsEditingName(!isEditingName)}
            className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-xs transition-colors cursor-pointer ${
              isEditingName
                ? "border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-700"
                : "border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
            }`}
          >
            {isEditingName ? <Check className="h-3.5 w-3.5" /> : <Edit3 className="h-3.5 w-3.5" />}
            {isEditingName
              ? ur
                ? "مکمل ہوا (Done)"
                : "Done Editing"
              : ur
                ? "سند پر نام لکھیں"
                : "Edit on Certificate"}
          </button>
        </div>
      </div>

      {/* Main Certificate Frame */}
      <div className="relative overflow-hidden rounded-3xl border-8 border-double border-[#C4A265] bg-[#FFFDF9] p-8 sm:p-12 shadow-2xl print:border-4 print:p-6 print:shadow-none">
        {/* Decorative corner embellishments */}
        <div className="pointer-events-none absolute top-3 left-3 h-12 w-12 border-t-2 border-l-2 border-amber-600/60" />
        <div className="pointer-events-none absolute top-3 right-3 h-12 w-12 border-t-2 border-r-2 border-amber-600/60" />
        <div className="pointer-events-none absolute bottom-3 left-3 h-12 w-12 border-b-2 border-l-2 border-amber-600/60" />
        <div className="pointer-events-none absolute bottom-3 right-3 h-12 w-12 border-b-2 border-r-2 border-amber-600/60" />

        {/* Certificate Content */}
        <div className="relative flex flex-col items-center text-center space-y-5">
          {/* Official Academy Seal Logo */}
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full border-2 border-amber-500 bg-amber-950/20 p-0.5 shadow-md shadow-amber-900/20 ring-2 ring-amber-300/50">
              <img
                src={images.logo}
                alt="Academy Emblem"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <span className="rounded-full bg-amber-600 px-4 py-1.5 font-display text-[0.65rem] tracking-[0.25em] font-bold text-white uppercase shadow-sm">
              Official Academy Certificate
            </span>
          </div>

          {/* Certificate Title */}
          <h2 className="font-display text-2xl font-extrabold tracking-wide text-amber-950 sm:text-4xl">
            CERTIFICATE OF ISLAMIC ETHICS & WORSHIP
          </h2>
          <p className="urdu text-lg font-bold text-emerald-800 -mt-2">
            سند برائے اخلاقیات و عبادات
          </p>

          {/* Bismillah Calligraphy */}
          <p className="arabic text-2xl font-bold text-amber-900 sm:text-3xl my-1">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <p className="font-display text-[0.75rem] tracking-[0.3em] font-bold text-stone-600 uppercase">
            International Learn Quran Academy Proudly Certifies That
          </p>

          {/* Student Name Display & Editable Input Section */}
          <div className="w-full max-w-lg py-2">
            {isEditingName ? (
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-full">
                  <input
                    type="text"
                    autoFocus
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setIsEditingName(false);
                    }}
                    placeholder={ur ? "طالب علم کا نام یہاں لکھیں" : "Enter Student Name Here"}
                    className="w-full rounded-xl border-3 border-amber-500 bg-amber-50/90 px-4 py-2.5 text-center text-2xl sm:text-3xl font-extrabold text-amber-950 shadow-inner focus:outline-none focus:ring-4 focus:ring-amber-300"
                  />
                  <button
                    type="button"
                    onClick={() => setIsEditingName(false)}
                    className="no-print absolute end-2 top-1/2 -translate-y-1/2 rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700 shadow-xs cursor-pointer"
                    title={ur ? "محفوظ کریں" : "Save Name"}
                  >
                    <Check className="h-5 w-5" />
                  </button>
                </div>
                <span className="no-print text-xs text-amber-800 font-semibold">
                  {ur
                    ? "⏎ کی بورڈ سے Enter دبائیں یا بٹن پر کلک کریں"
                    : "Press Enter or Click checkmark to save"}
                </span>
              </div>
            ) : (
              <div className="group relative flex flex-col items-center">
                <div
                  onClick={() => setIsEditingName(true)}
                  className="flex items-center justify-center gap-2 border-b-2 border-amber-700/60 px-4 pb-1 hover:border-amber-600 hover:bg-amber-100/40 rounded-t-lg transition-all cursor-pointer"
                  title={ur ? "نام تبدیل کرنے کے لیے کلک کریں" : "Click to edit student name"}
                >
                  <span className="font-display text-3xl sm:text-4xl font-black tracking-wider text-amber-950 drop-shadow-sm uppercase">
                    {studentName || (ur ? "طالب علم" : "TALIB-E-ILM")}
                  </span>
                  <span className="no-print inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[0.7rem] font-bold text-amber-800 opacity-70 group-hover:opacity-100 border border-amber-300 shadow-xs transition-opacity">
                    <Edit3 className="h-3 w-3" />
                    <span className="hidden sm:inline">{ur ? "نام بدلیں" : "Edit"}</span>
                  </span>
                </div>
                <p className="no-print mt-1 text-[0.68rem] text-stone-500 font-medium">
                  {ur
                    ? "💡 اپنا نام درج کرنے کے لیے اوپر نام پر کلک کریں"
                    : "💡 Click name to edit & customize your certificate"}
                </p>
              </div>
            )}
          </div>

          <p className="max-w-xl text-xs sm:text-sm font-medium leading-relaxed text-stone-700">
            {ur
              ? "نے اخلاقیات و عبادات، مستند احادیثِ نبویہ، صحابہ کرامؓ کے ایمان افروز واقعات اور تمام انٹرایکٹو تربیتی سوالات و مشقیں کامیابی سے مکمل کر لی ہیں۔"
              : "has successfully completed all lessons, authentic hadith reflections, Sahaba stories, and interactive assessments."}
          </p>

          {/* Earned Stars Pill */}
          <div className="flex items-center gap-2 rounded-full border-2 border-amber-400 bg-amber-50 px-6 py-2 shadow-sm">
            <Star className="h-5 w-5 fill-amber-500 text-amber-500 animate-pulse" />
            <span className="font-display text-sm font-bold tracking-wider text-amber-950 uppercase">
              Earned Stars: {earnedStars} of 27
            </span>
            <Star className="h-5 w-5 fill-amber-500 text-amber-500 animate-pulse" />
          </div>

          {/* Signatures & Seals */}
          <div className="mt-8 grid w-full grid-cols-3 items-center gap-4 border-t border-amber-300/80 pt-6 text-start">
            <div>
              <p className="urdu text-lg font-bold text-amber-950">شعبۂ تعلیم و تربیت</p>
              <p className="text-[0.7rem] font-semibold text-stone-500 tracking-wider uppercase">
                Academy Director
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="h-16 w-16 rounded-full border-2 border-amber-500/80 p-0.5 shadow-md ring-2 ring-amber-300/40">
                <img
                  src={images.logo}
                  alt="Verified Seal"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <span className="mt-1 font-display text-[0.6rem] tracking-wider text-amber-800 font-bold uppercase">
                Official Stamp
              </span>
            </div>

            <div className="text-end">
              <p className="font-display text-sm font-bold text-amber-950">ILQA-CERT-2026</p>
              <p className="text-[0.7rem] font-semibold text-stone-500 tracking-wider uppercase">
                Verified Date & Seal
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="no-print flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={triggerCelebration}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg hover:from-amber-700 hover:to-amber-600 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Sparkles className="h-4 w-4" />
          {ur ? "کامیابی کا جشن منائیں! 🎉" : "Celebrate Achievement! ★"}
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-xl border-2 border-stone-800 bg-white px-6 py-3 text-sm font-bold text-stone-900 shadow hover:bg-stone-50 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          {ur ? "سند پرنٹ کریں 🖨️" : "Print Certificate"}
        </button>
      </div>
    </div>
  );
}
