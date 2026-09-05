import { useState, useMemo } from "react";
import { Search, Grid, List, Sparkles, Volume2, ArrowRight, ArrowLeft } from "lucide-react";
import type { Lang } from "@/lib/store";
import { isUrdu } from "./blocks";
import { arabicNumbers100, type ArabicNumberEntry } from "@/data/arabicNumbers100";
import { playCorrect } from "@/lib/sound";

export function ArabicCounting100({ lang }: { lang: Lang }) {
  const ur = isUrdu(lang);
  const [selectedGroup, setSelectedGroup] = useState<number | "all" | "decades">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [activeNumber, setActiveNumber] = useState<ArabicNumberEntry>(arabicNumbers100[0]);

  const groups = [
    { id: "all", label: ur ? "مکمل ۱ تا ۱۰۰" : "All 1–100" },
    { id: 10, label: ur ? "۱ تا ۱۰" : "1–10" },
    { id: 20, label: ur ? "۱۱ تا ۲۰" : "11–20" },
    { id: 30, label: ur ? "۲۱ تا ۳۰" : "21–30" },
    { id: 40, label: ur ? "۳۱ تا ۴۰" : "31–40" },
    { id: 50, label: ur ? "۴۱ تا ۵۰" : "41–50" },
    { id: 60, label: ur ? "۵۱ تا ۶۰" : "51–60" },
    { id: 70, label: ur ? "۶۱ تا ۷۰" : "61–70" },
    { id: 80, label: ur ? "۷۱ تا ۸۰" : "71–80" },
    { id: 90, label: ur ? "۸۱ تا ۹۰" : "81–90" },
    { id: 100, label: ur ? "۹۱ تا ۱۰۰" : "91–100" },
    { id: "decades", label: ur ? "دہائیاں (10, 20.. 100)" : "Decades (10, 20.. 100)" },
  ];

  const filteredNumbers = useMemo(() => {
    return arabicNumbers100.filter((item) => {
      // Group filter
      if (selectedGroup === "decades") {
        if (item.num % 10 !== 0) return false;
      } else if (selectedGroup !== "all") {
        if (item.decadeGroup !== selectedGroup) return false;
      }

      // Search query
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        item.num.toString().includes(q) ||
        item.arDigit.includes(q) ||
        item.arName.toLowerCase().includes(q) ||
        item.enName.toLowerCase().includes(q) ||
        item.wordEn.toLowerCase().includes(q) ||
        item.wordUr.includes(q)
      );
    });
  }, [selectedGroup, searchQuery]);

  const speakArabic = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ar-SA";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSelectNumber = (item: ArabicNumberEntry) => {
    setActiveNumber(item);
    playCorrect();
    speakArabic(item.arName);
  };

  return (
    <div
      className="my-5 rounded-2xl border-2 border-amber-400 bg-amber-50/50 p-3 sm:p-5 shadow-sm"
      dir={ur ? "rtl" : "ltr"}
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-600 text-white shadow-xs font-bold text-base">
            ١٠٠
          </span>
          <div>
            <h4
              className={`text-base sm:text-lg font-bold text-amber-950 ${ur ? "urdu" : "font-display"}`}
            >
              {ur ? "عربی گنتی ماسٹر چارٹ (۱ سے ۱۰۰ تک)" : "Arabic Numbers Master Chart (1 to 100)"}
            </h4>
            <p className="text-[0.72rem] text-amber-800">
              {ur
                ? "کسی بھی ہندسے پر کلک کر کے اس کا عربی تلفظ، انگریزی و اردو نام دیکھیں"
                : "Click any number to view its Arabic vocalization, English & Urdu meaning"}
            </p>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 rounded-lg border border-amber-300 bg-white p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-amber-900 hover:bg-amber-100"
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            <span>{ur ? "گرڈ ویو" : "Grid"}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "table"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-amber-900 hover:bg-amber-100"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>{ur ? "فہرست ویو" : "Table"}</span>
          </button>
        </div>
      </div>

      {/* Featured Active Inspector Card */}
      {activeNumber && (
        <div className="my-4 rounded-xl border border-amber-300 bg-linear-to-r from-amber-100/90 via-white to-amber-50 p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-500 bg-amber-600 text-white shadow-md">
                <span className="arabic text-3xl sm:text-4xl font-black">
                  {activeNumber.arDigit}
                </span>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs font-bold text-amber-900">
                    #{activeNumber.num}
                  </span>
                  <span className="text-xs text-stone-500 font-semibold">
                    {ur ? "عربی ہندسہ" : "Arabic Numeral"}
                  </span>
                </div>
                <h5 className="arabic text-xl sm:text-2xl font-bold text-amber-950" dir="rtl">
                  {activeNumber.arName}
                </h5>
                <p className="text-xs sm:text-sm font-semibold text-amber-800">
                  {activeNumber.enName} • {activeNumber.wordEn} •{" "}
                  <span className="font-bold text-emerald-800">{activeNumber.wordUr}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakArabic(activeNumber.arName)}
                className="flex items-center gap-1.5 rounded-xl border border-amber-400 bg-white px-3.5 py-2 text-xs font-bold text-amber-900 shadow-xs hover:bg-amber-100 transition-all cursor-pointer"
                title={ur ? "عربی تلفظ سنیں" : "Listen to Arabic pronunciation"}
              >
                <Volume2 className="h-4 w-4 text-amber-700" />
                <span>{ur ? "تلفظ سنیں" : "Listen"}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={activeNumber.num <= 1}
                  onClick={() => {
                    const prev = arabicNumbers100.find((n) => n.num === activeNumber.num - 1);
                    if (prev) handleSelectNumber(prev);
                  }}
                  className="rounded-lg border border-amber-300 bg-white p-2 text-amber-900 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  title={ur ? "پچھلا نمبر" : "Previous"}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={activeNumber.num >= 100}
                  onClick={() => {
                    const next = arabicNumbers100.find((n) => n.num === activeNumber.num + 1);
                    if (next) handleSelectNumber(next);
                  }}
                  className="rounded-lg border border-amber-300 bg-white p-2 text-amber-900 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  title={ur ? "اگلا نمبر" : "Next"}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter / Category Selector */}
      <div className="mb-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Search Box */}
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-amber-700" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                ur ? "نمبر تلاش کریں (1..100 یا نام)..." : "Search number (1..100 or name)..."
              }
              className="w-full rounded-lg border border-amber-300 bg-white py-1.5 ps-8 pe-3 text-xs font-medium text-stone-800 focus:border-amber-600 focus:outline-none"
            />
          </div>

          <span className="text-[0.72rem] font-bold text-amber-900">
            {ur
              ? `دکھائے جا رہے ہیں: ${filteredNumbers.length} / 100 اعداد`
              : `Showing ${filteredNumbers.length} / 100 numbers`}
          </span>
        </div>

        {/* Decade Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1 overflow-x-auto pb-1">
          {groups.map((grp) => (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedGroup(grp.id as typeof selectedGroup)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedGroup === grp.id
                  ? "bg-amber-700 text-white shadow-xs ring-1 ring-amber-400"
                  : "bg-white text-stone-700 hover:bg-amber-100/70 border border-amber-200"
              }`}
            >
              {grp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Mode */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-2 max-h-[460px] overflow-y-auto p-1 pr-2">
          {filteredNumbers.map((item) => {
            const isSelected = activeNumber.num === item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => handleSelectNumber(item)}
                className={`flex flex-col items-center justify-center rounded-xl p-2 transition-all cursor-pointer ${
                  isSelected
                    ? "scale-105 bg-amber-600 text-white shadow-md ring-2 ring-amber-300 z-10"
                    : "bg-white text-stone-800 hover:bg-amber-100/80 border border-amber-200/90 shadow-2xs hover:scale-102"
                }`}
              >
                <span
                  className={`arabic text-xl sm:text-2xl font-bold ${isSelected ? "text-white" : "text-amber-950"}`}
                >
                  {item.arDigit}
                </span>
                <span
                  className={`text-[0.68rem] font-black ${
                    isSelected ? "text-amber-100" : "text-stone-500"
                  }`}
                >
                  {item.num}
                </span>
                <span
                  className={`text-[0.62rem] truncate w-full text-center mt-0.5 ${
                    isSelected ? "text-amber-200 font-semibold" : "text-stone-600"
                  }`}
                >
                  {ur ? item.wordUr : item.wordEn}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        /* Table Mode */
        <div className="max-h-[460px] overflow-y-auto overflow-x-auto rounded-xl border border-amber-300 bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 bg-amber-100 text-amber-950 font-bold border-b border-amber-300 z-10">
              <tr>
                <th className="px-3 py-2 text-center">{ur ? "عربی ہندسہ" : "Arabic Digit"}</th>
                <th className="px-3 py-2 text-center">{ur ? "انگریزی ہندسہ" : "English Digit"}</th>
                <th className="px-3 py-2">{ur ? "عربی نام مع اعراب" : "Arabic Name"}</th>
                <th className="px-3 py-2">{ur ? "انگریزی لفظ" : "English Word"}</th>
                <th className="px-3 py-2">{ur ? "اردو گنتی" : "Urdu Word"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-100">
              {filteredNumbers.map((item) => {
                const isSelected = activeNumber.num === item.num;
                return (
                  <tr
                    key={item.num}
                    onClick={() => handleSelectNumber(item)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? "bg-amber-100/80 font-bold" : "hover:bg-amber-50/70"
                    }`}
                  >
                    <td className="arabic px-3 py-1.5 text-center text-lg font-bold text-amber-900">
                      {item.arDigit}
                    </td>
                    <td className="px-3 py-1.5 text-center font-bold text-stone-700">{item.num}</td>
                    <td
                      className="arabic px-3 py-1.5 text-base font-semibold text-emerald-950"
                      dir="rtl"
                    >
                      {item.arName}
                    </td>
                    <td className="px-3 py-1.5 font-medium text-stone-800">{item.wordEn}</td>
                    <td className="px-3 py-1.5 font-semibold text-amber-950">{item.wordUr}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
