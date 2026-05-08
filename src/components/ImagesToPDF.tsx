"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { FiUpload, FiDownload, FiTrash2, FiChevronUp, FiChevronDown, FiX, FiRefreshCw } from "react-icons/fi";

interface Props {
  locale?: string;
}

type FitMode = "fit" | "fill" | "original";
type PageSize = "a4" | "letter" | "image";
type Orientation = "portrait" | "landscape";
type Margin = "none" | "small" | "normal";

interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
}

export default function ImagesToPDF({ locale = "es" }: Props) {
  const isEs = locale === "es";

  const [images, setImages] = useState<ImageItem[]>([]);
  const [fitMode, setFitMode] = useState<FitMode>("fit");
  const [pageSize, setPageSize] = useState<PageSize>("a4");
  const [orientation, setOrientation] = useState<Orientation>("portrait");
  const [margin, setMargin] = useState<Margin>("normal");
  const [generating, setGenerating] = useState(false);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const pdfPreviewUrlRef = useRef<string | null>(null);
  const [compressOverride, setCompressOverride] = useState<boolean | null>(null);
  const compressImages = compressOverride !== null ? compressOverride : images.length > 30;
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (pdfPreviewUrlRef.current) URL.revokeObjectURL(pdfPreviewUrlRef.current);
    };
  }, []);

  const setPreviewUrl = (url: string | null) => {
    if (pdfPreviewUrlRef.current) URL.revokeObjectURL(pdfPreviewUrlRef.current);
    pdfPreviewUrlRef.current = url;
    setPdfPreviewUrl(url);
  };

  const loadImages = useCallback((files: FileList | File[]) => {
    setPreviewUrl(null);
    const accepted = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const newItems: ImageItem[] = accepted.map((f) => ({
      id: crypto.randomUUID(),
      file: f,
      previewUrl: URL.createObjectURL(f),
      name: f.name,
    }));
    setImages((prev) => [...prev, ...newItems]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const removeImage = useCallback((id: string) => {
    setPreviewUrl(null);
    setImages((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const moveImage = useCallback((idx: number, dir: -1 | 1) => {
    setPreviewUrl(null);
    setImages((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDragStart = (idx: number) => setDragIndex(idx);
  const handleDragOver = (idx: number, e: React.DragEvent) => {
    e.preventDefault();
    setDragOverIndex(idx);
  };
  const handleDrop = (idx: number) => {
    if (dragIndex === null || dragIndex === idx) return;
    setPreviewUrl(null);
    setImages((prev) => {
      const next = [...prev];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(idx, 0, moved);
      return next;
    });
    setDragIndex(null);
    setDragOverIndex(null);
  };
  const handleDragEnd = () => {
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const generatePdf = useCallback(async () => {
    if (!images.length) return;
    setGenerating(true);
    setPreviewUrl(null);
    let doc: InstanceType<Awaited<typeof import("jspdf")>["jsPDF"]> | null = null;
    try {
      const { jsPDF } = await import("jspdf");
      const marginMm = margin === "none" ? 0 : margin === "small" ? 10 : 20;
      if (pageSize !== "image") {
        doc = new jsPDF({ orientation, unit: "mm", format: pageSize });
      }

      for (let i = 0; i < images.length; i++) {
        await new Promise<void>((r) => setTimeout(r, 0));

        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(images[i].file);
        });

        const img = new Image();
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.src = dataUrl;
        });
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        let finalUrl: string;
        let fmt: "JPEG" | "PNG" | "WEBP";
        let fw = iw, fh = ih;

        if (compressImages) {
          const MAX_DIM = 2000;
          let sw = iw, sh = ih;
          if (sw > MAX_DIM || sh > MAX_DIM) {
            const s = Math.min(MAX_DIM / sw, MAX_DIM / sh);
            sw = Math.round(sw * s);
            sh = Math.round(sh * s);
          }
          const canvas = document.createElement("canvas");
          canvas.width = sw;
          canvas.height = sh;
          const ctx = canvas.getContext("2d")!;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, sw, sh);
          ctx.drawImage(img, 0, 0, sw, sh);
          finalUrl = canvas.toDataURL("image/jpeg", 0.85);
          fmt = "JPEG";
          fw = sw;
          fh = sh;
        } else {
          const mime = images[i].file.type;
          fmt = "PNG";
          if (mime === "image/jpeg") fmt = "JPEG";
          else if (mime === "image/webp") fmt = "WEBP";
          finalUrl = dataUrl;
          if (mime === "image/gif" || mime === "image/bmp") {
            const canvas = document.createElement("canvas");
            canvas.width = iw;
            canvas.height = ih;
            canvas.getContext("2d")!.drawImage(img, 0, 0);
            finalUrl = canvas.toDataURL("image/png");
            fmt = "PNG";
          }
        }

        if (pageSize === "image") {
          const imgW = fw * 0.2646;
          const imgH = fh * 0.2646;
          if (i === 0) {
            doc = new jsPDF({ unit: "mm", format: [imgW, imgH] });
          } else {
            doc!.addPage([imgW, imgH]);
          }
          doc!.addImage(finalUrl, fmt, 0, 0, imgW, imgH);
          continue;
        }

        if (i > 0) doc!.addPage(pageSize, orientation);

        const pw = doc!.internal.pageSize.getWidth();
        const ph = doc!.internal.pageSize.getHeight();
        const areaW = pw - 2 * marginMm;
        const areaH = ph - 2 * marginMm;
        let dx: number, dy: number, dw: number, dh: number;

        if (fitMode === "fit") {
          const scale = Math.min(areaW / fw, areaH / fh);
          dw = fw * scale;
          dh = fh * scale;
          dx = marginMm + (areaW - dw) / 2;
          dy = marginMm + (areaH - dh) / 2;
        } else if (fitMode === "fill") {
          const scale = Math.max(pw / fw, ph / fh);
          dw = fw * scale;
          dh = fh * scale;
          dx = (pw - dw) / 2;
          dy = (ph - dh) / 2;
        } else {
          dw = fw * 0.2646;
          dh = fh * 0.2646;
          if (dw > pw || dh > ph) {
            const scale = Math.min(pw / dw, ph / dh);
            dw *= scale;
            dh *= scale;
          }
          dx = (pw - dw) / 2;
          dy = (ph - dh) / 2;
        }

        doc!.addImage(finalUrl, fmt, dx, dy, dw, dh);
      }

      try {
        const blob = doc!.output("blob");
        const url = URL.createObjectURL(blob);
        setPreviewUrl(url);
      } catch {
        doc!.save("images.pdf");
      }
    } catch (err) {
      console.error(err);
      try { doc?.save("images.pdf"); } catch { /* nothing */ }
    } finally {
      setGenerating(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, fitMode, pageSize, orientation, margin, compressImages]);

  const downloadGeneratedPdf = () => {
    if (!pdfPreviewUrl) return;
    const a = document.createElement("a");
    a.href = pdfPreviewUrl;
    a.download = "images.pdf";
    a.click();
  };

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.items ?? [])
        .filter((i) => i.type.startsWith("image/"))
        .map((i) => i.getAsFile())
        .filter(Boolean) as File[];
      if (files.length) loadImages(files);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [loadImages]);

  const handleImgDrop = (e: React.DragEvent) => {
    e.preventDefault();
    loadImages(e.dataTransfer.files);
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        onDrop={handleImgDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => imgInputRef.current?.click()}
        className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border/40 bg-surface/20 p-8 transition-colors hover:border-primary/40 hover:bg-primary/5"
      >
        <FiUpload className="text-3xl text-text-muted/60" />
        <div className="text-center">
          <p className="text-sm font-medium text-text-muted">
            {isEs
              ? "Arrastra imágenes aquí, haz clic o pega con Ctrl+V"
              : "Drag images here, click or paste with Ctrl+V"}
          </p>
          <p className="mt-1 text-xs text-text-muted/50">JPG, PNG, WebP, GIF, BMP</p>
        </div>
      </div>
      <input
        ref={imgInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files) loadImages(e.target.files);
          e.target.value = "";
        }}
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-lg border border-border/40 overflow-hidden text-xs">
          {(["fit", "fill", "original"] as FitMode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setFitMode(m); setPreviewUrl(null); }}
              className={`px-3 py-1.5 transition-colors capitalize ${
                fitMode === m ? "bg-primary/20 text-primary" : "bg-surface/60 text-text-muted hover:text-text"
              }`}
            >
              {m === "fit" ? (isEs ? "Ajustar" : "Fit") : m === "fill" ? (isEs ? "Rellenar" : "Fill") : "Original"}
            </button>
          ))}
        </div>

        <div className="flex items-center rounded-lg border border-border/40 overflow-hidden text-xs">
          {(["a4", "letter", "image"] as PageSize[]).map((s) => (
            <button
              key={s}
              onClick={() => { setPageSize(s); setPreviewUrl(null); }}
              className={`px-3 py-1.5 transition-colors ${
                pageSize === s ? "bg-primary/20 text-primary" : "bg-surface/60 text-text-muted hover:text-text"
              }`}
            >
              {s === "image" ? (isEs ? "Imagen" : "Image") : s.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center rounded-lg border border-border/40 overflow-hidden text-xs">
          {(["portrait", "landscape"] as Orientation[]).map((o) => (
            <button
              key={o}
              onClick={() => { setOrientation(o); setPreviewUrl(null); }}
              className={`px-3 py-1.5 transition-colors ${
                orientation === o ? "bg-primary/20 text-primary" : "bg-surface/60 text-text-muted hover:text-text"
              }`}
            >
              {o === "portrait" ? (isEs ? "Vertical" : "Portrait") : (isEs ? "Horizontal" : "Landscape")}
            </button>
          ))}
        </div>

        <div className="flex items-center rounded-lg border border-border/40 overflow-hidden text-xs">
          {(["none", "small", "normal"] as Margin[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMargin(m); setPreviewUrl(null); }}
              className={`px-3 py-1.5 transition-colors ${
                margin === m ? "bg-primary/20 text-primary" : "bg-surface/60 text-text-muted hover:text-text"
              }`}
            >
              {m === "none" ? (isEs ? "Sin margen" : "No margin") : m === "small" ? (isEs ? "Margen S" : "Small") : (isEs ? "Margen M" : "Normal")}
            </button>
          ))}
        </div>

        {images.length > 0 && (
          <button
            onClick={() => { setImages([]); setPreviewUrl(null); }}
            className="ml-auto flex items-center gap-1 rounded-lg border border-border/40 bg-surface/60 px-3 py-1.5 text-xs text-text-muted transition-colors hover:border-red-500/40 hover:text-red-400"
          >
            <FiTrash2 className="text-xs" />
            {isEs ? "Limpiar" : "Clear all"}
          </button>
        )}
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {images.map((img, idx) => (
            <div
              key={img.id}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={(e) => handleDragOver(idx, e)}
              onDrop={() => handleDrop(idx)}
              onDragEnd={handleDragEnd}
              className={`group relative cursor-grab rounded-xl border transition-all active:cursor-grabbing ${
                dragOverIndex === idx && dragIndex !== idx ? "border-primary scale-105" : "border-border/30"
              } bg-surface/40 overflow-hidden`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.previewUrl} alt={img.name} className="aspect-square w-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-between p-1.5 opacity-0 transition-opacity group-hover:opacity-100 bg-black/40">
                <div className="flex justify-end gap-1">
                  <button onClick={() => moveImage(idx, -1)} disabled={idx === 0} className="rounded bg-black/60 p-1 text-white/80 hover:text-white disabled:opacity-30">
                    <FiChevronUp className="text-xs" />
                  </button>
                  <button onClick={() => moveImage(idx, 1)} disabled={idx === images.length - 1} className="rounded bg-black/60 p-1 text-white/80 hover:text-white disabled:opacity-30">
                    <FiChevronDown className="text-xs" />
                  </button>
                  <button onClick={() => removeImage(img.id)} className="rounded bg-black/60 p-1 text-red-400 hover:text-red-300">
                    <FiX className="text-xs" />
                  </button>
                </div>
                <span className="truncate rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white/80">
                  {idx + 1}. {img.name}
                </span>
              </div>
              <span className="absolute left-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-bold text-white group-hover:opacity-0 transition-opacity">
                {idx + 1}
              </span>
            </div>
          ))}
        </div>
      )}

      {images.length > 15 && (
        <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
          compressImages ? "border-green-500/30 bg-green-500/10" : "border-amber-500/30 bg-amber-500/10"
        }`}>
          <div className="flex flex-col gap-0.5">
            <span className={`font-medium text-sm ${compressImages ? "text-green-400" : "text-amber-400"}`}>
              {compressImages
                ? (isEs ? "✓ Compresión activa" : "✓ Compression active")
                : (isEs ? "⚠ PDF grande detectado" : "⚠ Large PDF detected")}
            </span>
            <span className="text-xs text-text-muted/60">
              {compressImages
                ? (isEs ? "JPEG 85% · máx 2000px · ~10x menos memoria" : "JPEG 85% · max 2000px · ~10x less memory")
                : (isEs ? "Con muchas imágenes puede fallar. Activa la compresión." : "With many images it may fail. Enable compression.")}
            </span>
          </div>
          <label className="flex cursor-pointer items-center gap-2 select-none">
            <span className="text-xs text-text-muted">{isEs ? "Comprimir imágenes" : "Compress images"}</span>
            <div
              onClick={() => setCompressOverride(!compressImages)}
              className={`relative h-5 w-9 rounded-full transition-colors ${compressImages ? "bg-green-500" : "bg-border/60"}`}
            >
              <div className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${compressImages ? "translate-x-4" : "translate-x-0.5"}`} />
            </div>
          </label>
        </div>
      )}

      {images.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted/70">
            <span>
              <span className="text-primary font-medium">{images.length}</span>{" "}
              {isEs ? "imágenes" : "images"}
            </span>
            <span>
              <span className="text-primary font-medium">{images.length}</span>{" "}
              {isEs ? "páginas en el PDF" : "pages in PDF"}
            </span>
            <span className="text-text-muted/40">
              {isEs ? "Arrastra las tarjetas para reordenar" : "Drag cards to reorder"}
            </span>
          </div>
          <button
            onClick={generatePdf}
            disabled={generating}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {pdfPreviewUrl ? <FiRefreshCw className={generating ? "animate-spin" : ""} /> : <FiDownload />}
            {generating
              ? (isEs ? "Generando…" : "Generating…")
              : pdfPreviewUrl
              ? (isEs ? "Regenerar PDF" : "Regenerate PDF")
              : (isEs ? "Generar PDF" : "Generate PDF")}
          </button>
        </div>
      )}

      {pdfPreviewUrl && (
        <div className="rounded-xl border border-border/30 bg-surface/20 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/20">
            <span className="text-sm font-medium text-text-muted">{isEs ? "Vista previa" : "Preview"}</span>
            <button
              onClick={downloadGeneratedPdf}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-background transition-opacity hover:opacity-90"
            >
              <FiDownload className="text-xs" />
              {isEs ? "Descargar PDF" : "Download PDF"}
            </button>
          </div>
          <iframe
            src={pdfPreviewUrl}
            title={isEs ? "Vista previa del PDF" : "PDF Preview"}
            className="w-full"
            style={{ height: "520px", border: "none" }}
          />
        </div>
      )}

      {images.length === 0 && (
        <p className="text-center text-sm text-text-muted/40">
          {isEs
            ? "Sube imágenes para empezar. Puedes reordenarlas antes de generar el PDF."
            : "Upload images to start. You can reorder them before generating the PDF."}
        </p>
      )}
    </div>
  );
}
