import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  Star,
  X,
  ZoomIn,
  ZoomOut,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Sparkles,
  Award,
  ArrowUp,
  Layers,
  FileText,
  Printer,
  ChevronDown,
  GraduationCap,
  SlidersHorizontal,
  Pencil,
  Highlighter,
  Eraser,
  Trash2,
  Palette,
  Check,
} from "lucide-react";
import { chapters, pages, strings, topicPageIndex, images } from "@/data/book";
import { useBook } from "@/lib/store";
import { PageView } from "./pages";
import { isUrdu } from "./blocks";
import { playFlip, playStars } from "@/lib/sound";
import { DraggableRestorePills } from "./DraggableRestorePills";
import { PdfDownloadModal } from "./PdfDownloadModal";

const FlipBook = lazy(() => import("./FlipBook"));

const ui = {
  contents: { en: "Table of Contents", ur: "فہرستِ مضامین" },
  prev: { en: "Previous", ur: "پچھلا صفحہ" },
  next: { en: "Next", ur: "اگلا صفحہ" },
  pdf: { en: "Download PDF", ur: "پی ڈی ایف ڈاؤن لوڈ کریں" },
  print: { en: "Print", ur: "پرنٹ کریں" },
  full: { en: "Full Screen", ur: "پوری اسکرین" },
  zoomIn: { en: "Zoom In", ur: "بڑا کریں" },
  zoomOut: { en: "Zoom Out", ur: "چھوٹا کریں" },
  resetZoom: { en: "Reset", ur: "نارمل سائز" },
  loading: { en: "Preparing the book…", ur: "کتاب تیار ہو رہی ہے…" },
  hint: {
    en: "Scroll down to read like an authentic PDF book, or switch to FlipBook mode.",
    ur: "کتاب کو پی ڈی ایف کی طرح اوپر سے نیچے آسانی سے پڑھتے جائیں، یا پلٹنے والا موڈ منتخب کریں۔",
  },
  progress: { en: "Your Stars", ur: "آپ کے حاصل کردہ ستارے" },
  jumpTo: { en: "Jump to Topic / Page:", ur: "موضوع یا صفحہ منتخب کریں:" },
  readingMode: { en: "Mode:", ur: "طرزِ مطالعہ:" },
  scrollMode: { en: "PDF Scroll", ur: "📜 کتابی پی ڈی ایف (Scroll)" },
  flipMode: { en: "3D FlipBook", ur: "📖 پلٹنے والی کتاب (Flip)" },
  singleMode: { en: "Single Page", ur: "📄 واحد صفحہ (Single)" },
  hideTop: { en: "Hide Toolbar", ur: "ٹول بار چھپائیں" },
  showTop: { en: "Show Toolbar", ur: "ٹول بار دکھائیں" },
  hideJump: { en: "Hide Jump Bar", ur: "جمپ بار چھپائیں" },
  showJump: { en: "Show Jump Bar", ur: "جمپ بار دکھائیں" },
  certificate: { en: "Certificate", ur: "سندِ فراغت" },
  quranLab: { en: "Quran Lab & Slate", ur: "قرآن لیب و سلیٹ" },
  goToPage: { en: "Go to Page", ur: "صفحہ پر جائیں" },
  backToTop: { en: "Back to Top", ur: "اوپر جائیں" },
  academyName: { en: "International Learn Quran Academy", ur: "انٹرنیشنل لرن قرآن اکیڈمی" },
  pencil: { en: "Pencil", ur: "پنسل" },
  highlighter: { en: "Highlighter", ur: "ہائی لائٹر" },
  eraser: { en: "Eraser", ur: "ربڑ" },
  clearDrawings: { en: "Clear Page", ur: "صفحہ صاف کریں" },
  drawingModeTitle: {
    en: "Drawing & Annotation Mode",
    ur: "ڈرائنگ و تحریری موڈ",
  },
  drawingActiveHint: {
    en: "Active: Draw, underline, or highlight text anywhere on the book page.",
    ur: "فعال: کتاب کے صفحات پر پنسل سے لکھیں، نشان لگائیں یا اہم باتوں کو ہائی لائٹ کریں۔",
  },
  doneDrawing: { en: "Close Tools", ur: "ٹولز بند کریں" },
};

const PENCIL_COLORS = [
  { id: "#1e293b", name: { en: "Slate Black", ur: "سیاہ" } },
  { id: "#1d4ed8", name: { en: "Royal Blue", ur: "نیلا" } },
  { id: "#dc2626", name: { en: "Crimson Red", ur: "سرخ" } },
  { id: "#16a34a", name: { en: "Emerald Green", ur: "سبز" } },
];

const HIGHLIGHTER_COLORS = [
  { id: "#fde047", name: { en: "Sun Yellow", ur: "پیلا" } },
  { id: "#86efac", name: { en: "Mint Green", ur: "ہلکا سبز" } },
  { id: "#7dd3fc", name: { en: "Sky Blue", ur: "آسمانی" } },
  { id: "#f9a8d4", name: { en: "Soft Pink", ur: "گلابی" } },
];

export function Reader() {
  const lang = useBook((s) => s.lang);
  const setLang = useBook((s) => s.setLang);
  const page = useBook((s) => s.page);
  const setPage = useBook((s) => s.setPage);
  const zoom = useBook((s) => s.zoom);
  const setZoom = useBook((s) => s.setZoom);
  const scores = useBook((s) => s.scores);
  const viewMode = useBook((s) => s.viewMode);
  const setViewMode = useBook((s) => s.setViewMode);
  const soundEnabled = useBook((s) => s.soundEnabled);
  const setSoundEnabled = useBook((s) => s.setSoundEnabled);
  const hideTopBar = useBook((s) => s.hideTopBar);
  const setHideTopBar = useBook((s) => s.setHideTopBar);
  const hideJumpBar = useBook((s) => s.hideJumpBar);
  const setHideJumpBar = useBook((s) => s.setHideJumpBar);
  const earnedStars = useBook((s) => s.earnedStars);

  // Drawing Tools in Toolbar
  const activeTool = useBook((s) => s.activeTool);
  const setActiveTool = useBook((s) => s.setActiveTool);
  const pencilColor = useBook((s) => s.pencilColor);
  const setPencilColor = useBook((s) => s.setPencilColor);
  const highlighterColor = useBook((s) => s.highlighterColor);
  const setHighlighterColor = useBook((s) => s.setHighlighterColor);
  const brushSize = useBook((s) => s.brushSize);
  const setBrushSize = useBook((s) => s.setBrushSize);
  const clearCurrentPageDrawings = useBook((s) => s.clearCurrentPageDrawings);
  const studentName = useBook((s) => s.studentName);
  const setStudentName = useBook((s) => s.setStudentName);

  const [drawer, setDrawer] = useState(false);
  const [full, setFull] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [jumpPageInput, setJumpPageInput] = useState<string>("");
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const printRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isScrollingToPage = useRef(false);
  const ur = isUrdu(lang);

  // Jump to specific page index
  const goToPage = useCallback(
    (n: number) => {
      const clamped = Math.max(0, Math.min(pages.length - 1, n));
      setPage(clamped);
      playFlip();

      if (viewMode === "scroll") {
        isScrollingToPage.current = true;
        const targetEl = pageRefs.current[clamped];
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          setTimeout(() => {
            isScrollingToPage.current = false;
          }, 800);
        }
      }
    },
    [setPage, viewMode],
  );

  // Detect which page is currently in view during continuous vertical scroll
  useEffect(() => {
    if (viewMode !== "scroll") return;

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      if (isScrollingToPage.current) return;

      const viewportCenter = window.innerHeight / 2;
      let closestPage = 0;
      let minDistance = Infinity;

      pageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - elementCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestPage = idx;
        }
      });

      if (closestPage !== page) {
        setPage(closestPage);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [viewMode, page, setPage]);

  // Keyboard arrow shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") {
        if (ur && viewMode === "flip") goToPage(page - 1);
        else goToPage(page + 1);
      }
      if (e.key === "ArrowLeft") {
        if (ur && viewMode === "flip") goToPage(page + 1);
        else goToPage(page - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goToPage, page, ur, viewMode]);

  const toggleFull = async () => {
    const el = shellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
      setFull(true);
    } else {
      await document.exitFullscreen?.();
      setFull(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const downloadPdf = () => {
    setIsPdfModalOpen(true);
  };

  const totalQuizStars = Object.values(scores).reduce((sum, s) => sum + s.stars, 0);

  return (
    <div
      ref={shellRef}
      className="min-h-screen bg-[#F3EFE6] text-[#2C2416] transition-colors duration-200"
    >
      {/* ------------------------------------------------------------- */}
      {/* 1. TOP FEATURE BAR (Brand, Language, ViewMode, Audio, PDF)    */}
      {/* ------------------------------------------------------------- */}
      {!hideTopBar && (
        <header className="no-print sticky top-0 z-40 border-b border-amber-300/80 bg-amber-50/95 backdrop-blur-md shadow-sm transition-all">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2">
            {/* Left: Brand & Contents Drawer Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawer(true)}
                title={ui.contents[lang]}
                aria-label={ui.contents[lang]}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 text-xs font-bold text-amber-950 shadow-xs hover:bg-amber-100/70 hover:border-amber-400 transition-all cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-amber-700" />
                <span className={ur ? "urdu text-sm" : "font-display tracking-wider"}>
                  {ui.contents[lang]}
                </span>
              </button>

              {/* App Logo & Academy Brand */}
              <div className="flex items-center gap-2 ms-1" dir={ur ? "rtl" : "ltr"}>
                <img
                  src={images.logo}
                  alt="Ikhlaqiat-o-Ibadat Logo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full border border-amber-400/90 shadow-xs object-cover shrink-0 ring-1 ring-amber-300/60"
                />
                <div className="hidden sm:flex flex-col">
                  <div className="flex items-center gap-1">
                    <span
                      className={`text-xs font-bold text-amber-900 ${ur ? "urdu" : "font-display tracking-wide"}`}
                    >
                      {ui.academyName[lang]}
                    </span>
                  </div>
                  <span className={`text-[0.65rem] text-stone-600 font-medium ${ur ? "urdu" : ""}`}>
                    {strings.tagline[lang]}
                  </span>
                </div>
              </div>
            </div>

            {/* Center: Reading Mode & Drawing Tools */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Reading Mode Switcher */}
              <div className="flex items-center gap-1 rounded-xl border border-amber-200 bg-white p-1 shadow-xs">
                <button
                  type="button"
                  onClick={() => setViewMode("scroll")}
                  title={ui.scrollMode[lang]}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === "scroll"
                      ? "bg-amber-600 text-white shadow-xs"
                      : "text-stone-700 hover:bg-amber-50"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span className={ur ? "urdu text-xs" : ""}>
                    {ur ? "پی ڈی ایف سکرول" : "PDF Scroll"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode("flip")}
                  title={ui.flipMode[lang]}
                  className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === "flip"
                      ? "bg-amber-600 text-white shadow-xs"
                      : "text-stone-700 hover:bg-amber-50"
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span className={ur ? "urdu text-xs" : ""}>
                    {ur ? "پلٹنے والی کتاب" : "FlipBook"}
                  </span>
                </button>
              </div>

              {/* Drawing Tools (Pencil, Highlighter, Eraser) */}
              <div className="flex items-center gap-1 rounded-xl border border-amber-300 bg-white p-1 shadow-xs">
                {/* Pencil Button */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTool(activeTool === "pencil" ? "none" : "pencil");
                    playFlip();
                  }}
                  title={ui.pencil[lang]}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                    activeTool === "pencil"
                      ? "bg-amber-700 text-white shadow-xs ring-2 ring-amber-400"
                      : "text-stone-700 hover:bg-amber-100/70"
                  }`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span className={ur ? "urdu text-xs" : ""}>{ui.pencil[lang]}</span>
                </button>

                {/* Highlighter Button */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTool(activeTool === "highlighter" ? "none" : "highlighter");
                    playFlip();
                  }}
                  title={ui.highlighter[lang]}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                    activeTool === "highlighter"
                      ? "bg-amber-400 text-stone-950 shadow-xs ring-2 ring-amber-300 font-extrabold"
                      : "text-stone-700 hover:bg-amber-100/70"
                  }`}
                >
                  <Highlighter className="h-3.5 w-3.5" />
                  <span className={ur ? "urdu text-xs" : ""}>{ui.highlighter[lang]}</span>
                </button>

                {/* Eraser Button */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTool(activeTool === "eraser" ? "none" : "eraser");
                    playFlip();
                  }}
                  title={ui.eraser[lang]}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                    activeTool === "eraser"
                      ? "bg-stone-800 text-white shadow-xs ring-2 ring-stone-400"
                      : "text-stone-700 hover:bg-amber-100/70"
                  }`}
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span className={ur ? "urdu text-xs" : ""}>{ui.eraser[lang]}</span>
                </button>
              </div>
            </div>

            {/* Right: Controls (Student Name, Language, Sound, Zoom, Fullscreen, PDF, Hide Bar) */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {/* Student Name Input */}
              <div
                className="hidden lg:flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-2 py-1 shadow-2xs"
                dir={ur ? "rtl" : "ltr"}
              >
                <GraduationCap className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                <span
                  className={`text-[0.68rem] font-bold text-amber-950 whitespace-nowrap ${ur ? "urdu" : ""}`}
                >
                  {ur ? "طالب علم:" : "Student:"}
                </span>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder={ur ? "نام لکھیں…" : "Enter name…"}
                  className="w-20 sm:w-24 rounded border border-amber-200 bg-amber-50/50 px-1.5 py-0.5 text-xs font-bold text-amber-950 focus:border-amber-600 focus:outline-none"
                  title={ur ? "طالب علم کا نام درج کریں" : "Enter student name"}
                />
              </div>

              {/* Language Switch */}
              <div className="flex overflow-hidden rounded-lg border border-amber-300 bg-white shadow-xs">
                {(["ur", "en"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={`h-8 px-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      lang === l
                        ? "bg-amber-700 text-white"
                        : "text-stone-700 hover:bg-amber-100/50"
                    } ${l === "ur" ? "urdu" : "font-display"}`}
                  >
                    {l === "ur" ? "اردو" : "EN"}
                  </button>
                ))}
              </div>

              {/* Sound Toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                title={soundEnabled ? "Mute sound" : "Enable sound"}
                aria-label="Toggle sound"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 bg-white transition-all cursor-pointer hover:bg-amber-50 ${
                  soundEnabled ? "text-amber-700" : "text-stone-400"
                }`}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              {/* Zoom Out & In */}
              <button
                type="button"
                onClick={() => setZoom(zoom - 0.1)}
                title={ui.zoomOut[lang]}
                aria-label={ui.zoomOut[lang]}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 bg-white text-stone-700 hover:bg-amber-50 cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(zoom + 0.1)}
                title={ui.zoomIn[lang]}
                aria-label={ui.zoomIn[lang]}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 bg-white text-stone-700 hover:bg-amber-50 cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={toggleFull}
                title={ui.full[lang]}
                aria-label={ui.full[lang]}
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 bg-white text-stone-700 hover:bg-amber-50 cursor-pointer"
              >
                {full ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>

              {/* PDF / Print */}
              <button
                type="button"
                onClick={downloadPdf}
                title={ui.pdf[lang]}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-600 px-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition-all cursor-pointer"
              >
                {exporting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                <span className="hidden md:inline">{ui.pdf[lang]}</span>
              </button>

              {/* Hide Top Bar Button */}
              <button
                type="button"
                onClick={() => setHideTopBar(true)}
                title={ui.hideTop[lang]}
                aria-label={ui.hideTop[lang]}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-stone-300 bg-white px-2 text-[0.7rem] font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-all cursor-pointer"
              >
                <EyeOff className="h-3.5 w-3.5 text-stone-500" />
                <span className="hidden lg:inline">{ui.hideTop[lang]}</span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 1.5 ACTIVE DRAWING TOOL PALETTE BAR                           */}
      {/* ------------------------------------------------------------- */}
      {activeTool !== "none" && (
        <div className="no-print sticky top-[52px] z-35 border-b border-amber-300 bg-amber-100/95 px-3 py-1.5 shadow-sm backdrop-blur-md">
          <div
            className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2"
            dir={ur ? "rtl" : "ltr"}
          >
            {/* Left: Active Tool Info */}
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-lg bg-amber-800 px-2.5 py-1 text-xs font-bold text-white shadow-xs">
                {activeTool === "pencil" && <Pencil className="h-3.5 w-3.5" />}
                {activeTool === "highlighter" && <Highlighter className="h-3.5 w-3.5" />}
                {activeTool === "eraser" && <Eraser className="h-3.5 w-3.5" />}
                <span>
                  {activeTool === "pencil" && ui.pencil[lang]}
                  {activeTool === "highlighter" && ui.highlighter[lang]}
                  {activeTool === "eraser" && ui.eraser[lang]}
                </span>
              </span>
              <span
                className={`text-[0.75rem] font-medium text-amber-950 hidden sm:inline ${ur ? "urdu" : ""}`}
              >
                {ui.drawingActiveHint[lang]}
              </span>
            </div>

            {/* Right: Colors, Sizes, Clear, Close */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Colors for Pencil */}
              {activeTool === "pencil" && (
                <div className="flex items-center gap-1.5 rounded-lg bg-white p-1 border border-amber-300 shadow-xs">
                  {PENCIL_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setPencilColor(c.id)}
                      title={c.name[lang]}
                      className={`h-6 w-6 rounded-full transition-transform cursor-pointer flex items-center justify-center ${
                        pencilColor === c.id
                          ? "scale-110 ring-2 ring-amber-600 shadow-xs"
                          : "opacity-80 hover:opacity-100 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.id }}
                    >
                      {pencilColor === c.id && (
                        <Check className="h-3.5 w-3.5 text-white stroke-[3]" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Colors for Highlighter */}
              {activeTool === "highlighter" && (
                <div className="flex items-center gap-1.5 rounded-lg bg-white p-1 border border-amber-300 shadow-xs">
                  {HIGHLIGHTER_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setHighlighterColor(c.id)}
                      title={c.name[lang]}
                      className={`h-6 w-6 rounded-full transition-transform cursor-pointer flex items-center justify-center ${
                        highlighterColor === c.id
                          ? "scale-110 ring-2 ring-amber-600 shadow-xs"
                          : "opacity-80 hover:opacity-100 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.id }}
                    >
                      {highlighterColor === c.id && (
                        <Check className="h-3.5 w-3.5 text-stone-900 stroke-[3]" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Stroke Size */}
              <div className="flex items-center gap-1 rounded-lg bg-white p-0.5 border border-amber-300 shadow-xs">
                {[
                  { size: 2, label: ur ? "باریک" : "Fine" },
                  { size: 4, label: ur ? "درمیانہ" : "Med" },
                  { size: 8, label: ur ? "موٹا" : "Bold" },
                ].map((b) => (
                  <button
                    key={b.size}
                    type="button"
                    onClick={() => setBrushSize(b.size)}
                    className={`px-2 py-0.5 rounded text-[0.7rem] font-bold transition-colors cursor-pointer ${
                      brushSize === b.size
                        ? "bg-amber-700 text-white shadow-xs"
                        : "text-stone-700 hover:bg-amber-100"
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>

              {/* Clear Current Page Drawings */}
              <button
                type="button"
                onClick={() => {
                  clearCurrentPageDrawings();
                  playStars();
                }}
                title={ui.clearDrawings[lang]}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-white px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50 transition-all cursor-pointer shadow-xs"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className={ur ? "urdu text-xs" : ""}>{ui.clearDrawings[lang]}</span>
              </button>

              {/* Close Drawing Mode */}
              <button
                type="button"
                onClick={() => {
                  setActiveTool("none");
                  playFlip();
                }}
                title={ui.doneDrawing[lang]}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-500 bg-amber-700 px-2.5 py-1 text-xs font-bold text-white hover:bg-amber-800 transition-all cursor-pointer shadow-xs"
              >
                <X className="h-3.5 w-3.5" />
                <span className={ur ? "urdu text-xs" : ""}>{ui.doneDrawing[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* 2. JUMP TO & QUICK NAVIGATION BAR (Placed right under toolbar)*/}
      {/* ------------------------------------------------------------- */}
      {!hideJumpBar && (
        <div
          className={`no-print sticky ${
            hideTopBar ? "top-0" : activeTool !== "none" ? "top-[96px]" : "top-[52px]"
          } z-30 border-b border-amber-200/80 bg-white/95 px-3 py-2 shadow-xs backdrop-blur-sm transition-all`}
        >
          <div
            className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5"
            dir={ur ? "rtl" : "ltr"}
          >
            {/* Topic Jump Dropdown */}
            <div className="flex items-center gap-2 flex-1 min-w-[240px]">
              <span
                className={`text-xs font-bold text-stone-700 whitespace-nowrap ${ur ? "urdu" : ""}`}
              >
                {ui.jumpTo[lang]}
              </span>
              <select
                value={page}
                onChange={(e) => goToPage(Number(e.target.value))}
                className="w-full max-w-sm rounded-lg border border-amber-300 bg-amber-50/50 px-2.5 py-1.5 text-xs font-semibold text-stone-800 shadow-xs focus:border-amber-500 focus:outline-hidden cursor-pointer"
                dir={ur ? "rtl" : "ltr"}
              >
                <option value={0}>{lang === "en" ? "Cover Page" : "سرورق کتاب"}</option>
                <option value={1}>{lang === "en" ? "Table of Contents" : "فہرستِ مضامین"}</option>
                {chapters.map((ch) => (
                  <optgroup key={ch.id} label={ch.title[lang]}>
                    {ch.topics.map((tp) => {
                      const idx = topicPageIndex(tp.id);
                      return (
                        <option key={tp.id} value={idx}>
                          {tp.title[lang]} (P. {idx + 1})
                        </option>
                      );
                    })}
                  </optgroup>
                ))}
                <option value={pages.length - 2}>
                  {lang === "en" ? "Official Certificate" : "سندِ فراغت و انعامی ستارے"}
                </option>
                <option value={pages.length - 1}>
                  {lang === "en" ? "Back Cover" : "پشتی سرورق"}
                </option>
              </select>
            </div>

            {/* Quick Access Badges (Quran Lab, Certificate, Reviews) */}
            <div className="hidden lg:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToPage(topicPageIndex("quran-lab"))}
                className="inline-flex items-center gap-1 rounded-full border border-sky-300 bg-sky-50 px-2.5 py-1 text-[0.7rem] font-bold text-sky-800 hover:bg-sky-100 transition-all cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-sky-600" />
                <span>{ui.quranLab[lang]}</span>
              </button>

              <button
                type="button"
                onClick={() => goToPage(topicPageIndex("certificate"))}
                className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[0.7rem] font-bold text-amber-800 hover:bg-amber-100 transition-all cursor-pointer"
              >
                <Award className="h-3 w-3 text-amber-600" />
                <span>{ui.certificate[lang]}</span>
              </button>
            </div>

            {/* Page Navigation & Number Input */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToPage(page - 1)}
                disabled={page <= 0}
                title={ui.prev[lang]}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 text-xs font-semibold text-stone-700 shadow-xs hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{ui.prev[lang]}</span>
              </button>

              <div className="flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 border border-amber-200">
                <span className="text-xs font-bold text-amber-950">{page + 1}</span>
                <span className="text-xs text-stone-500">/</span>
                <span className="text-xs text-stone-600 font-semibold">{pages.length}</span>
              </div>

              <button
                type="button"
                onClick={() => goToPage(page + 1)}
                disabled={page >= pages.length - 1}
                title={ui.next[lang]}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 text-xs font-semibold text-stone-700 shadow-xs hover:bg-amber-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <span className="hidden sm:inline">{ui.next[lang]}</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Hide Jump Bar button */}
              <button
                type="button"
                onClick={() => setHideJumpBar(true)}
                title={ui.hideJump[lang]}
                aria-label={ui.hideJump[lang]}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-800 transition-all cursor-pointer ms-1"
              >
                <EyeOff className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* MOVABLE/DRAGGABLE FLOATING RESTORE PILLS WHEN HIDDEN           */}
      {/* ------------------------------------------------------------- */}
      <DraggableRestorePills lang={lang} />

      {/* ------------------------------------------------------------- */}
      {/* MAIN BOOK READING CANVAS                                      */}
      {/* ------------------------------------------------------------- */}
      <main className="no-print mx-auto max-w-5xl px-3 pt-6 pb-24">
        {/* MODE A: CONTINUOUS VERTICAL PDF SCROLL (The primary book mode) */}
        {viewMode === "scroll" && (
          <div
            className="mx-auto flex flex-col items-center gap-8 transition-transform duration-200"
            style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
          >
            {pages.map((p, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  pageRefs.current[idx] = el;
                }}
                id={`book-page-${idx + 1}`}
                className="w-full max-w-[660px] rounded-xs bg-[#FFFDF9] shadow-page border border-amber-900/15 overflow-hidden transition-all relative flex flex-col"
                style={{ minHeight: "840px" }}
              >
                {/* Visual Page Top Marker (Only on interior pages, hidden on Cover) */}
                {idx > 0 && (
                  <div className="no-print absolute top-2 end-3 z-10 rounded-full bg-amber-900/10 px-2.5 py-0.5 text-[0.65rem] font-bold text-stone-600 backdrop-blur-xs">
                    {strings.page[lang]} {idx + 1}
                  </div>
                )}

                <PageView
                  page={p}
                  lang={lang}
                  index={idx}
                  onJump={(targetIdx) => goToPage(targetIdx)}
                />
              </div>
            ))}
          </div>
        )}

        {/* MODE B: 3D FLIPBOOK (Interactive page flipping) */}
        {viewMode === "flip" && (
          <div className="flex flex-col items-center">
            <div
              className={`flex items-start justify-center gap-3 ${ur ? "flex-row-reverse" : ""}`}
            >
              <button
                type="button"
                onClick={() => goToPage(page - 1)}
                disabled={page <= 0}
                aria-label={ui.prev[lang]}
                className="mt-56 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-amber-900 shadow-md hover:bg-amber-100 disabled:opacity-30 disabled:cursor-not-allowed sm:inline-flex cursor-pointer transition-all"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="min-h-[680px] w-full max-w-[480px]">
                <ClientOnly
                  fallback={
                    <div className="book-paper flex h-[660px] w-full items-center justify-center border-2 border-amber-300 rounded-xl">
                      <p className={`text-sm text-stone-600 ${ur ? "urdu" : "font-display"}`}>
                        {ui.loading[lang]}
                      </p>
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="book-paper flex h-[660px] w-full items-center justify-center border-2 border-amber-300 rounded-xl">
                        <Loader2 className="h-6 w-6 animate-spin text-amber-600" />
                      </div>
                    }
                  >
                    <FlipBook
                      key={lang}
                      lang={lang}
                      page={page}
                      zoom={zoom}
                      onPageChange={goToPage}
                    />
                  </Suspense>
                </ClientOnly>
              </div>

              <button
                type="button"
                onClick={() => goToPage(page + 1)}
                disabled={page >= pages.length - 1}
                aria-label={ui.next[lang]}
                className="mt-56 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber-400 bg-white text-amber-900 shadow-md hover:bg-amber-100 disabled:opacity-30 disabled:cursor-not-allowed sm:inline-flex cursor-pointer transition-all"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <p
              className={`mt-4 text-center text-xs text-stone-600 font-medium ${ur ? "urdu" : ""}`}
            >
              {ui.hint[lang]}
            </p>
          </div>
        )}
      </main>

      {/* ------------------------------------------------------------- */}
      {/* FLOATING BACK TO TOP BUTTON                                   */}
      {/* ------------------------------------------------------------- */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          title={ui.backToTop[lang]}
          aria-label={ui.backToTop[lang]}
          className="no-print fixed bottom-6 end-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-600 text-white shadow-float hover:bg-amber-700 hover:scale-105 transition-all cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* ------------------------------------------------------------- */}
      {/* SIDEBAR / TABLE OF CONTENTS DRAWER                            */}
      {/* ------------------------------------------------------------- */}
      {drawer && (
        <div className="no-print fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="close"
            onClick={() => setDrawer(false)}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs cursor-pointer"
          />
          <aside
            className={`relative flex h-full w-[min(90vw,380px)] flex-col bg-[#FFFDF9] text-stone-900 shadow-2xl border-e border-amber-200 ${
              ur ? "ms-auto" : ""
            }`}
            dir={ur ? "rtl" : "ltr"}
          >
            <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50/80 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={images.logo}
                  alt="App Logo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full border border-amber-400/90 shadow-xs object-cover shrink-0 ring-1 ring-amber-300/50"
                />
                <div>
                  <h2
                    className={`text-base font-bold text-amber-950 leading-tight ${ur ? "urdu" : "font-display"}`}
                  >
                    {strings.toc[lang]}
                  </h2>
                  <p className="text-[0.65rem] text-stone-600 font-medium">
                    {ui.academyName[lang]}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawer(false)}
                aria-label="close"
                className="rounded-lg p-1 text-stone-500 hover:bg-amber-100 hover:text-stone-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {/* Quick links to Cover and Table of contents */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    goToPage(0);
                    setDrawer(false);
                  }}
                  className={`rounded-lg border border-amber-200 bg-amber-50/60 p-2 text-center text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all cursor-pointer ${ur ? "urdu" : ""}`}
                >
                  {lang === "en" ? "Front Cover" : "سرورق کتاب"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    goToPage(1);
                    setDrawer(false);
                  }}
                  className={`rounded-lg border border-amber-200 bg-amber-50/60 p-2 text-center text-xs font-bold text-amber-900 hover:bg-amber-100 transition-all cursor-pointer ${ur ? "urdu" : ""}`}
                >
                  {strings.toc[lang]}
                </button>
              </div>

              {/* Chapters & Topics with Star Badges */}
              {chapters.map((ch) => (
                <section
                  key={ch.id}
                  className="rounded-xl border border-amber-100 bg-white p-3 shadow-xs"
                >
                  <h3
                    className={`mb-2 border-b border-amber-100 pb-1 text-xs font-bold text-amber-950 ${ur ? "urdu text-sm" : "font-display"}`}
                  >
                    {ch.title[lang]}
                  </h3>
                  <ul className="space-y-1">
                    {ch.topics.map((tp) => {
                      const idx = topicPageIndex(tp.id);
                      const stars = scores[`q${tp.id}`]?.stars ?? 0;
                      return (
                        <li key={tp.id}>
                          <button
                            type="button"
                            onClick={() => {
                              goToPage(idx);
                              setDrawer(false);
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-start text-xs font-medium text-stone-700 hover:bg-amber-50 hover:text-amber-950 transition-all cursor-pointer ${ur ? "urdu" : ""}`}
                          >
                            <span className="flex-1">{tp.title[lang]}</span>
                            <span className="flex shrink-0 items-center gap-0.5">
                              {[0, 1, 2].map((i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${i < stars ? "fill-amber-500 text-amber-500" : "text-stone-300"}`}
                                />
                              ))}
                            </span>
                            <span className="w-6 shrink-0 text-end font-mono text-[0.7rem] font-bold text-amber-700">
                              {idx + 1}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}

              {/* Certificate Quick Jump */}
              <button
                type="button"
                onClick={() => {
                  goToPage(topicPageIndex("certificate"));
                  setDrawer(false);
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-amber-400 bg-amber-50 p-3 text-xs font-bold text-amber-950 hover:bg-amber-100 shadow-xs transition-all cursor-pointer"
              >
                <Award className="h-4 w-4 text-amber-600" />
                <span className={ur ? "urdu" : ""}>{ui.certificate[lang]}</span>
              </button>

              {/* PDF Download in Drawer */}
              <button
                type="button"
                onClick={() => {
                  setDrawer(false);
                  setIsPdfModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-emerald-400 bg-emerald-50 p-3 text-xs font-bold text-emerald-950 hover:bg-emerald-100 shadow-xs transition-all cursor-pointer"
              >
                <Download className="h-4 w-4 text-emerald-700" />
                <span className={ur ? "urdu" : ""}>{ui.pdf[lang]}</span>
              </button>
            </div>

            <div className="border-t border-amber-200 bg-amber-50/60 px-5 py-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold text-stone-700 ${ur ? "urdu" : ""}`}>
                  {ui.progress[lang]}:
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  <Star className="h-3.5 w-3.5 fill-amber-600 text-amber-600" />
                  {earnedStars} / 27
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ------------------------------------------------------------- */}
      {/* PDF DOWNLOAD MODAL DIALOG                                     */}
      {/* ------------------------------------------------------------- */}
      <PdfDownloadModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        lang={lang}
        currentPage={page}
      />

      {/* ------------------------------------------------------------- */}
      {/* PRINT / PDF EXPORT CONTAINER                                  */}
      {/* ------------------------------------------------------------- */}
      <div className="hidden print:block w-full" aria-hidden="false">
        <div ref={printRef} className="w-full bg-[#FAF8F5]">
          {pages.map((p, i) => (
            <div
              key={i}
              className="w-full print-page bg-[#FAF8F5]"
              style={{ pageBreakAfter: "always", breakAfter: "page" }}
            >
              <PageView page={p} lang={lang} index={i} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
