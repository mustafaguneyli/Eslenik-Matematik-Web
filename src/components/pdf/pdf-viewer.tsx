"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, ExternalLink, Maximize2, Minus, Plus } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

export function PDFViewer({ fileUrl }: { fileUrl: string }) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [scale, setScale] = useState(1);
  const [fitPage, setFitPage] = useState(true);
  const [containerWidth, setContainerWidth] = useState(900);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const element = canvasRef.current;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const pageProps = useMemo(() => {
    if (fitPage) {
      return {
        width: Math.max(280, Math.floor(containerWidth - 32)),
      };
    }

    return {
      scale,
    };
  }, [containerWidth, fitPage, scale]);

  const toggleFullscreen = async () => {
    if (!wrapperRef.current) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await wrapperRef.current.requestFullscreen();
  };

  return (
    <div ref={wrapperRef} className="space-y-5">
      <Card className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">PDF Görüntüleyici</p>
            <p className="text-sm text-[var(--muted)]">
              Sayfa {pageNumber} / {numPages}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setPageNumber((page) => Math.max(1, page - 1))}>
              <ChevronLeft className="h-4 w-4" />
              Önceki
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setPageNumber((page) => Math.min(numPages, page + 1))}>
              Sonraki
              <ChevronRight className="h-4 w-4" />
            </Button>

            <Button
              variant={fitPage ? "secondary" : "ghost"}
              size="sm"
              onClick={() => {
                setFitPage((value) => !value);
                if (fitPage) setScale(1);
              }}
            >
              <Expand className="h-4 w-4" />
              Sayfaya Sığdır
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setFitPage(false);
                setScale((value) => Math.max(0.8, value - 0.1));
              }}
            >
              <Minus className="h-4 w-4" />
            </Button>

            <span className="min-w-[52px] text-center text-sm font-medium text-[var(--muted)]">%{Math.round(scale * 100)}</span>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setFitPage(false);
                setScale((value) => Math.min(2.2, value + 0.1));
              }}
            >
              <Plus className="h-4 w-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={toggleFullscreen}>
              <Maximize2 className="h-4 w-4" />
              {isFullscreen ? "Çık" : "Tam Ekran"}
            </Button>

            <a href={fileUrl} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="sm">
                <ExternalLink className="h-4 w-4" />
                Yeni Sekmede Aç
              </Button>
            </a>
          </div>
        </div>

        <div ref={canvasRef} className="scrollbar-thin overflow-auto rounded-[28px] bg-[var(--surface)] p-4">
          {loadError ? (
            <div className="rounded-[24px] border border-dashed border-[var(--border)] bg-white p-6 text-sm text-[var(--muted)]">
              PDF yüklenemedi. Dosya yolunu veya yükleme durumunu kontrol et.
            </div>
          ) : (
            <Document
              file={fileUrl}
              loading={<div className="p-8 text-center text-sm text-[var(--muted)]">PDF yükleniyor...</div>}
              onLoadSuccess={({ numPages }) => {
                setNumPages(numPages);
                setLoadError(null);
              }}
              onLoadError={() => setLoadError("load-error")}
            >
              <Page
                pageNumber={pageNumber}
                className="mx-auto overflow-hidden rounded-2xl shadow-[0_18px_36px_rgba(15,23,42,0.12)]"
                {...pageProps}
              />
            </Document>
          )}
        </div>
      </Card>
    </div>
  );
}
