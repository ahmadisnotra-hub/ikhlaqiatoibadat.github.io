import { useState, useRef, useEffect, useCallback } from "react";
import { Eye, SlidersHorizontal, GripVertical } from "lucide-react";
import type { Lang } from "@/lib/store";
import { useBook } from "@/lib/store";
import { isUrdu } from "./blocks";

interface Props {
  lang: Lang;
}

export function DraggableRestorePills({ lang }: Props) {
  const ur = isUrdu(lang);
  const hideTopBar = useBook((s) => s.hideTopBar);
  const hideJumpBar = useBook((s) => s.hideJumpBar);
  const setHideTopBar = useBook((s) => s.setHideTopBar);
  const setHideJumpBar = useBook((s) => s.setHideJumpBar);

  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number; startPosX: number; startPosY: number }>({
    x: 0,
    y: 0,
    startPosX: 0,
    startPosY: 0,
  });
  const hasMovedRef = useRef(false);

  // Initialize position at top-right (or top-left for RTL if desired) on mount
  useEffect(() => {
    if (typeof window !== "undefined" && position === null) {
      const initialX = Math.max(16, window.innerWidth - 300);
      const initialY = 16;
      setPosition({ x: initialX, y: initialY });
    }
  }, [position]);

  // Keep within window bounds on resize
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => {
        if (!prev) return null;
        const maxX = Math.max(
          16,
          window.innerWidth - (containerRef.current?.offsetWidth || 240) - 16,
        );
        const maxY = Math.max(
          16,
          window.innerHeight - (containerRef.current?.offsetHeight || 60) - 16,
        );
        return {
          x: Math.min(Math.max(16, prev.x), maxX),
          y: Math.min(Math.max(16, prev.y), maxY),
        };
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePointerDown = useCallback(
    (clientX: number, clientY: number) => {
      isDraggingRef.current = true;
      hasMovedRef.current = false;
      dragStartRef.current = {
        x: clientX,
        y: clientY,
        startPosX: position?.x ?? 16,
        startPosY: position?.y ?? 16,
      };
    },
    [position],
  );

  const handlePointerMove = useCallback((clientX: number, clientY: number) => {
    if (!isDraggingRef.current) return;
    const deltaX = clientX - dragStartRef.current.x;
    const deltaY = clientY - dragStartRef.current.y;

    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasMovedRef.current = true;
    }

    const newX = dragStartRef.current.startPosX + deltaX;
    const newY = dragStartRef.current.startPosY + deltaY;

    const elWidth = containerRef.current?.offsetWidth || 240;
    const elHeight = containerRef.current?.offsetHeight || 50;
    const maxX = Math.max(16, window.innerWidth - elWidth - 16);
    const maxY = Math.max(16, window.innerHeight - elHeight - 16);

    setPosition({
      x: Math.min(Math.max(16, newX), maxX),
      y: Math.min(Math.max(16, newY), maxY),
    });
  }, []);

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = () => handlePointerUp();
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => handlePointerUp();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [handlePointerMove, handlePointerUp]);

  if (!hideTopBar && !hideJumpBar) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        left: position ? `${position.x}px` : "auto",
        top: position ? `${position.y}px` : "16px",
        right: position ? "auto" : "16px",
        touchAction: "none",
      }}
      className="no-print z-50 flex select-none items-center gap-1.5 rounded-full border border-amber-400/80 bg-stone-900/90 p-1.5 shadow-2xl backdrop-blur-md transition-shadow hover:shadow-amber-500/20"
      dir="ltr"
    >
      {/* Drag handle */}
      <div
        onMouseDown={(e) => {
          e.preventDefault();
          handlePointerDown(e.clientX, e.clientY);
        }}
        onTouchStart={(e) => {
          if (e.touches.length > 0) {
            handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        className="flex h-7 items-center justify-center rounded-full px-1.5 text-stone-400 hover:text-amber-300 cursor-grab active:cursor-grabbing"
        title={ur ? "کھینچ کر کہیں بھی منتقل کریں (Drag to Move)" : "Drag to reposition anywhere"}
      >
        <GripVertical className="h-4 w-4" />
      </div>

      {/* Restore Top Toolbar */}
      {hideTopBar && (
        <button
          type="button"
          onClick={() => {
            if (!hasMovedRef.current) {
              setHideTopBar(false);
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-400 bg-amber-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-500 active:scale-95 transition-all cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>{ur ? "ٹول بار دکھائیں" : "Show Toolbar"}</span>
        </button>
      )}

      {/* Restore Jump Bar */}
      {hideJumpBar && (
        <button
          type="button"
          onClick={() => {
            if (!hasMovedRef.current) {
              setHideJumpBar(false);
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-600 bg-stone-800 px-3 py-1.5 text-xs font-bold text-amber-200 shadow-xs hover:bg-stone-700 active:scale-95 transition-all cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-amber-400" />
          <span>{ur ? "جمپ بار دکھائیں" : "Show Jump Bar"}</span>
        </button>
      )}
    </div>
  );
}
