export interface PdfExportProgress {
  status: "idle" | "rendering" | "generating" | "completed" | "error";
  percent: number;
  message: string;
}

/**
 * Configure standard options for clean high-res A4 book export
 */
export function getPdfOptions(filename: string) {
  return {
    margin: [6, 6, 6, 6] as [number, number, number, number],
    filename: filename.endsWith(".pdf") ? filename : `${filename}.pdf`,
    image: { type: "jpeg" as const, quality: 0.95 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      scrollY: 0,
      windowWidth: 794,
    },
    jsPDF: {
      unit: "mm" as const,
      format: "a4" as const,
      orientation: "portrait" as const,
      compress: true,
    },
    pagebreak: { mode: ["css", "legacy"] },
  };
}

/**
 * Export a single element (e.g. a book page) directly to a downloaded PDF file
 */
export async function downloadElementAsPdf(
  element: HTMLElement,
  filename: string,
  onProgress?: (progress: PdfExportProgress) => void,
): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    onProgress?.({
      status: "rendering",
      percent: 25,
      message: "صفحہ کا نقشہ تیار کیا جا رہا ہے… (Preparing layout…)",
    });

    const opt = getPdfOptions(filename);

    onProgress?.({
      status: "generating",
      percent: 65,
      message: "پی ڈی ایف فائل لکھی جا رہی ہے… (Rendering PDF…)",
    });

    // Dynamic import to prevent html2pdf from executing during SSR or bundle evaluation
    const html2pdfModule = await import("html2pdf.js");
    interface Html2PdfWorker {
      set: (opt: unknown) => Html2PdfWorker;
      from: (element: HTMLElement) => Html2PdfWorker;
      save: () => Promise<void>;
    }
    const html2pdf = (html2pdfModule.default ?? html2pdfModule) as unknown as () => Html2PdfWorker;

    await html2pdf().set(opt).from(element).save();

    onProgress?.({
      status: "completed",
      percent: 100,
      message: "ڈاؤن لوڈ مکمل ہو گئی! (Download Complete!)",
    });
  } catch (error) {
    console.error("PDF generation failed:", error);
    onProgress?.({
      status: "error",
      percent: 0,
      message: "پی ڈی ایف ڈاؤن لوڈ میں خرابی ہوئی۔ براہِ کرم پرنٹ آپشن استعمال کریں۔",
    });
    throw error;
  }
}

/**
 * Generate a printable popup / new tab for native vector print
 */
export function openPrintWindow(targetElementId: string = "book-print-container") {
  const element = document.getElementById(targetElementId);
  if (!element) {
    window.print();
    return;
  }

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    // Popup was blocked by browser or iframe; fallback to window.print()
    window.print();
    return;
  }

  // Copy stylesheets into the print window
  const styles = Array.from(document.querySelectorAll("style, link[rel='stylesheet']"))
    .map((el) => el.outerHTML)
    .join("\n");

  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="ur" dir="rtl">
      <head>
        <meta charset="utf-8">
        <title>Islamic Studies Book - Grade 5</title>
        ${styles}
        <style>
          @page { size: A4 portrait; margin: 8mm; }
          body { background: #faf8f5 !important; margin: 0; padding: 0; font-family: "Noto Nastaliq Urdu", serif; }
          .print-page { page-break-after: always; break-after: page; margin-bottom: 20px; }
          @media print {
            .no-print { display: none !important; }
            .print-page { page-break-after: always; break-after: page; margin-bottom: 0; }
          }
        </style>
      </head>
      <body>
        <div class="print-container">
          ${element.innerHTML}
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.focus();
              window.print();
            }, 500);
          };
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
