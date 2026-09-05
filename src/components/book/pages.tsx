import type { Page } from "@/data/book";
import { chapters, images, strings, pages as allPages, topicPageIndex } from "@/data/book";
import type { Lang } from "@/lib/store";
import { useBook } from "@/lib/store";
import { BlockView, isUrdu } from "./blocks";
import { QuizView } from "./Quiz";
import { QuranLabView } from "./QuranLab";
import { CertificateView } from "./Certificate";
import { ChapterReviewView } from "./ChapterReview";
import { PageAnnotationOverlay } from "./PageAnnotationOverlay";

/* ---------- Shared frames ---------- */

export function InteriorFrame({
  children,
  lang,
  folio,
}: {
  children: React.ReactNode;
  lang: Lang;
  folio?: number;
}) {
  const ur = isUrdu(lang);
  return (
    <div className="book-paper relative h-full min-h-[820px] w-full p-2.5 sm:p-3.5 flex flex-col justify-between">
      <div className="page-border relative flex-1 w-full overflow-hidden flex flex-col justify-between rounded-xs">
        <span
          aria-hidden
          className="page-border-pattern absolute inset-x-0 top-0 h-[7px] opacity-70"
        />
        <span
          aria-hidden
          className="page-border-pattern absolute inset-x-0 bottom-0 h-[7px] opacity-70"
        />
        <div
          className="w-full flex-1 px-5 py-5 sm:px-6 sm:py-6 flex flex-col justify-between"
          dir={ur ? "rtl" : "ltr"}
          lang={ur ? "ur" : "en"}
        >
          <div className="flex-1 space-y-3">{children}</div>
          {folio ? (
            <div className="mt-4 pt-2 border-t border-amber-900/20 flex items-center justify-between text-[0.7rem] text-ink-soft">
              <span className="font-display tracking-widest text-[0.62rem] uppercase opacity-75">
                {strings.title[lang]}
              </span>
              <span className="font-display font-bold text-xs tracking-wider">
                {strings.page[lang]} {folio}
              </span>
              <span className="text-[0.62rem] opacity-75">
                {isUrdu(lang) ? "انٹرنیشنل لرن قرآن اکیڈمی" : "ILQA"}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------- Covers (no interior border) ---------- */

export function FrontCover({ lang }: { lang: Lang }) {
  const ur = isUrdu(lang);
  const studentName = useBook((s) => s.studentName);
  return (
    <div className="relative h-full min-h-[840px] sm:min-h-[880px] w-full overflow-hidden bg-stone-950 text-amber-50 flex flex-col justify-between p-6 sm:p-8 select-none">
      {/* Background with cover image & subtle overlay */}
      <img
        src={images.cover}
        alt=""
        width={1024}
        height={768}
        className="absolute inset-0 h-full w-full object-cover opacity-85 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/85 via-stone-950/45 to-stone-950/92" />

      {/* Decorative Ornate Islamic Gold Double Border Frame */}
      <div className="absolute inset-3 sm:inset-4 border-2 border-amber-400/70 rounded-xl pointer-events-none" />
      <div className="absolute inset-4 sm:inset-5 border border-amber-300/35 rounded-lg pointer-events-none" />

      {/* Corner Ornaments */}
      <span className="absolute top-4 left-4 text-amber-400/80 text-xs select-none">❖</span>
      <span className="absolute top-4 right-4 text-amber-400/80 text-xs select-none">❖</span>
      <span className="absolute bottom-4 left-4 text-amber-400/80 text-xs select-none">❖</span>
      <span className="absolute bottom-4 right-4 text-amber-400/80 text-xs select-none">❖</span>

      {/* Top Header */}
      <div className="relative z-10 text-center pt-2">
        <p className="arabic text-amber-300 text-sm sm:text-base font-bold tracking-wider drop-shadow-xs mb-1">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <p className="font-display text-[0.65rem] sm:text-[0.72rem] tracking-[0.35em] uppercase text-amber-200/90 font-semibold">
          International Learn Quran Academy
        </p>
        <span className="mx-auto mt-2 block h-0.5 w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </div>

      {/* Centerpiece Title Block */}
      <div className="relative z-10 text-center my-auto py-4 sm:py-6" dir={ur ? "rtl" : "ltr"}>
        <div className="mx-auto mb-3 flex items-center justify-center">
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full border-2 border-amber-400/90 bg-amber-950/70 p-1 shadow-xl shadow-amber-950/70 ring-2 ring-amber-300/40">
            <img
              src={images.logo}
              alt="Ikhlaqiat-o-Ibadat Logo"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>

        <h1
          className={`text-4xl sm:text-5xl leading-tight font-extrabold text-amber-100 drop-shadow-md tracking-wide ${
            ur ? "urdu leading-[1.6]" : "font-display"
          }`}
        >
          {strings.title[lang]}
        </h1>

        <div className="mx-auto my-3 flex items-center justify-center gap-2">
          <span className="h-px w-12 bg-amber-400/60" />
          <span className="text-amber-400 text-xs">✦</span>
          <span className="h-px w-12 bg-amber-400/60" />
        </div>

        <p
          className={`text-sm sm:text-base text-amber-100/95 font-medium max-w-md mx-auto leading-relaxed drop-shadow-xs ${
            ur ? "urdu text-[1.05rem]" : "font-body"
          }`}
        >
          {strings.tagline[lang]}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-900/40 px-4 py-1 backdrop-blur-xs text-[0.75rem] text-amber-200 font-semibold">
          <span>
            {ur ? "جامع نصابی ایڈیشن · عمر ۶ تا ۱۴ سال" : "Comprehensive Edition · Age 6–14"}
          </span>
        </div>

        {/* Student Name Plate on Front Cover */}
        <div className="mt-3 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/70 bg-amber-950/80 px-4 py-1.5 backdrop-blur-xs shadow-md">
            <span className="text-amber-400 text-xs">👤</span>
            <span className={`text-xs font-semibold text-amber-200/90 ${ur ? "urdu" : ""}`}>
              {ur ? "طالب علم:" : "Student:"}
            </span>
            <span className="text-xs sm:text-sm font-bold text-amber-100 tracking-wide">
              {studentName || (ur ? "طالب علم" : "Student")}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Footer & Curriculum Badges */}
      <div className="relative z-10 text-center pb-2">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
          {(ur
            ? ["📖 ۴ جامع ابواب", "✨ احادیث و آیات", "🎨 انٹرایکٹو عربی سلیٹ", "🏆 کوئز اور سند"]
            : [
                "📖 4 Chapters",
                "✨ Hadith & Ayahs",
                "🎨 Interactive Arabic Slate",
                "🏆 Quizzes & Certificate",
              ]
          ).map((item, idx) => (
            <span
              key={idx}
              className={`rounded-md border border-amber-400/40 bg-stone-900/60 px-2.5 py-0.5 text-[0.68rem] text-amber-200 font-medium ${
                ur ? "urdu" : ""
              }`}
            >
              {item}
            </span>
          ))}
        </div>

        <p
          className={`text-[0.72rem] text-amber-300/85 tracking-[0.2em] uppercase font-semibold ${
            ur ? "urdu text-xs tracking-normal" : "font-display"
          }`}
        >
          {strings.subtitle[lang]}
        </p>
      </div>
    </div>
  );
}

export function BackCover({ lang }: { lang: Lang }) {
  const ur = isUrdu(lang);
  const en = lang === "en";
  return (
    <div
      className="relative h-full min-h-[840px] sm:min-h-[880px] w-full flex flex-col justify-between bg-stone-950 p-6 sm:p-8 text-amber-50 select-none overflow-hidden"
      dir={ur ? "rtl" : "ltr"}
    >
      {/* Ornate Gold Border Frame */}
      <div className="absolute inset-3 sm:inset-4 border-2 border-amber-400/60 rounded-xl pointer-events-none" />
      <div className="absolute inset-4 sm:inset-5 border border-amber-300/30 rounded-lg pointer-events-none" />

      {/* Top Section */}
      <div className="relative z-10 pt-2">
        <h2 className={`text-2xl font-bold text-amber-200 ${ur ? "urdu" : "font-display"}`}>
          {en ? "About This Book" : "اس کتاب کے بارے میں"}
        </h2>
        <span className="mt-2 mb-3 block h-0.5 w-20 bg-amber-400/70" />
        <p
          className={`text-[0.88rem] sm:text-[0.92rem] text-stone-200 leading-relaxed ${
            ur ? "urdu text-[0.95rem] leading-[1.8]" : "font-body"
          }`}
        >
          {en
            ? "Ikhlaqiat-o-Ibadat takes young readers on a journey through faith, character, worship and the blessed Seerah. Every lesson moves from a clear concept to an authentic hadith, a story of a companion, a Quranic ayah, and practical daily actions."
            : "’’اخلاقیات و عبادات‘‘ ننھے قارئین کو ایمان، اخلاق، ارکانِ عبادت اور سیرتِ رسول ﷺ کے نورانی سفر پر لے جاتی ہے۔ ہر سبق ایک آسان تصور سے شروع ہو کر مستند حدیث، صحابی کے ایمان افروز واقعے، قرآنی آیت اور روزمرہ کے عملی نکات پر مشتمل ہے۔"}
        </p>

        <h3
          className={`mt-5 font-display text-sm tracking-[0.2em] uppercase text-amber-300 font-bold ${
            ur ? "urdu tracking-normal text-base" : ""
          }`}
        >
          {en ? "Learning Objectives & Highlights" : "تعلیمی مقاصد و خصوصیات"}
        </h3>
        <ul
          className={`mt-2.5 space-y-1.5 text-[0.82rem] sm:text-[0.85rem] text-stone-200 ${ur ? "urdu" : "font-body"}`}
        >
          {(en
            ? [
                "Recognise Allah as the One Creator and thank Him daily.",
                "Know Prophet Muhammad ﷺ, his noble family and sunnahs.",
                "Learn the blessed month of Rabi' al-Awwal & Prophetic Seerah.",
                "Practise truthfulness, trust, salam and Islamic manners.",
                "Perform salah, wudu, sawm and zakat with understanding.",
                "Master Quranic symbols, Manzils and Arabic numerals 1 to 100.",
              ]
            : [
                "اللہ تعالیٰ کو ایک خالق ماننا اور روزانہ شکر گزاری اپنانا۔",
                "پیارے نبی حضرت محمد ﷺ، اہل بیت اور سنتوں کی پہچان۔",
                "ماہِ ربیع الاول کی فضیلت اور جامع سیرت النبی ﷺ۔",
                "سچائی، امانت داری، سلام اور اسلامی آداب کی عملی مشق۔",
                "نماز، وضو، روزہ اور زکوٰۃ کو درست طریقہ سے سمجھنا۔",
                "قرآنی علامات، رکوع کے ۳ اعداد، ۷ منزلیں اور عربی گنتی (۱ تا ۱۰۰)۔",
              ]
          ).map((line, i) => (
            <li key={i} className="flex items-start gap-2">
              <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-amber-400" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 border-t border-amber-400/30 pt-4 pb-2">
        <div className="flex flex-wrap gap-2 mb-3">
          {(en
            ? ["Children 6–14", "Bilingual EN / UR", "Interactive Slate", "Official Certificate"]
            : ["بچے ۶ تا ۱۴ سال", "دو لسانی اردو / انگریزی", "انٹرایکٹو سلیٹ", "اکیڈمی سند"]
          ).map((tag) => (
            <span
              key={tag}
              className={`border border-amber-400/50 bg-stone-900/80 px-2.5 py-0.5 text-[0.7rem] text-amber-200 rounded-sm ${
                ur ? "urdu" : "font-display tracking-widest uppercase"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 pt-1">
          <p
            className={`text-[0.72rem] text-amber-300/80 tracking-[0.2em] uppercase font-semibold ${
              ur ? "urdu text-xs tracking-normal" : "font-display"
            }`}
          >
            {strings.subtitle[lang]}
          </p>
          <div className="flex items-center gap-2">
            <img
              src={images.logo}
              alt="Publisher Emblem"
              referrerPolicy="no-referrer"
              className="h-7 w-7 rounded-full border border-amber-400/80 shadow-xs object-cover"
            />
            <span className="font-display text-[0.65rem] tracking-wider text-amber-300 font-semibold">
              ILQA Press
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Table of contents ---------- */

export function TocPage({ lang, onJump }: { lang: Lang; onJump?: (index: number) => void }) {
  const ur = isUrdu(lang);
  return (
    <InteriorFrame lang={lang}>
      <h2 className={`mb-1 text-center text-2xl font-bold ${ur ? "urdu" : "font-display"}`}>
        {strings.toc[lang]}
      </h2>
      <span className="mx-auto mb-4 block h-px w-20 bg-ink" />
      <div className="space-y-4">
        {chapters.map((ch) => (
          <section key={ch.id}>
            <h3 className={`mb-1 text-[0.95rem] font-semibold ${ur ? "urdu" : "font-display"}`}>
              {ch.title[lang]}
            </h3>
            <ul className="space-y-1">
              {ch.topics.map((tp) => {
                const idx = topicPageIndex(tp.id);
                return (
                  <li key={tp.id}>
                    <button
                      type="button"
                      onClick={() => onJump?.(idx)}
                      className={`flex w-full items-baseline gap-2 text-start hover:bg-secondary ${ur ? "urdu" : "font-body"}`}
                    >
                      <span className="shrink-0">{tp.title[lang]}</span>
                      <span
                        aria-hidden
                        className="mx-1 flex-1 border-b border-dotted border-ink/60"
                      />
                      <span className="shrink-0 font-display text-[0.8rem]">{idx + 1}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <p
        className={`mt-5 border-t border-rule pt-2 text-center text-[0.7rem] text-ink-soft ${ur ? "urdu" : ""}`}
      >
        {lang === "en"
          ? `${allPages.length} pages · tap a title to jump`
          : `${allPages.length} صفحات · عنوان پر کلک کریں`}
      </p>
    </InteriorFrame>
  );
}

/* ---------- Any page ---------- */

export function PageView({
  page,
  lang,
  index,
  onJump,
}: {
  page: Page;
  lang: Lang;
  index: number;
  onJump?: (index: number) => void;
}) {
  const ur = isUrdu(lang);
  let content: React.ReactNode = null;

  if (page.kind === "cover") content = <FrontCover lang={lang} />;
  else if (page.kind === "back") content = <BackCover lang={lang} />;
  else if (page.kind === "toc")
    content = onJump ? <TocPage lang={lang} onJump={onJump} /> : <TocPage lang={lang} />;
  else if (page.kind === "quiz") {
    content = (
      <InteriorFrame lang={lang} folio={index + 1}>
        <QuizView quiz={page.quiz} lang={lang} />
      </InteriorFrame>
    );
  } else if (page.kind === "quran-lab") {
    content = (
      <InteriorFrame lang={lang} folio={index + 1}>
        <QuranLabView lang={lang} />
      </InteriorFrame>
    );
  } else if (page.kind === "certificate") {
    content = (
      <InteriorFrame lang={lang} folio={index + 1}>
        <CertificateView lang={lang} />
      </InteriorFrame>
    );
  } else if (page.kind === "chapter-review") {
    content = (
      <InteriorFrame lang={lang} folio={index + 1}>
        <ChapterReviewView data={page.data} lang={lang} />
      </InteriorFrame>
    );
  } else {
    content = (
      <InteriorFrame lang={lang} folio={index + 1}>
        <h2
          className={`mb-3 border-b-2 border-ink pb-2 text-xl font-bold ${ur ? "urdu" : "font-display"}`}
        >
          {page.title[lang]}
        </h2>
        {page.blocks.map((block, i) => (
          <BlockView key={i} block={block} lang={lang} />
        ))}
        <span className="clear-both block" />
      </InteriorFrame>
    );
  }

  return (
    <div className="relative h-full w-full">
      {content}
      <PageAnnotationOverlay pageIndex={index} />
    </div>
  );
}
