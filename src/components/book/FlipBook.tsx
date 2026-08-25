import { useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import { pages } from "@/data/book";
import type { Lang } from "@/lib/store";
import { playFlip } from "@/lib/sound";
import { PageView } from "./pages";

type FlipApi = { pageFlip: () => { flip: (n: number) => void; turnToPage: (n: number) => void } };

export default function FlipBook({
  lang,
  page,
  zoom,
  onPageChange,
}: {
  lang: Lang;
  page: number;
  zoom: number;
  onPageChange: (n: number) => void;
}) {
  const bookRef = useRef<FlipApi | null>(null);
  const current = useRef(page);

  useEffect(() => {
    if (page === current.current) return;
    const api = bookRef.current?.pageFlip?.();
    if (!api) return;
    current.current = page;
    api.turnToPage(page);
  }, [page]);

  return (
    <div
      className="origin-top transition-transform duration-300"
      style={{ transform: `scale(${zoom})`, direction: "ltr" }}
    >
      <div>
        <HTMLFlipBook
          ref={(el) => {
            bookRef.current = el as unknown as FlipApi | null;
          }}
          className="mx-auto shadow-page"
          style={{}}
          startPage={page}
          width={430}
          height={640}
          size="fixed"
          minWidth={300}
          maxWidth={620}
          minHeight={440}
          maxHeight={900}
          drawShadow
          flippingTime={800}
          usePortrait
          startZIndex={0}
          autoSize
          maxShadowOpacity={0.45}
          showCover
          mobileScrollSupport
          clickEventForward={false}
          useMouseEvents
          swipeDistance={30}
          showPageCorners
          disableFlipByClick
          onFlip={(e: { data: number }) => {
            current.current = e.data;
            onPageChange(e.data);
            playFlip();
          }}
        >
          {pages.map((p, i) => (
            <div key={i} className="bg-paper">
              <PageView page={p} lang={lang} index={i} onJump={onPageChange} />
            </div>
          ))}
        </HTMLFlipBook>
      </div>
    </div>
  );
}
