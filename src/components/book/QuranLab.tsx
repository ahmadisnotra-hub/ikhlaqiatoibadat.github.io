import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  BookOpen,
  Layers,
  Eraser,
  Volume2,
  Info,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { Lang } from "@/lib/store";
import { isUrdu, pickBi } from "./blocks";
import { playCorrect, playStars } from "@/lib/sound";

export type ArabicNumberItem = {
  ar: string;
  enDigit: string;
  nameAr: string;
  nameEn: string;
  wordEn: string;
  wordUr: string;
  meaningUr: string;
  fact?: { en: string; ur: string };
  category: "digits" | "teens" | "quranic";
};

export const arabicNumbersData: ArabicNumberItem[] = [
  {
    ar: "٠",
    enDigit: "0",
    nameAr: "صِفْر",
    nameEn: "Sifr",
    wordEn: "Zero",
    wordUr: "صفر",
    meaningUr: "صفر (۰)",
    category: "digits",
    fact: {
      en: "Arabic introduced zero to the world mathematics!",
      ur: "مسلمان سائنسدانوں نے صفر کا تصور دنیا کو دیا۔",
    },
  },
  {
    ar: "١",
    enDigit: "1",
    nameAr: "وَاحِد",
    nameEn: "Wahid",
    wordEn: "One",
    wordUr: "واحد / ایک",
    meaningUr: "ایک (۱)",
    category: "digits",
    fact: {
      en: "Allah is One (Wahid) with no partners.",
      ur: "اللہ ایک ہے، اس کا کوئی شریک نہیں۔",
    },
  },
  {
    ar: "٢",
    enDigit: "2",
    nameAr: "اِثْنَان",
    nameEn: "Ithnan",
    wordEn: "Two",
    wordUr: "اثنان / دو",
    meaningUr: "دو (۲)",
    category: "digits",
    fact: {
      en: "There are two Eids in Islam: Eid al-Fitr and Eid al-Adha.",
      ur: "اسلام میں دو عیدیں ہیں: عید الفطر اور عید الاضحیٰ۔",
    },
  },
  {
    ar: "٣",
    enDigit: "3",
    nameAr: "ثَلَاثَة",
    nameEn: "Thalathah",
    wordEn: "Three",
    wordUr: "ثلاثہ / تین",
    meaningUr: "تین (۳)",
    category: "digits",
    fact: {
      en: "We wash body parts 3 times in Wudu.",
      ur: "وضو میں اعضاء کو تین تین بار دھونا سنت ہے۔",
    },
  },
  {
    ar: "٤",
    enDigit: "4",
    nameAr: "أَرْبَعَة",
    nameEn: "Arba'ah",
    wordEn: "Four",
    wordUr: "اربعہ / چار",
    meaningUr: "چار (۴)",
    category: "digits",
    fact: {
      en: "There are 4 Sacred Months and 4 major heavenly Books.",
      ur: "چار حرمت والے مہینے اور چار بڑی آسمانی کتابیں ہیں۔",
    },
  },
  {
    ar: "٥",
    enDigit: "5",
    nameAr: "خَمْسَة",
    nameEn: "Khamsah",
    wordEn: "Five",
    wordUr: "خمسہ / پانچ",
    meaningUr: "پانچ (۵)",
    category: "digits",
    fact: { en: "Islam is built upon 5 Pillars!", ur: "اسلام کی بنیاد ۵ ارکان پر ہے۔" },
  },
  {
    ar: "٦",
    enDigit: "6",
    nameAr: "سِتَّة",
    nameEn: "Sittah",
    wordEn: "Six",
    wordUr: "ستہ / چھ",
    meaningUr: "چھ (۶)",
    category: "digits",
    fact: { en: "There are 6 Articles of Iman in Islam.", ur: "ایمان کے چھ بنیادی ارکان ہیں۔" },
  },
  {
    ar: "٧",
    enDigit: "7",
    nameAr: "سَبْعَة",
    nameEn: "Sab'ah",
    wordEn: "Seven",
    wordUr: "سبعہ / سات",
    meaningUr: "سات (۷)",
    category: "digits",
    fact: {
      en: "There are 7 Manzils in the Holy Quran and 7 circuits in Tawaf.",
      ur: "قرآن پاک میں ۷ منزلیں اور طواف کے ۷ چکر ہوتے ہیں۔",
    },
  },
  {
    ar: "٨",
    enDigit: "8",
    nameAr: "ثَمَانِيَة",
    nameEn: "Thamaniyah",
    wordEn: "Eight",
    wordUr: "ثمانیہ / آٹھ",
    meaningUr: "آٹھ (۸)",
    category: "digits",
    fact: {
      en: "Eight angels will bear the Throne on the Last Day.",
      ur: "روزِ قیامت آٹھ فرشتے عرش کو اٹھائیں گے۔",
    },
  },
  {
    ar: "٩",
    enDigit: "9",
    nameAr: "تِسْعَة",
    nameEn: "Tis'ah",
    wordEn: "Nine",
    wordUr: "تسعہ / نو",
    meaningUr: "نو (۹)",
    category: "digits",
    fact: {
      en: "The 9th month of Islamic calendar is the blessed Ramadan.",
      ur: "اسلامی سال کا نواں مہینہ مبارک رمضان ہے۔",
    },
  },
  {
    ar: "١٠",
    enDigit: "10",
    nameAr: "عَشَرَة",
    nameEn: "'Asharah",
    wordEn: "Ten",
    wordUr: "عشرہ / دس",
    meaningUr: "دس (۱۰)",
    category: "digits",
    fact: {
      en: "The first 10 days of Dhul-Hijjah are the most beloved days.",
      ur: "ذی الحجہ کے پہلے دس دن اللہ کے ہاں بہت محبوب ہیں۔",
    },
  },
  {
    ar: "١١",
    enDigit: "11",
    nameAr: "أَحَدَ عَشَرَ",
    nameEn: "Ahada 'Ashar",
    wordEn: "Eleven",
    wordUr: "گیارہ",
    meaningUr: "گیارہ (۱۱)",
    category: "teens",
  },
  {
    ar: "١٢",
    enDigit: "12",
    nameAr: "اِثْنَا عَشَرَ",
    nameEn: "Ithna 'Ashar",
    wordEn: "Twelve",
    wordUr: "بارہ",
    meaningUr: "بارہ (۱۲)",
    category: "teens",
    fact: {
      en: "12 Rabi' al-Awwal is the blessed birth date of Prophet Muhammad ﷺ.",
      ur: "۱۲ ربیع الاول نبی کریم ﷺ کی مبارک ولادت کا دن ہے۔",
    },
  },
  {
    ar: "١٣",
    enDigit: "13",
    nameAr: "ثَلَاثَةَ عَشَرَ",
    nameEn: "Thalathata 'Ashar",
    wordEn: "Thirteen",
    wordUr: "تیرہ",
    meaningUr: "تیرہ (۱۳)",
    category: "teens",
  },
  {
    ar: "١٤",
    enDigit: "14",
    nameAr: "أَرْبَعَةَ عَشَرَ",
    nameEn: "Arba'ata 'Ashar",
    wordEn: "Fourteen",
    wordUr: "چودہ",
    meaningUr: "چودہ (۱۴)",
    category: "teens",
  },
  {
    ar: "١٥",
    enDigit: "15",
    nameAr: "خَمْسَةَ عَشَرَ",
    nameEn: "Khamsata 'Ashar",
    wordEn: "Fifteen",
    wordUr: "پندرہ",
    meaningUr: "پندرہ (۱۵)",
    category: "teens",
  },
  {
    ar: "٢٠",
    enDigit: "20",
    nameAr: "عِشْرُونَ",
    nameEn: "'Ishrun",
    wordEn: "Twenty",
    wordUr: "بیس",
    meaningUr: "بیس (۲۰)",
    category: "teens",
  },
  {
    ar: "٣٠",
    enDigit: "30",
    nameAr: "ثَلَاثُونَ",
    nameEn: "Thalathun",
    wordEn: "Thirty",
    wordUr: "تیس",
    meaningUr: "تیس (۳۰)",
    category: "teens",
    fact: { en: "The Holy Quran has 30 Paras / Juz.", ur: "قرآن پاک میں ۳۰ پارے ہیں۔" },
  },
  {
    ar: "١٠٠",
    enDigit: "100",
    nameAr: "مِائَة",
    nameEn: "Mi'ah",
    wordEn: "One Hundred",
    wordUr: "سو",
    meaningUr: "ایک سو (۱۰۰)",
    category: "quranic",
  },
  {
    ar: "١١٤",
    enDigit: "114",
    nameAr: "مِائَةٌ وَأَرْبَعَةَ عَشَرَ",
    nameEn: "Mi'ah wa Arba'ata 'Ashar",
    wordEn: "One Hundred Fourteen",
    wordUr: "ایک سو چودہ",
    meaningUr: "۱۱۴ سورتیں",
    category: "quranic",
    fact: { en: "Total Surahs in the Holy Quran = 114.", ur: "قرآن پاک میں کل ۱۱۴ سورتیں ہیں۔" },
  },
  {
    ar: "٥٥٨",
    enDigit: "558",
    nameAr: "خَمْسُمِائَةٍ وَثَمَانِيَةٌ وَخَمْسُونَ",
    nameEn: "Khamsumi'ah wa Thamaniyah wa Khamsun",
    wordEn: "Five Hundred Fifty-Eight",
    wordUr: "پانچ سو اٹھاون",
    meaningUr: "۵۵۸ رکوع",
    category: "quranic",
    fact: { en: "Total Rukus in the Holy Quran = 558.", ur: "قرآن مجید میں کل ۵۵۸ رکوع ہیں۔" },
  },
  {
    ar: "١١٢٠",
    enDigit: "1120",
    nameAr: "أَلْفٌ وَمِائَةٌ وَعِشْرُونَ",
    nameEn: "Alf wa Mi'ah wa 'Ishrun",
    wordEn: "One Thousand One Hundred Twenty",
    wordUr: "گیارہ سو بیس",
    meaningUr: "۱۱۲۰",
    category: "quranic",
  },
  {
    ar: "٦٢٣٦",
    enDigit: "6236",
    nameAr: "سِتَّةُ آلَافٍ وَمِائَتَانِ وَسِتَّةٌ وَثَلَاثُونَ",
    nameEn: "Sittatu Alaf wa Mi'atan wa Sittah wa Thalathun",
    wordEn: "Six Thousand Two Hundred Thirty-Six",
    wordUr: "چھ ہزار دو سو چھتیس",
    meaningUr: "۶۲۳۶ آیات",
    category: "quranic",
    fact: {
      en: "Total Ayahs in the Holy Quran = 6236 (Kufic count).",
      ur: "قرآن مجید میں کل ۶۲۳۶ آیاتِ مبارکہ ہیں۔",
    },
  },
];

export function QuranLabView({ lang }: { lang: Lang }) {
  const ur = isUrdu(lang);
  const [activeTab, setActiveTab] = useState<"numbers" | "ruku" | "ayah" | "manzil">("numbers");
  const [category, setCategory] = useState<"all" | "digits" | "teens" | "quranic">("all");
  const [selectedNum, setSelectedNum] = useState<ArabicNumberItem>(arabicNumbersData[1]!);
  const [activeRukuPart, setActiveRukuPart] = useState<"top" | "mid" | "bot">("mid");

  // Tracing Canvas Slate
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawnCount, setDrawnCount] = useState(0);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setDrawnCount(0);
  };

  useEffect(() => {
    clearCanvas();
  }, [selectedNum]);

  const startDraw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? (e.touches[0]?.clientX ?? 0) : e.clientX;
    const clientY = "touches" in e ? (e.touches[0]?.clientY ?? 0) : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? (e.touches[0]?.clientX ?? 0) : e.clientX;
    const clientY = "touches" in e ? (e.touches[0]?.clientY ?? 0) : e.clientY;
    ctx.strokeStyle = "#B45309";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
    setDrawnCount((c) => c + 1);
  };

  const endDraw = () => {
    if (isDrawing && drawnCount > 15) {
      playCorrect();
    }
    setIsDrawing(false);
  };

  const filteredNumbers = arabicNumbersData.filter((item) => {
    if (category === "all") return true;
    return item.category === category;
  });

  return (
    <div className="w-full space-y-6" dir={ur ? "rtl" : "ltr"}>
      {/* Header Banner */}
      <div className="rounded-xl border-2 border-amber-500/40 bg-gradient-to-r from-amber-50 via-emerald-50 to-amber-50 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
              {ur ? "قرآنی رموز و عربی اعداد" : "Quran Structure & Arabic Numbers"}
            </span>
            <span className="text-xs font-semibold text-emerald-800">
              {ur ? "انٹرایکٹو تعلیمی ورکشاپ" : "Interactive Masterclass"}
            </span>
          </div>
          <p className="text-xs font-medium text-amber-900">
            {ur ? "پڑھیں، سمجھیں اور سلیٹ پر مشق کریں" : "Learn, Understand & Practice on Slate"}
          </p>
        </div>

        <h2
          className={`mt-2 text-2xl font-bold text-amber-950 sm:text-3xl ${ur ? "urdu" : "font-display"}`}
        >
          {ur
            ? "عربی ہندسے، رکوع کے ۳ اعداد، آیات کے نشانات اور ۷ منزلیں"
            : "Arabic Numbers, 3 Numbers of Ruku Sign, Ayah Markers & 7 Manzils"}
        </h2>

        {/* Tab Selector */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            {
              id: "numbers",
              label: ur ? "✍️ عربی گنتی و سلیٹ" : "✍️ Numbers & Tracing Slate",
              icon: Sparkles,
            },
            {
              id: "ruku",
              label: ur ? "🔍 رکوع کی شکل (ع) کا راز" : "🔍 Ruku Sign (ع) Anatomy",
              icon: BookOpen,
            },
            {
              id: "ayah",
              label: ur ? "📖 آیت کا نشان (۝) و رموزِ اوقاف" : "📖 Ayah Sign & Waqf Rules",
              icon: CheckCircle2,
            },
            {
              id: "manzil",
              label: ur ? "📚 قرآن کی ۷ منزلیں" : "📚 7 Manzils of Quran",
              icon: Layers,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id as typeof activeTab);
                playStars(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-amber-600 text-white shadow-md ring-2 ring-amber-300"
                  : "bg-white/80 text-amber-900 hover:bg-amber-100/70 border border-amber-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: NUMBERS & TRACING SLATE */}
      {activeTab === "numbers" && (
        <div className="space-y-4">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 rounded-lg bg-amber-50/80 p-2.5 border border-amber-200">
            <span className="text-xs font-bold text-amber-900 me-2">
              {ur ? "🏷️ زمرہ منتخب کریں:" : "🏷️ Category:"}
            </span>
            {[
              { id: "all", label: ur ? "تمام اعداد" : "All Numbers" },
              { id: "digits", label: ur ? "۰ تا ۱۰ (مفرد ہندسے)" : "0 to 10 (Digits)" },
              { id: "teens", label: ur ? "۱۱ تا ۳۰" : "11 to 30" },
              {
                id: "quranic",
                label: ur
                  ? "بڑے قرآنی اعداد (100, 114, 558, 6236)"
                  : "Big Quranic (100, 114, 558, 6236)",
              },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id as typeof category)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
                  category === cat.id
                    ? "bg-amber-700 text-white shadow-sm"
                    : "bg-white text-amber-900 hover:bg-amber-100 border border-amber-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Number Grid Pill selector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-950">
                {ur
                  ? "🔢 ہندسہ منتخب کریں (۱ سے ۱۰ تک مکمل مشق):"
                  : "🔢 Select Number (Practice 1 to 10):"}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredNumbers.findIndex((n) => n.ar === selectedNum.ar);
                    if (idx > 0) {
                      setSelectedNum(filteredNumbers[idx - 1]);
                      playCorrect();
                    }
                  }}
                  disabled={filteredNumbers.findIndex((n) => n.ar === selectedNum.ar) <= 0}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{ur ? "پچھلا" : "Prev"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = filteredNumbers.findIndex((n) => n.ar === selectedNum.ar);
                    if (idx >= 0 && idx < filteredNumbers.length - 1) {
                      setSelectedNum(filteredNumbers[idx + 1]);
                      playCorrect();
                    }
                  }}
                  disabled={
                    filteredNumbers.findIndex((n) => n.ar === selectedNum.ar) >=
                    filteredNumbers.length - 1
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>{ur ? "اگلا" : "Next"}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {filteredNumbers.map((item) => {
                const isSelected = selectedNum.ar === item.ar;
                return (
                  <button
                    key={item.ar}
                    type="button"
                    onClick={() => {
                      setSelectedNum(item);
                      playCorrect();
                    }}
                    className={`flex min-w-[3.4rem] flex-col items-center justify-center rounded-xl p-2 transition-all cursor-pointer ${
                      isSelected
                        ? "scale-105 bg-amber-600 text-white shadow-md ring-2 ring-amber-300"
                        : "bg-white text-stone-800 hover:bg-amber-50/90 border border-amber-200/80"
                    }`}
                  >
                    <span className="arabic text-xl font-bold">{item.ar}</span>
                    <span className="text-[0.65rem] font-bold opacity-80">{item.enDigit}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split View: Detail Card & Interactive Tracing Slate */}
          <div className="grid gap-4 md:grid-cols-2">
            {/* Left Card: Number Card */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-white to-amber-50/50 p-6 shadow-sm">
              <div className="text-center">
                <span className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-[0.7rem] font-bold tracking-widest text-amber-800 uppercase">
                  {ur ? "عربی ہندسہ و معنی" : "BASIC • ARABIC NUMBER"}
                </span>

                <div className="my-6">
                  <span className="arabic text-7xl font-bold text-amber-950 sm:text-8xl drop-shadow-sm">
                    {selectedNum.ar}
                  </span>
                  <p className="arabic mt-2 text-3xl font-bold text-emerald-800">
                    {selectedNum.nameAr}
                  </p>
                </div>
              </div>

              <div className="space-y-2 rounded-xl bg-white/90 p-4 border border-amber-200">
                <div className="flex justify-between border-b border-amber-100 pb-2 text-sm">
                  <span className="font-semibold text-stone-600">
                    {ur ? "انگریزی نام / عدد:" : "English / Word:"}
                  </span>
                  <span className="font-bold text-amber-900">
                    {selectedNum.enDigit} — {selectedNum.wordEn} ({selectedNum.nameEn})
                  </span>
                </div>
                <div className="flex justify-between border-b border-amber-100 pb-2 text-sm">
                  <span className="font-semibold text-stone-600">
                    {ur ? "اردو معنی:" : "Urdu Meaning:"}
                  </span>
                  <span className="urdu font-bold text-emerald-800">{selectedNum.meaningUr}</span>
                </div>
                {selectedNum.fact && (
                  <div className="mt-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-900 border border-emerald-200">
                    <span className="font-bold me-1">💡 {ur ? "معلوماتی نکتہ:" : "Fun Fact:"}</span>
                    {pickBi(selectedNum.fact, lang)}
                  </div>
                )}
              </div>
            </div>

            {/* Right Card: Interactive Slate for Kids */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-amber-400 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm font-bold text-amber-900">
                  <Sparkles className="h-4 w-4 text-amber-600" />
                  <span>
                    {ur ? "سلیٹ پر انگلی یا ماؤس سے لکھیں:" : "Practice tracing the number below:"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100 transition-colors"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  {ur ? "سلیٹ صاف کریں" : "Clear Slate"}
                </button>
              </div>

              {/* Tracing Canvas Area with Dotted Guide */}
              <div className="relative my-3 flex h-60 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/30">
                {/* Background Dotted Guideline */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-20">
                  <span className="arabic text-9xl font-bold text-amber-900">{selectedNum.ar}</span>
                </div>

                <canvas
                  ref={canvasRef}
                  width={340}
                  height={240}
                  onMouseDown={startDraw}
                  onMouseMove={draw}
                  onMouseUp={endDraw}
                  onMouseLeave={endDraw}
                  onTouchStart={startDraw}
                  onTouchMove={draw}
                  onTouchEnd={endDraw}
                  className="relative z-10 h-full w-full touch-none cursor-crosshair"
                />
              </div>

              <p className="text-center text-[0.75rem] font-medium text-stone-500">
                {ur
                  ? "✨ بچے انگلی سے اس سلیٹ پر بار بار لکھ کر عربی ہندسہ بنانا سیکھ سکتے ہیں۔"
                  : "✨ Kids can trace the number using finger or mouse to master Arabic writing."}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: RUKU SIGN (ع) ANATOMY */}
      {activeTab === "ruku" && (
        <div className="space-y-6 rounded-2xl border-2 border-emerald-300 bg-gradient-to-b from-emerald-50/40 via-white to-amber-50/30 p-6 shadow-sm">
          <div className="text-center">
            <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {ur ? "قرآنی حاشیے کی پہچان" : "QURANIC MARGIN MARKS"}
            </span>
            <h3
              className={`mt-2 text-2xl font-bold text-emerald-950 sm:text-3xl ${ur ? "urdu" : "font-display"}`}
            >
              {ur
                ? "رکوع کے نشان (ع) پر لکھے ۳ اعداد کا مکمل مطلب"
                : "Understanding the 3 Numbers in the Ruku Sign (ع)"}
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600">
              {ur
                ? "قرآن پاک میں رکوع کے نشان ’ع‘ کے اوپر، درمیان (پیٹ میں) اور نیچے تین مختلف اعداد لکھے ہوتے ہیں۔ نیچے دیے گئے حصوں پر کلک کر کے ان کا مطلب سمجھیں:"
                : "In printed Qurans, the Ruku letter 'Ain (ع) has three distinct numbers: Top, Middle (belly), and Bottom. Click each part below to learn its exact meaning:"}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-12 items-center">
            {/* Interactive Visual Graphic */}
            <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-6 shadow-inner">
              <div className="relative flex flex-col items-center py-4 select-none">
                {/* 1. TOP NUMBER */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveRukuPart("top");
                    playStars(1);
                  }}
                  className={`group relative z-20 flex h-12 w-14 items-center justify-center rounded-lg font-bold transition-all ${
                    activeRukuPart === "top"
                      ? "scale-110 bg-amber-600 text-white shadow-lg ring-4 ring-amber-300"
                      : "bg-white text-stone-800 hover:bg-amber-100 border-2 border-amber-400"
                  }`}
                >
                  <span className="arabic text-2xl">۱</span>
                  <span className="absolute -top-3 -right-2 rounded bg-red-500 px-1 text-[0.6rem] font-bold text-white">
                    {ur ? "اوپر" : "Top"}
                  </span>
                </button>

                {/* Connecting stem */}
                <div className="h-3 w-1 bg-stone-400" />

                {/* 2. MIDDLE RUKU SIGN 'ع' with number inside */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveRukuPart("mid");
                    playStars(1);
                  }}
                  className={`group relative z-10 flex h-28 w-24 flex-col items-center justify-center rounded-2xl font-bold transition-all ${
                    activeRukuPart === "mid"
                      ? "scale-110 bg-emerald-700 text-white shadow-xl ring-4 ring-emerald-300"
                      : "bg-white text-emerald-950 hover:bg-emerald-50 border-3 border-emerald-500"
                  }`}
                >
                  <div className="relative flex items-center justify-center">
                    <span className="arabic text-6xl leading-none font-bold">ع</span>
                    <span
                      className={`arabic absolute text-xl font-extrabold ${activeRukuPart === "mid" ? "text-amber-200" : "text-amber-700"}`}
                    >
                      ۵
                    </span>
                  </div>
                  <span className="absolute -left-2 top-2 rounded bg-emerald-600 px-1 text-[0.6rem] font-bold text-white">
                    {ur ? "درمیان" : "Mid"}
                  </span>
                </button>

                {/* Connecting stem */}
                <div className="h-3 w-1 bg-stone-400" />

                {/* 3. BOTTOM NUMBER */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveRukuPart("bot");
                    playStars(1);
                  }}
                  className={`group relative z-20 flex h-12 w-14 items-center justify-center rounded-lg font-bold transition-all ${
                    activeRukuPart === "bot"
                      ? "scale-110 bg-sky-700 text-white shadow-lg ring-4 ring-sky-300"
                      : "bg-white text-stone-800 hover:bg-sky-100 border-2 border-sky-400"
                  }`}
                >
                  <span className="arabic text-2xl">۳۰</span>
                  <span className="absolute -bottom-2 -right-2 rounded bg-sky-600 px-1 text-[0.6rem] font-bold text-white">
                    {ur ? "نیچے" : "Bot"}
                  </span>
                </button>
              </div>

              <p className="mt-3 text-center text-xs font-semibold text-stone-600">
                {ur
                  ? "👆 اوپر دی گئی مثال پر کلک کر کے تفصیل دیکھیں"
                  : "👆 Click each part above to see details"}
              </p>
            </div>

            {/* Explanation Details */}
            <div className="md:col-span-7 space-y-3">
              {/* Top explanation */}
              <div
                onClick={() => setActiveRukuPart("top")}
                className={`cursor-pointer rounded-xl p-4 transition-all border-2 ${
                  activeRukuPart === "top"
                    ? "border-amber-500 bg-amber-50 shadow-md ring-2 ring-amber-200"
                    : "border-stone-200 bg-white hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                    ۱
                  </span>
                  <h4 className={`font-bold text-amber-950 ${ur ? "urdu text-lg" : "text-base"}`}>
                    {ur
                      ? "اوپر والا عدد: سورت کا رکوع نمبر (Surah Ruku Number)"
                      : "1. Top Number: Ruku Number in Current Surah"}
                  </h4>
                </div>
                <p
                  className={`mt-1.5 text-xs sm:text-sm text-stone-700 ${ur ? "urdu leading-relaxed" : "leading-normal"}`}
                >
                  {ur
                    ? "یہ عدد بتاتا ہے کہ شروع ہونے والی سورت کا یہ کون سا رکوع ہے۔ مثلاً اگر اوپر ’۱‘ لکھا ہے تو اس کا مطلب ہے کہ یہ اس سورت کا پہلا (1st) رکوع ہے۔"
                    : "This number shows the Ruku count within the current Surah. For example, if '1' is written on top, it means this is the 1st Ruku of this specific Surah."}
                </p>
              </div>

              {/* Mid explanation */}
              <div
                onClick={() => setActiveRukuPart("mid")}
                className={`cursor-pointer rounded-xl p-4 transition-all border-2 ${
                  activeRukuPart === "mid"
                    ? "border-emerald-600 bg-emerald-50 shadow-md ring-2 ring-emerald-200"
                    : "border-stone-200 bg-white hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    ۲
                  </span>
                  <h4 className={`font-bold text-emerald-950 ${ur ? "urdu text-lg" : "text-base"}`}>
                    {ur
                      ? "درمیان (ع کے پیٹ) والا عدد: اس رکوع کی کل آیات (Ayahs in Ruku)"
                      : "2. Middle Number (Inside Ain): Total Ayahs in this Ruku"}
                  </h4>
                </div>
                <p
                  className={`mt-1.5 text-xs sm:text-sm text-stone-700 ${ur ? "urdu leading-relaxed" : "leading-normal"}`}
                >
                  {ur
                    ? "یہ عدد بتاتا ہے کہ اس خاص رکوع میں کل کتنی آیات شامل ہیں۔ مثلاً اگر ع کے پیٹ میں ’۵‘ لکھا ہے تو اس کا مطلب ہے کہ اس رکوع میں کل ۵ آیات ہیں۔"
                    : "This number shows exactly how many Ayahs (verses) are inside this specific Ruku. For example, '5' inside means this Ruku contains 5 Ayahs."}
                </p>
              </div>

              {/* Bot explanation */}
              <div
                onClick={() => setActiveRukuPart("bot")}
                className={`cursor-pointer rounded-xl p-4 transition-all border-2 ${
                  activeRukuPart === "bot"
                    ? "border-sky-600 bg-sky-50 shadow-md ring-2 ring-sky-200"
                    : "border-stone-200 bg-white hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                    ۳
                  </span>
                  <h4 className={`font-bold text-sky-950 ${ur ? "urdu text-lg" : "text-base"}`}>
                    {ur
                      ? "نیچے والا عدد: پارے کا مجموعی رکوع نمبر (Para / Juz Ruku Number)"
                      : "3. Bottom Number: Cumulative Ruku in the Para / Juz"}
                  </h4>
                </div>
                <p
                  className={`mt-1.5 text-xs sm:text-sm text-stone-700 ${ur ? "urdu leading-relaxed" : "leading-normal"}`}
                >
                  {ur
                    ? "یہ عدد بتاتا ہے کہ موجودہ پارے (Juz) کا شروع سے لے کر اب تک یہ کون سا مجموعی رکوع ہے۔ مثلاً اگر نیچے ’۳۰‘ لکھا ہے تو اس پارے کا یہ تیسواں رکوع ہے۔"
                    : "This number shows the total cumulative Ruku count from the start of the current Juz / Para. If '30' is at the bottom, it is the 30th Ruku of that Para."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AYAH MARKERS & WAQF SIGNS */}
      {activeTab === "ayah" && (
        <div className="space-y-6 rounded-2xl border-2 border-sky-300 bg-gradient-to-b from-sky-50/40 via-white to-emerald-50/30 p-6 shadow-sm">
          <div className="text-center">
            <span className="rounded-full bg-sky-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {ur ? "آیت کی علامت اور اوقاف" : "AYAH CIRCLE & STOPPING SIGNS"}
            </span>
            <h3
              className={`mt-2 text-2xl font-bold text-sky-950 sm:text-3xl ${ur ? "urdu" : "font-display"}`}
            >
              {ur
                ? "آیت کا گول دائرہ (۝) اور رموزِ اوقاف کے احکام"
                : "The Ayah Circle (۝) & Waqf Stop Signs in the Quran"}
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Ayah circle marker card */}
            <div className="rounded-xl border border-sky-200 bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <span className="arabic flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-3xl font-bold text-amber-900 border-2 border-amber-400">
                  ۝١
                </span>
                <div>
                  <h4 className={`font-bold text-stone-900 ${ur ? "urdu text-lg" : "text-base"}`}>
                    {ur ? "آیت کا نشان (دائرہ ۝)" : "The Ayah End Circle (۝)"}
                  </h4>
                  <p className="text-xs text-stone-500">
                    {ur ? "آیت کے اختتام کی علامت" : "Marker of a completed verse"}
                  </p>
                </div>
              </div>
              <p
                className={`text-xs sm:text-sm text-stone-700 ${ur ? "urdu leading-relaxed" : "leading-normal"}`}
              >
                {ur
                  ? "قرآن مجید میں جب ایک آیت مکمل ہوتی ہے تو اس کے آخر میں گول دائرہ (۝) آتا ہے اور اس کے اندر عربی میں آیت کا نمبر لکھا ہوتا ہے۔ یہ نمبر پچھلی مکمل ہونے والی آیت کا ہوتا ہے۔"
                  : "In the Quran, at the end of every completed verse (Ayah), a decorative circle (۝) appears containing the Ayah number in Arabic numerals. It indicates the verse that just finished."}
              </p>
            </div>

            {/* Waqf overview */}
            <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <span className="arabic flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-900 border-2 border-emerald-400">
                  مـ
                </span>
                <div>
                  <h4 className={`font-bold text-stone-900 ${ur ? "urdu text-lg" : "text-base"}`}>
                    {ur ? "رموزِ اوقاف (Waqf Signs)" : "Waqf / Stopping Symbols"}
                  </h4>
                  <p className="text-xs text-stone-500">
                    {ur
                      ? "تلاوت کے دوران کہاں رکنا ہے اور کہاں نہیں"
                      : "Rules of pausing and stopping in recitation"}
                  </p>
                </div>
              </div>
              <p
                className={`text-xs sm:text-sm text-stone-700 ${ur ? "urdu leading-relaxed" : "leading-normal"}`}
              >
                {ur
                  ? "رموزِ اوقاف تلاوت میں صحیح معنی سمجھنے کے لیے وضع کیے گئے ہیں تاکہ معانی میں غلطی نہ ہو۔"
                  : "Stopping signs are placed to guide readers on where to pause or continue so the profound meaning is preserved."}
              </p>
            </div>
          </div>

          {/* Table of Waqf Signs */}
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead className="bg-amber-100/70 text-amber-950 font-bold">
                <tr>
                  <th className="p-3 text-center">{ur ? "علامت" : "Symbol"}</th>
                  <th className="p-3">{ur ? "نام" : "Name"}</th>
                  <th className="p-3">{ur ? "حکم اور مطلب" : "Rule & Meaning"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {[
                  {
                    sym: "مـ",
                    name: ur ? "وقفِ لازم" : "Waqf Lazim (Mandatory)",
                    rule: ur
                      ? "یہاں رکنا ضروری ہے۔ نہ رکنے سے معنی بگڑ سکتا ہے۔"
                      : "Must stop here. Continuing may alter the meaning.",
                  },
                  {
                    sym: "ط",
                    name: ur ? "وقفِ مطلق" : "Waqf Mutlaq (Complete)",
                    rule: ur
                      ? "بات پوری ہو چکی ہے، رکنا بہتر اور مستحسن ہے۔"
                      : "Topic is complete; strongly recommended to pause.",
                  },
                  {
                    sym: "ج",
                    name: ur ? "وقفِ جائز" : "Waqf Ja'iz (Permissible)",
                    rule: ur
                      ? "رکنا اور ملانا دونوں جائز ہیں، رکنا بہتر ہے۔"
                      : "Permissible to pause or continue; pausing is preferred.",
                  },
                  {
                    sym: "ز",
                    name: ur ? "وقفِ مجوز" : "Waqf Mujawwaz",
                    rule: ur
                      ? "ملانا بہتر ہے، لیکن سانس ٹوٹنے پر رک سکتے ہیں۔"
                      : "Better to continue, but pausing is allowed.",
                  },
                  {
                    sym: "ص",
                    name: ur ? "وقفِ مرخص" : "Waqf Murakh-khas",
                    rule: ur
                      ? "آیت لمبی ہو تو سانس لینے کے لیے رکنے کی رخصت ہے۔"
                      : "Concession to pause for taking a breath on long verses.",
                  },
                  {
                    sym: "لا",
                    name: ur ? "لا تقف (نہیں رکنا)" : "La Waqf (Do Not Stop)",
                    rule: ur
                      ? "یہاں نہیں رکنا چاہیے؛ بات ادھوری رہ جاتی ہے۔"
                      : "Do not stop here if mid-sentence; meaning remains incomplete.",
                  },
                ].map((item, idx) => (
                  <tr key={idx} className="hover:bg-amber-50/50">
                    <td className="arabic p-3 text-center text-xl font-bold text-amber-800">
                      {item.sym}
                    </td>
                    <td className="p-3 font-semibold text-stone-900">{item.name}</td>
                    <td className={`p-3 text-stone-700 ${ur ? "urdu text-xs" : ""}`}>
                      {item.rule}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: 7 MANZILS OF THE QURAN */}
      {activeTab === "manzil" && (
        <div className="space-y-6 rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50/40 via-white to-emerald-50/30 p-6 shadow-sm">
          <div className="text-center">
            <span className="rounded-full bg-amber-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {ur ? "ہفتہ وار دورِ قرآن" : "WEEKLY QURAN RECITATION"}
            </span>
            <h3
              className={`mt-2 text-2xl font-bold text-amber-950 sm:text-3xl ${ur ? "urdu" : "font-display"}`}
            >
              {ur
                ? "قرآن مجید کی ۷ منزلیں — تعارف اور حکمت"
                : "The 7 Manzils of the Holy Quran — Purpose & Structure"}
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-xs sm:text-sm text-stone-600">
              {ur
                ? "منزل کا مقصد یہ ہے کہ ایک قاری روزانہ ایک منزل تلاوت کر کے ایک ہفتے (۷ دن) میں پورا قرآن مجید مکمل کر لے۔ صحابہ کرامؓ جمعہ سے جمعرات تک روزانہ ایک منزل پڑھتے تھے۔"
                : "The Holy Quran is divided into 7 Manzils so a reader can complete the entire Quran in one week (7 days) by reciting one Manzil each day."}
            </p>
          </div>

          {/* Mnemonic Badge */}
          <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 p-4 text-center">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest">
              {ur ? "منزلیں یاد رکھنے کا سنہری فارمولا" : "GOLDEN MNEMONIC FOR 7 MANZILS"}
            </span>
            <p className="arabic mt-1 text-3xl font-extrabold text-emerald-950">فَمِيْ بِشَوْقٍ</p>
            <p className="mt-1 text-xs font-semibold text-emerald-800">
              {ur
                ? "ف (فاتحہ)، م (مائدہ)، ی (یونس)، ب (بنی اسرائیل)، ش (شعراء)، و (والصافات)، ق (ق)"
                : "F (Fatihah), M (Ma'idah), Y (Yunus), B (Bani Isra'il), Sh (Shu'ara), W (Wa-Saffat), Q (Qaf)"}
            </p>
          </div>

          {/* 7 Manzils Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                num: "۱",
                enNum: "1",
                title: ur ? "پہلی منزل" : "1st Manzil",
                day: ur ? "جمعہ (Friday)" : "Friday",
                surahs: ur
                  ? "سورۃ الفاتحہ (١) تا سورۃ النساء (٤)"
                  : "Surah Al-Fatihah (1) to Surah An-Nisa (4)",
                count: ur ? "۴ سورتیں" : "4 Surahs",
              },
              {
                num: "۲",
                enNum: "2",
                title: ur ? "دوسری منزل" : "2nd Manzil",
                day: ur ? "ہفتہ (Saturday)" : "Saturday",
                surahs: ur
                  ? "سورۃ المائدہ (٥) تا سورۃ التوبہ (٩)"
                  : "Surah Al-Ma'idah (5) to Surah At-Tawbah (9)",
                count: ur ? "۵ سورتیں" : "5 Surahs",
              },
              {
                num: "۳",
                enNum: "3",
                title: ur ? "تیسری منزل" : "3rd Manzil",
                day: ur ? "اتوار (Sunday)" : "Sunday",
                surahs: ur
                  ? "سورۃ یونس (١٠) تا سورۃ النحل (١٦)"
                  : "Surah Yunus (10) to Surah An-Nahl (16)",
                count: ur ? "۷ سورتیں" : "7 Surahs",
              },
              {
                num: "۴",
                enNum: "4",
                title: ur ? "چوتھی منزل" : "4th Manzil",
                day: ur ? "پیر (Monday)" : "Monday",
                surahs: ur
                  ? "سورۃ بنی اسرائیل (١٧) تا سورۃ الفرقان (٢٥)"
                  : "Surah Al-Isra (17) to Surah Al-Furqan (25)",
                count: ur ? "۹ سورتیں" : "9 Surahs",
              },
              {
                num: "۵",
                enNum: "5",
                title: ur ? "پانچویں منزل" : "5th Manzil",
                day: ur ? "منگل (Tuesday)" : "Tuesday",
                surahs: ur
                  ? "سورۃ الشعراء (٢٦) تا سورۃ یٰس (٣٦)"
                  : "Surah Ash-Shu'ara (26) to Surah Ya-Sin (36)",
                count: ur ? "۱۱ سورتیں" : "11 Surahs",
              },
              {
                num: "۶",
                enNum: "6",
                title: ur ? "چھٹی منزل" : "6th Manzil",
                day: ur ? "بدھ (Wednesday)" : "Wednesday",
                surahs: ur
                  ? "سورۃ الصافات (٣٧) تا سورۃ الحجرات (٤٩)"
                  : "Surah As-Saffat (37) to Surah Al-Hujurat (49)",
                count: ur ? "۱۳ سورتیں" : "13 Surahs",
              },
              {
                num: "۷",
                enNum: "7",
                title: ur ? "ساتویں منزل" : "7th Manzil",
                day: ur ? "جمعرات (Thursday)" : "Thursday",
                surahs: ur
                  ? "سورۃ ق (٥٠) تا سورۃ الناس (١١٤)"
                  : "Surah Qaf (50) to Surah An-Nas (114)",
                count: ur ? "۶۵ سورتیں (مفصل)" : "65 Surahs (Mufassal)",
              },
            ].map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-200 bg-white p-4 shadow-sm hover:border-amber-400 hover:shadow-md transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="arabic flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-white">
                    {m.num}
                  </span>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[0.65rem] font-bold text-amber-900">
                    {m.day}
                  </span>
                </div>
                <h4 className={`font-bold text-stone-900 ${ur ? "urdu text-base" : "text-sm"}`}>
                  {m.title}
                </h4>
                <p className={`text-xs text-stone-600 ${ur ? "urdu" : ""}`}>{m.surahs}</p>
                <span className="inline-block text-[0.65rem] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {m.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
