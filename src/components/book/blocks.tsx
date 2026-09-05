import type { Block, Bi } from "@/data/book";
import type { Lang } from "@/lib/store";
import { strings } from "@/data/book";
import { ArabicCounting100 } from "./ArabicCounting100";

export function isUrdu(lang: Lang) {
  return lang === "ur";
}

export function textClass(lang: Lang) {
  return isUrdu(lang) ? "urdu text-[0.95rem]" : "font-body text-[1.02rem] leading-[1.75]";
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-2 inline-block border border-ink px-2 py-0.5 font-display text-[0.62rem] tracking-[0.22em] uppercase">
      {children}
    </span>
  );
}

// Safely resolve bilingual string object without crashing on undefined/null
export function pickBi(b?: Partial<Bi> | string | null, lang: Lang = "en"): string {
  if (!b) return "";
  if (typeof b === "string") return b;
  return b[lang] || b.en || b.ur || "";
}

export function BlockView({ block, lang }: { block: Block; lang: Lang }) {
  if (!block) return null;
  const ur = isUrdu(lang);
  const tc = textClass(lang);
  const pick = (b?: Partial<Bi> | string | null) => pickBi(b, lang);

  switch (block.t) {
    case "h":
      return (
        <h3
          className={`clear-both mt-4 mb-2 font-display text-lg font-semibold tracking-wide ${ur ? "urdu" : ""}`}
        >
          {pick(block.text)}
          <span className="mt-1 block h-px w-16 bg-ink" />
        </h3>
      );

    case "p":
      return <p className={`mb-3 text-justify ${tc}`}>{pick(block.text)}</p>;

    case "img": {
      const floatSide = ur ? (block.side === "left" ? "right" : "left") : block.side;
      return (
        <figure
          className={`mb-3 w-[44%] max-w-[210px] ${
            floatSide === "left" ? "float-left mr-4" : "float-right ml-4"
          }`}
        >
          <img
            src={block.src}
            alt={pick(block.alt)}
            loading="lazy"
            width={1024}
            height={768}
            className="h-auto w-full border-2 border-ink"
          />
          <figcaption
            className={`mt-1 border-b border-rule pb-1 text-[0.66rem] text-ink-soft ${ur ? "urdu" : ""}`}
          >
            {pick(block.alt)}
          </figcaption>
        </figure>
      );
    }

    case "ayah":
    case "quran" as unknown as "ayah": {
      const b = block as unknown as {
        ar?: string;
        ayah?: { ar?: string; en?: string; ur?: string };
        ref?: Bi;
        text?: Bi;
      };
      const arabic = b.ar || b.ayah?.ar || "";
      const translation = b.text
        ? pick(b.text)
        : b.ayah
          ? pick({ en: b.ayah.en || "", ur: b.ayah.ur || "" })
          : "";
      const refText = b.ref ? pick(b.ref) : "";

      return (
        <div className="clear-both my-4 border-y-2 border-ink py-3 text-center bg-emerald-50/40 px-3 rounded-xs">
          <Label>{strings.ayah[lang]}</Label>
          {arabic && (
            <p className="arabic mb-2 text-2xl font-bold text-emerald-950" dir="rtl" lang="ar">
              {arabic}
            </p>
          )}
          {translation && <p className={`mb-1 ${tc}`}>{translation}</p>}
          {refText && (
            <p
              className={`text-[0.7rem] tracking-wide text-ink-soft ${ur ? "urdu" : "font-display"}`}
            >
              {refText}
            </p>
          )}
        </div>
      );
    }

    case "hadith": {
      const b = block as unknown as {
        ref?: Bi;
        source?: Bi;
        text?: Bi;
        narrator?: Bi;
      };
      const narratorText = b.narrator ? pick(b.narrator) : null;
      const refText = b.ref ? pick(b.ref) : b.source ? pick(b.source) : "";

      return (
        <div className="clear-both my-4 border-l-4 border-amber-600 bg-amber-50/40 px-4 py-3 rounded-r-sm">
          <Label>{strings.hadith[lang]}</Label>
          {narratorText && (
            <p className={`mb-1 text-xs font-semibold text-amber-900 ${ur ? "urdu" : ""}`}>
              {narratorText}:
            </p>
          )}
          <p className={`mb-1 ${tc}`}>{pick(b.text)}</p>
          {refText && (
            <p className={`text-[0.7rem] text-ink-soft ${ur ? "urdu" : "font-display"}`}>
              {refText}
            </p>
          )}
        </div>
      );
    }

    case "story":
      return (
        <div className="clear-both my-4 border-2 border-dashed border-ink px-4 py-3 bg-white/60 rounded-sm">
          <Label>{strings.story[lang]}</Label>
          <h4 className={`mb-1 font-display text-base font-semibold ${ur ? "urdu" : ""}`}>
            {pick(block.title)}
          </h4>
          <p className={`text-justify ${tc}`}>{pick(block.text)}</p>
        </div>
      );

    case "callout":
      return (
        <div className="clear-both my-4 rounded-md border border-amber-400 bg-amber-50/80 px-4 py-3 shadow-2xs">
          <h4
            className={`mb-1 font-display text-sm font-bold text-amber-950 flex items-center gap-1.5 ${ur ? "urdu text-base" : ""}`}
          >
            <span>✨</span>
            <span>{pick(block.title)}</span>
          </h4>
          <p className={`text-justify text-stone-800 ${tc}`}>{pick(block.text)}</p>
        </div>
      );

    case "apply":
      return (
        <div className="clear-both my-4 border-2 border-ink px-4 py-3 bg-white/70 rounded-xs">
          <Label>{strings.apply[lang]}</Label>
          <ul className="space-y-1.5">
            {block.items?.map((item, i) => (
              <li key={i} className={`flex gap-2 ${tc}`}>
                <span
                  aria-hidden
                  className="mt-1 h-2 w-2 shrink-0 rotate-45 border border-ink bg-amber-200"
                />
                <span>{pick(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "list":
      return (
        <ul className="clear-both mb-3 space-y-1.5">
          {block.items?.map((item, i) => (
            <li key={i} className={`flex gap-2 ${tc}`}>
              <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-ink" />
              <span>{pick(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className="clear-both my-4 overflow-x-auto">
          <table className="w-full border-collapse border-2 border-ink text-left">
            <thead>
              <tr>
                {block.head?.map((h, i) => (
                  <th
                    key={i}
                    className={`border border-ink bg-ink px-2 py-1 text-[0.72rem] tracking-wide text-paper uppercase ${
                      ur ? "urdu" : "font-display"
                    }`}
                  >
                    {pick(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows?.map((row, ri) => (
                <tr key={ri}>
                  {row?.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`border border-ink px-2 py-1 align-top text-[0.85rem] ${ur ? "urdu" : ""}`}
                    >
                      {pick(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "arabic-counting-100":
      return <ArabicCounting100 lang={lang} />;

    default:
      return null;
  }
}
