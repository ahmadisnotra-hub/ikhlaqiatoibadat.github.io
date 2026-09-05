import { useState, useRef, useEffect } from "react";
import {
  X,
  Download,
  FileText,
  BookOpen,
  Printer,
  Sparkles,
  Award,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ExternalLink,
  User,
} from "lucide-react";
import { chapters, pages, images } from "@/data/book";
import type { Lang } from "@/lib/store";
import { useBook } from "@/lib/store";
import { isUrdu } from "./blocks";
import { PageView } from "./pages";
import { downloadElementAsPdf, type PdfExportProgress } from "@/lib/pdfExport";
import { playStars } from "@/lib/sound";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  currentPage: number;
}

export function PdfDownloadModal({ isOpen, onClose, lang, currentPage }: Props) {
  const ur = isUrdu(lang);
  const studentName = useBook((s) => s.studentName);
  const setStudentName = useBook((s) => s.setStudentName);

  const [exportingPages, setExportingPages] = useState<number[] | null>(null);
  const [exportFilename, setExportFilename] = useState<string>("");
  const [progress, setProgress] = useState<PdfExportProgress>({
    status: "idle",
    percent: 0,
    message: "",
  });

  const stagingRef = useRef<HTMLDivElement>(null);

  // When exportingPages changes and is not null, trigger PDF generation after render
  useEffect(() => {
    if (!exportingPages || exportingPages.length === 0) return;

    let cancelled = false;

    const runExport = async () => {
      // Small pause to allow DOM mounting, fonts, and images to paint
      await new Promise((resolve) => setTimeout(resolve, 600));
      if (cancelled) return;

      const container = stagingRef.current;
      if (!container) {
        setProgress({
          status: "error",
          percent: 0,
          message: ur
            ? "صفحات تیار کرنے میں مسئلہ ہوا۔ براہِ کرم دوبارہ کوشش فرمائیں۔"
            : "Could not prepare pages for export. Please retry.",
        });
        setExportingPages(null);
        return;
      }

      try {
        await downloadElementAsPdf(container, exportFilename, (p) => {
          if (!cancelled) setProgress(p);
        });

        if (!cancelled) {
          playStars(2);
          setTimeout(() => {
            setExportingPages(null);
            setProgress({ status: "idle", percent: 0, message: "" });
          }, 2500);
        }
      } catch (err) {
        console.error("PDF generation error:", err);
        if (!cancelled) {
          setProgress({
            status: "error",
            percent: 0,
            message: ur
              ? "پی ڈی ایف کی تیاری میں رکاوٹ آئی۔ آپ براؤزر پرنٹ آپشن بھی استعمال کر سکتے ہیں۔"
              : "PDF generation failed. You can also use the browser print option.",
          });
          setExportingPages(null);
        }
      }
    };

    runExport();

    return () => {
      cancelled = true;
    };
  }, [exportingPages, exportFilename, ur]);

  if (!isOpen) return null;

  const isWorking = progress.status === "rendering" || progress.status === "generating";

  // Trigger export of all pages
  const handleExportFullBook = () => {
    const allIndices = pages.map((_, i) => i);
    const safeName = (studentName || "Student").replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, "_");
    setExportFilename(`Islamic_Studies_Book_Grade_5_${safeName}`);
    setProgress({
      status: "rendering",
      percent: 15,
      message: ur
        ? "مکمل کتاب کے تمام ۱۸ صفحات یکجا کیے جا رہے ہیں…"
        : "Assembling all 18 book pages for PDF…",
    });
    setExportingPages(allIndices);
  };

  // Trigger export of current page only
  const handleExportCurrentPage = () => {
    const safeName = (studentName || "Student").replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, "_");
    setExportFilename(`Islamic_Studies_Page_${currentPage + 1}_${safeName}`);
    setProgress({
      status: "rendering",
      percent: 25,
      message: ur
        ? `صفحہ نمبر ${currentPage + 1} تیار کیا جا رہا ہے…`
        : `Preparing page ${currentPage + 1}…`,
    });
    setExportingPages([currentPage]);
  };

  // Trigger export of a specific chapter
  const handleExportChapter = (chId: string, chTitle: string) => {
    const ch = chapters.find((c) => c.id === chId);
    if (!ch) return;
    const topicIds = new Set(ch.topics.map((t) => t.id));
    const indices: number[] = [];

    // Include cover for chapter booklet
    indices.push(0);

    pages.forEach((p, idx) => {
      if (p.kind === "content" || p.kind === "quiz") {
        if (topicIds.has(p.topic)) indices.push(idx);
      } else if (p.kind === "chapter-review") {
        if (p.data.chapterId === chId) indices.push(idx);
      } else if (p.kind === "quran-lab" && chId === "ch3") {
        indices.push(idx);
      }
    });

    const safeName = chId.toUpperCase();
    setExportFilename(`Islamic_Studies_${safeName}_Booklet`);
    setProgress({
      status: "rendering",
      percent: 20,
      message: ur ? `${chTitle} کے اسباق یکجا کیے جا رہے ہیں…` : `Preparing ${chTitle} booklet…`,
    });
    setExportingPages(indices);
  };

  // Trigger export of Certificate only
  const handleExportCertificate = () => {
    const certIndex = pages.findIndex((p) => p.kind === "certificate");
    const targetIdx = certIndex >= 0 ? certIndex : pages.length - 2;
    const safeName = (studentName || "Student").replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, "_");
    setExportFilename(`Certificate_${safeName}`);
    setProgress({
      status: "rendering",
      percent: 30,
      message: ur ? "سندِ فراغت پی ڈی ایف بنائی جا رہی ہے…" : "Creating Certificate PDF…",
    });
    setExportingPages([targetIdx]);
  };

  // Browser print fallback
  const handleNativePrint = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-stone-950/70 backdrop-blur-xs animate-in fade-in duration-200"
      dir={ur ? "rtl" : "ltr"}
    >
      {/* Modal Dialog Card */}
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl border-2 border-amber-300 bg-[#FFFDF9] text-[#2C2416] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-200 bg-gradient-to-r from-amber-100/90 via-amber-50 to-emerald-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <img
              src={images.logo}
              alt="App Logo"
              referrerPolicy="no-referrer"
              className="h-11 w-11 rounded-full border-2 border-amber-400/90 shadow-sm object-cover shrink-0 ring-2 ring-amber-300/50"
            />
            <div>
              <h2
                className={`text-lg sm:text-xl font-bold text-amber-950 ${ur ? "urdu leading-relaxed" : "font-display"}`}
              >
                {ur ? "کتاب کی پی ڈی ایف (PDF) ڈاؤن لوڈ کریں" : "Download Book as PDF"}
              </h2>
              <p className="text-xs text-stone-600 font-medium">
                {ur
                  ? "آف لائن پڑھنے، پرنٹ کرنے اور اسباق شیئر کرنے کے لیے محفوظ کریں"
                  : "Save offline, print or share chapters with authentic Arabic typography"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isWorking}
            className="rounded-lg p-1.5 text-stone-500 hover:bg-amber-200/60 hover:text-stone-900 disabled:opacity-30 cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Student Name Personalization Bar */}
          <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-amber-700" />
                <label
                  htmlFor="pdf-student-input"
                  className={`text-xs font-bold text-amber-950 ${ur ? "urdu" : ""}`}
                >
                  {ur
                    ? "طالب علم کا نام (برائے سرورق و سند):"
                    : "Student Name (for Cover & Certificate):"}
                </label>
              </div>
              <span className="text-[0.7rem] text-stone-500">
                {ur ? "پی ڈی ایف پر خودکار درج ہوگا" : "Included on exported PDF"}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="pdf-student-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder={ur ? "طالب علم کا نام یہاں لکھیں…" : "Enter student name…"}
                disabled={isWorking}
                className="w-full rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-bold text-amber-950 shadow-inner focus:border-amber-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Active Generation Progress Banner */}
          {isWorking && (
            <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50/90 p-4 shadow-sm animate-pulse">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-950 mb-1.5">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-emerald-700" />
                  <span>{progress.message}</span>
                </div>
                <span>{progress.percent}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-200">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300 rounded-full"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            </div>
          )}

          {progress.status === "completed" && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-100/90 p-3.5 text-xs font-bold text-emerald-900 shadow-xs">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
              <span>{progress.message}</span>
            </div>
          )}

          {progress.status === "error" && (
            <div className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3.5 text-xs font-bold text-red-900 shadow-xs">
              <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
              <span>{progress.message}</span>
            </div>
          )}

          {/* Primary Action 1: FULL BOOK PDF */}
          <div className="rounded-xl border-2 border-amber-400/80 bg-gradient-to-br from-amber-500/10 via-white to-amber-100/30 p-4 shadow-xs hover:border-amber-500 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amber-600 px-2.5 py-0.5 text-[0.65rem] font-bold text-white uppercase tracking-wider">
                    {ur ? "مکمل ایڈیشن" : "Complete Edition"}
                  </span>
                  <h3
                    className={`text-base font-bold text-amber-950 ${ur ? "urdu" : "font-display"}`}
                  >
                    {ur ? "مکمل کتاب پی ڈی ایف (تمام ۱۸ صفحات)" : "Full Book PDF (All 18 Pages)"}
                  </h3>
                </div>
                <p className="text-xs text-stone-600">
                  {ur
                    ? "سرورق، فہرست، تمام ۴ ابواب، ۱ تا ۱۰۰ عربی گنتی اور سندِ فراغت شامل ہیں"
                    : "Includes Front Cover, TOC, all 4 chapters, 1-100 Arabic counting & Certificate"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleExportFullBook}
                disabled={isWorking}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-700 hover:bg-amber-800 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer whitespace-nowrap"
              >
                {isWorking && exportingPages?.length === pages.length ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span>{ur ? "مکمل کتاب ڈاؤن لوڈ کریں (.PDF)" : "Download Full Book (.PDF)"}</span>
              </button>
            </div>
          </div>

          {/* Primary Action 2: CURRENT PAGE PDF */}
          <div className="rounded-xl border border-emerald-300 bg-emerald-50/40 p-4 shadow-xs hover:border-emerald-400 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[0.65rem] font-bold text-white uppercase tracking-wider">
                    {ur ? "فوری صفحہ" : "Quick Single Page"}
                  </span>
                  <h3
                    className={`text-sm sm:text-base font-bold text-emerald-950 ${ur ? "urdu" : ""}`}
                  >
                    {ur
                      ? `موجودہ صفحہ نمبر ${currentPage + 1} ڈاؤن لوڈ کریں`
                      : `Download Current Page #${currentPage + 1}`}
                  </h3>
                </div>
                <p className="text-xs text-stone-600">
                  {ur
                    ? "صرف موجودہ صفحہ ۱ تا ۲ سیکنڈ میں فوراً محفوظ ہو جائے گا (ہوم ورک یا سبق کے لیے بہترین)"
                    : "Exports only the page currently on screen in 1-2 seconds"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleExportCurrentPage}
                disabled={isWorking}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer whitespace-nowrap"
              >
                {isWorking && exportingPages?.length === 1 && exportingPages[0] === currentPage ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileText className="h-4 w-4" />
                )}
                <span>{ur ? "یہ صفحہ ڈاؤن لوڈ کریں" : "Download This Page"}</span>
              </button>
            </div>
          </div>

          {/* Section 3: CHAPTER-WISE DOWNLOADS */}
          <div className="space-y-2.5">
            <h4
              className={`text-xs font-bold text-amber-950 uppercase tracking-wider ${ur ? "urdu text-sm" : ""}`}
            >
              {ur ? "📚 ابواب کے لحاظ سے الگ الگ پی ڈی ایف:" : "📚 Chapter-wise Lesson Booklets:"}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {chapters.map((ch, idx) => (
                <div
                  key={ch.id}
                  className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-3 shadow-2xs hover:bg-amber-50/50 transition-all"
                >
                  <div className="pe-2">
                    <span className="text-[0.65rem] font-bold text-amber-700">
                      {ur ? `باب نمبر ${idx + 1}` : `Chapter ${idx + 1}`}
                    </span>
                    <p
                      className={`text-xs font-bold text-stone-800 truncate max-w-[190px] ${ur ? "urdu" : ""}`}
                    >
                      {ch.title[lang]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleExportChapter(ch.id, ch.title[lang])}
                    disabled={isWorking}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[0.7rem] font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3 w-3" />
                    <span>{ur ? "ڈاؤن لوڈ" : "PDF"}</span>
                  </button>
                </div>
              ))}

              {/* Certificate Dedicated Export */}
              <div className="flex items-center justify-between rounded-xl border border-amber-300 bg-amber-50/50 p-3 shadow-2xs hover:bg-amber-100/50 transition-all">
                <div className="pe-2">
                  <span className="text-[0.65rem] font-bold text-amber-700">
                    {ur ? "انعامی سند" : "Official Award"}
                  </span>
                  <p className={`text-xs font-bold text-amber-950 ${ur ? "urdu" : ""}`}>
                    {ur ? "سندِ فراغت و انعامی ستارے" : "Completion Certificate"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportCertificate}
                  disabled={isWorking}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-400 bg-amber-600 px-2.5 py-1.5 text-[0.7rem] font-bold text-white hover:bg-amber-700 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                >
                  <Award className="h-3 w-3" />
                  <span>{ur ? "سند PDF" : "Certificate"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Section 4: BROWSER HIGH-RES VECTOR PRINT */}
          <div className="rounded-xl border border-stone-300 bg-stone-50 p-3.5 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Printer className="h-4 w-4 text-stone-700" />
                  <span className={`text-xs font-bold text-stone-900 ${ur ? "urdu" : ""}`}>
                    {ur ? "براؤزر ویکٹر پرنٹ / پی ڈی ایف" : "Browser Vector Print / PDF"}
                  </span>
                </div>
                <p className="text-[0.7rem] text-stone-600">
                  {ur
                    ? "براؤزر کے ڈائیلاگ سے براہِ راست اعلیٰ ترین ویکٹر کوالٹی میں پرنٹ یا پی ڈی ایف محفوظ کریں"
                    : "Direct vector printing using browser print dialog (Ctrl+P)"}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNativePrint}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 shadow-xs hover:bg-stone-100 cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5 text-stone-600" />
                <span>{ur ? "پرنٹ ڈائیلاگ کھولیں" : "Open Print Dialog"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-amber-200 bg-amber-50/80 px-5 py-3 text-xs text-stone-600">
          <span>{ur ? "انٹرنیشنل لرن قرآن اکیڈمی" : "International Learn Quran Academy"}</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-amber-300 bg-white px-3 py-1 font-semibold text-stone-700 hover:bg-amber-100 cursor-pointer"
          >
            {ur ? "بند کریں" : "Close"}
          </button>
        </div>
      </div>

      {/* OFF-SCREEN STAGING AREA FOR HTML2PDF CAPTURE */}
      {exportingPages && exportingPages.length > 0 && (
        <div
          ref={stagingRef}
          id="pdf-staging-element"
          className="fixed -left-[9999px] top-0 w-[794px] bg-[#FAF8F5] text-[#2C2416] p-4 pointer-events-none"
          style={{ width: "794px", minWidth: "794px", maxWidth: "794px" }}
          dir={ur ? "rtl" : "ltr"}
        >
          {exportingPages.map((pageIdx) => (
            <div
              key={pageIdx}
              className="pdf-page-container mb-6 bg-[#FFFDF9] rounded-xs overflow-hidden shadow-sm"
              style={{
                minHeight: "1080px",
                pageBreakAfter: "always",
                breakAfter: "page",
              }}
            >
              <PageView page={pages[pageIdx]} lang={lang} index={pageIdx} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
