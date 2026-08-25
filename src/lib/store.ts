import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "en" | "ur";
export type ViewMode = "scroll" | "flip";
export type DrawingTool = "none" | "pencil" | "highlighter" | "eraser";

type BookState = {
  lang: Lang;
  page: number;
  zoom: number;
  fontSize: number; // in percentage e.g. 100
  viewMode: ViewMode;
  soundEnabled: boolean;
  hideTopBar: boolean;
  hideJumpBar: boolean;
  studentName: string;
  earnedStars: number;
  scores: Record<string, { stars: number; correct: number; total: number }>;

  // Drawing & Annotation tools in toolbar
  activeTool: DrawingTool;
  pencilColor: string;
  highlighterColor: string;
  brushSize: number;
  clearTrigger: number;

  setLang: (l: Lang) => void;
  setPage: (p: number) => void;
  setZoom: (z: number) => void;
  setFontSize: (s: number) => void;
  setViewMode: (m: ViewMode) => void;
  setSoundEnabled: (e: boolean) => void;
  setHideTopBar: (h: boolean) => void;
  setHideJumpBar: (h: boolean) => void;
  setStudentName: (name: string) => void;
  setEarnedStars: (stars: number) => void;
  saveScore: (id: string, correct: number, total: number) => void;

  setActiveTool: (t: DrawingTool) => void;
  setPencilColor: (c: string) => void;
  setHighlighterColor: (c: string) => void;
  setBrushSize: (s: number) => void;
  clearCurrentPageDrawings: () => void;
};

export const useBook = create<BookState>()(
  persist(
    (set) => ({
      lang: "ur",
      page: 0,
      zoom: 1,
      fontSize: 100,
      viewMode: "scroll",
      soundEnabled: true,
      hideTopBar: false,
      hideJumpBar: false,
      studentName: "Talib-e-Ilm",
      earnedStars: 27,
      scores: {},

      activeTool: "none",
      pencilColor: "#1e293b",
      highlighterColor: "#fde047",
      brushSize: 3,
      clearTrigger: 0,

      setLang: (lang) => set({ lang }),
      setPage: (page) => set({ page }),
      setZoom: (zoom) => set({ zoom: Math.min(1.5, Math.max(0.6, zoom)) }),
      setFontSize: (fontSize) => set({ fontSize: Math.min(130, Math.max(85, fontSize)) }),
      setViewMode: (viewMode) => set({ viewMode }),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setHideTopBar: (hideTopBar) => set({ hideTopBar }),
      setHideJumpBar: (hideJumpBar) => set({ hideJumpBar }),
      setStudentName: (studentName) => set({ studentName }),
      setEarnedStars: (earnedStars) => set({ earnedStars: Math.max(0, Math.min(27, earnedStars)) }),

      setActiveTool: (activeTool) => set({ activeTool }),
      setPencilColor: (pencilColor) => set({ pencilColor }),
      setHighlighterColor: (highlighterColor) => set({ highlighterColor }),
      setBrushSize: (brushSize) => set({ brushSize }),
      clearCurrentPageDrawings: () => set((s) => ({ clearTrigger: s.clearTrigger + 1 })),

      saveScore: (id, correct, total) =>
        set((s) => {
          const ratio = total ? correct / total : 0;
          const stars = ratio >= 0.9 ? 3 : ratio >= 0.65 ? 2 : ratio > 0 ? 1 : 0;
          const prev = s.scores[id];
          if (prev && prev.stars >= stars) return s;
          return { scores: { ...s.scores, [id]: { stars, correct, total } } };
        }),
    }),
    { name: "ikhlaqiat-o-ibadat-v2" },
  ),
);
