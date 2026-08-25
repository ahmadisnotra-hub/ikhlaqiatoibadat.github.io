import React, { useEffect, useRef, useState, useCallback } from "react";
import { useBook } from "@/lib/store";

export function PageAnnotationOverlay({ pageIndex }: { pageIndex: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const activeTool = useBook((s) => s.activeTool);
  const pencilColor = useBook((s) => s.pencilColor);
  const highlighterColor = useBook((s) => s.highlighterColor);
  const brushSize = useBook((s) => s.brushSize);
  const clearTrigger = useBook((s) => s.clearTrigger);
  const currentPage = useBook((s) => s.page);

  // Resize canvas according to container
  const updateSize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // Preserve existing drawing when resizing
    if (canvas.width !== rect.width || canvas.height !== rect.height) {
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = canvas.width;
      tempCanvas.height = canvas.height;
      const tempCtx = tempCanvas.getContext("2d");
      if (tempCtx && canvas.width > 0 && canvas.height > 0) {
        tempCtx.drawImage(canvas, 0, 0);
      }

      canvas.width = rect.width;
      canvas.height = rect.height;

      const ctx = canvas.getContext("2d");
      if (ctx && tempCanvas.width > 0 && tempCanvas.height > 0) {
        ctx.drawImage(tempCanvas, 0, 0, rect.width, rect.height);
      }
    }
  }, []);

  useEffect(() => {
    updateSize();
    const ro = new ResizeObserver(() => updateSize());
    if (containerRef.current) {
      ro.observe(containerRef.current);
    }
    return () => ro.disconnect();
  }, [updateSize]);

  // Clear if this is the active page and clear was triggered
  useEffect(() => {
    if (clearTrigger > 0 && currentPage === pageIndex) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [clearTrigger, currentPage, pageIndex]);

  const getCoordinates = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? (e.touches[0]?.clientX ?? 0) : e.clientX;
    const clientY = "touches" in e ? (e.touches[0]?.clientY ?? 0) : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const applyToolStyle = (ctx: CanvasRenderingContext2D) => {
    if (activeTool === "pencil") {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = pencilColor;
      ctx.lineWidth = brushSize;
      ctx.globalAlpha = 0.95;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    } else if (activeTool === "highlighter") {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = highlighterColor;
      ctx.lineWidth = Math.max(22, brushSize * 8);
      ctx.globalAlpha = 0.28; // Completely transparent, crystal-clear fluorescent tint
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    } else if (activeTool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = Math.max(26, brushSize * 9);
      ctx.globalAlpha = 1.0;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
  };

  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    if (activeTool === "none") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    lastPosRef.current = { x, y };

    applyToolStyle(ctx);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.1, y + 0.1);
    ctx.stroke();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || activeTool === "none" || !lastPosRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { x, y } = getCoordinates(e);

    applyToolStyle(ctx);

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();

    lastPosRef.current = { x, y };
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    lastPosRef.current = null;
  };

  const isInteractive = activeTool !== "none";

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 z-20 overflow-hidden ${
        isInteractive ? "pointer-events-auto" : "pointer-events-none"
      }`}
      style={{ touchAction: isInteractive ? "none" : "auto" }}
    >
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        onTouchCancel={stopDrawing}
        className={`h-full w-full ${
          activeTool === "pencil"
            ? "cursor-crosshair"
            : activeTool === "highlighter"
              ? "cursor-cell"
              : activeTool === "eraser"
                ? "cursor-pointer"
                : ""
        }`}
        style={{
          mixBlendMode: "multiply",
        }}
      />
    </div>
  );
}
