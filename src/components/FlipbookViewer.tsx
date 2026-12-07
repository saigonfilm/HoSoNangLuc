"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PageFlip } from "page-flip";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Film,
  LayoutGrid,
  List,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PROFILE_PAGES_META, TOC_CHAPTERS } from "@/data/pages-meta";
import { renderProfilePage, TOTAL_PAGES } from "@/components/pages";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";
import { playPageTurnSound } from "@/lib/pageTurnSound";

const BASE_PAGE_W = 794;
const BASE_PAGE_H = 1123;
const PAGE_RATIO = BASE_PAGE_W / BASE_PAGE_H;

interface LightboxItem {
  src: string;
  caption: string;
}

interface PageFlipBookProps {
  pageWidth: number;
  pageHeight: number;
  isSinglePage: boolean;
  startPage: number;
  activePage: number;
  soundEnabled: boolean;
  onFlip: (pageIndex: number) => void;
  onReady: (instance: PageFlip | null) => void;
  onNavigate: (pageIndex: number) => void;
  onImageClick: (items: LightboxItem[], startIndex: number) => void;
}

function PageFlipBook({
  pageWidth,
  pageHeight,
  isSinglePage,
  startPage,
  activePage,
  soundEnabled,
  onFlip,
  onReady,
  onNavigate,
  onImageClick,
}: PageFlipBookProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const poolRef = useRef<HTMLDivElement | null>(null);
  const onFlipRef = useRef(onFlip);
  const onReadyRef = useRef(onReady);
  const onImageClickRef = useRef(onImageClick);
  const startPageRef = useRef(startPage);

  onFlipRef.current = onFlip;
  onReadyRef.current = onReady;
  onImageClickRef.current = onImageClick;

  const scale = pageWidth / BASE_PAGE_W;
  const stageWidth = isSinglePage ? pageWidth : pageWidth * 2;

  useEffect(() => {
    const host = hostRef.current;
    const pool = poolRef.current;
    if (!host || !pool) return;

    const items = Array.from(pool.children) as HTMLElement[];
    if (items.length === 0) return;

    // Reset any leftover StPageFlip styles before initializing
    items.forEach((el) => {
      el.classList.remove(
        "stf__item",
        "--left",
        "--right",
        "--simple",
        "--hard",
        "--soft"
      );
      el.removeAttribute("style");
      el.style.width = `${pageWidth}px`;
      el.style.height = `${pageHeight}px`;
    });

    const pageFlip = new PageFlip(host, {
      width: pageWidth,
      height: pageHeight,
      size: "fixed",
      minWidth: pageWidth,
      maxWidth: pageWidth,
      minHeight: pageHeight,
      maxHeight: pageHeight,
      startPage: startPageRef.current,
      drawShadow: true,
      maxShadowOpacity: 0.48,
      flippingTime: 780,
      usePortrait: isSinglePage,
      autoSize: false,
      showCover: true,
      mobileScrollSupport: false,
      clickEventForward: true,
      useMouseEvents: true,
      swipeDistance: 25,
      showPageCorners: true,
      disableFlipByClick: false,
    });

    pageFlip.on("flip", (e) => {
      const idx = typeof e.data === "number" ? e.data : Number(e.data) || 0;
      onFlipRef.current(idx);
    });

    pageFlip.loadFromHTML(items);

    // Ensure StPageFlip wrapper fills exact host height when autoSize is false
    const wrapperEl = host.querySelector(".stf__wrapper") as HTMLElement | null;
    if (wrapperEl) {
      wrapperEl.style.width = "100%";
      wrapperEl.style.height = "100%";
    }

    onReadyRef.current(pageFlip);

    // Intercept clicks on any content image inside pages to open the Lightbox
    // without triggering StPageFlip page turns
    const findZoomableImage = (target: EventTarget | null): HTMLImageElement | null => {
      if (!(target instanceof HTMLElement)) return null;
      const frame = target.closest(".photo-frame, .toc-left-card");
      if (frame) {
        const img = frame.querySelector("img");
        if (img && !img.classList.contains("cover-bg-photo")) return img;
      }
      if (
        target instanceof HTMLImageElement &&
        target.getAttribute("src")?.startsWith("/assets/images/") &&
        !target.classList.contains("cover-bg-photo")
      ) {
        return target;
      }
      return null;
    };

    const getImageCaption = (img: HTMLImageElement): string => {
      const frame = img.closest(".photo-frame, .toc-left-card");
      const capEl = frame?.querySelector(".photo-caption, .toc-left-card-label");
      return (
        capEl?.textContent?.trim() ||
        img.getAttribute("alt")?.trim() ||
        "Hình ảnh Hồ sơ Năng lực Sài Gòn Phim"
      );
    };

    const blockFlipOnPhoto = (e: Event) => {
      if (findZoomableImage(e.target)) {
        e.stopPropagation();
      }
    };

    const handlePhotoClick = (e: MouseEvent) => {
      const clickedImg = findZoomableImage(e.target);
      if (!clickedImg) return;
      e.preventDefault();
      e.stopPropagation();

      // Collect all zoomable images on the same page so user can browse prev/next
      const pageEl = clickedImg.closest(".profile-page");
      const allImgs = pageEl
        ? Array.from(
            pageEl.querySelectorAll<HTMLImageElement>(
              'img[src^="/assets/images/"]:not(.cover-bg-photo)'
            )
          )
        : [clickedImg];

      const gallery: LightboxItem[] = allImgs.map((img) => ({
        src: img.getAttribute("src") || img.src,
        caption: getImageCaption(img),
      }));
      const idx = Math.max(0, allImgs.indexOf(clickedImg));
      onImageClickRef.current(gallery, idx);
    };

    host.addEventListener("mousedown", blockFlipOnPhoto, true);
    host.addEventListener("pointerdown", blockFlipOnPhoto, true);
    host.addEventListener("touchstart", blockFlipOnPhoto, true);
    host.addEventListener("click", handlePhotoClick, true);

    return () => {
      host.removeEventListener("mousedown", blockFlipOnPhoto, true);
      host.removeEventListener("pointerdown", blockFlipOnPhoto, true);
      host.removeEventListener("touchstart", blockFlipOnPhoto, true);
      host.removeEventListener("click", handlePhotoClick, true);
      onReadyRef.current(null);

      // Neuter StPageFlip's infinite requestAnimationFrame render loop so
      // React Strict Mode / resizes never have a destroyed instance touching DOM
      const internal = pageFlip as unknown as {
        render?: {
          render?: () => void;
          drawFrame?: () => void;
          leftPage?: unknown;
          rightPage?: unknown;
          flippingPage?: unknown;
          bottomPage?: unknown;
        };
      };
      if (internal.render) {
        internal.render.render = () => {};
        internal.render.drawFrame = () => {};
        internal.render.leftPage = null;
        internal.render.rightPage = null;
        internal.render.flippingPage = null;
        internal.render.bottomPage = null;
      }

      // Move React-managed leaf nodes back into poolRef BEFORE destroy()
      items.forEach((el) => {
        el.classList.remove(
          "stf__item",
          "--left",
          "--right",
          "--simple",
          "--hard",
          "--soft"
        );
        el.removeAttribute("style");
        pool.appendChild(el);
      });
      try {
        pageFlip.destroy();
      } catch {
        // Ignore teardown errors if DOM was already detached
      }
      host.classList.remove("stf__parent");
      host.innerHTML = "";
    };
  }, [pageWidth, pageHeight, isSinglePage]);

  return (
    <>
      <div
        ref={hostRef}
        className="book-frame-shadow"
        style={{
          width: stageWidth,
          height: pageHeight,
        }}
      />
      <div ref={poolRef} style={{ display: "none" }} aria-hidden="true">
        {PROFILE_PAGES_META.map((meta) => {
          const isCover = meta.index === 0 || meta.index === TOTAL_PAGES - 1;
          const isLeft = meta.index > 0 && meta.index % 2 === 1;
          const sideClass = isCover
            ? meta.index === 0
              ? "is-cover cover-front"
              : "is-cover cover-back"
            : isLeft
              ? "leaf-left"
              : "leaf-right";

          return (
            <div
              key={meta.pageNumber}
              className={`flipbook-leaf ${sideClass}`}
              data-density={isCover ? "hard" : "soft"}
            >
              <div
                className="flipbook-leaf-scaler"
                style={{
                  zoom: scale,
                }}
              >
                {renderProfilePage(meta.index, onNavigate, {
                  activePage,
                  soundEnabled,
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function FlipbookViewer() {
  const appRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipbookRef = useRef<PageFlip | null>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [pageInput, setPageInput] = useState("1");
  const [mounted, setMounted] = useState(false);

  // Viewport & layout sizing
  const [viewport, setViewport] = useState({ w: 1280, h: 780 });
  const [forceSinglePage, setForceSinglePage] = useState(false);

  // Controls
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Panels & modals
  const [showToc, setShowToc] = useState(false);
  const [showThumbs, setShowThumbs] = useState(false);
  const [activeVideo, setActiveVideo] = useState<"dau" | "cuoi" | null>(null);
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [showHint, setShowHint] = useState(true);

  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  // Measure viewport cleanly with ResizeObserver
  useEffect(() => {
    setMounted(true);

    const updateSize = () => {
      if (stageRef.current) {
        setViewport({
          w: stageRef.current.clientWidth,
          h: stageRef.current.clientHeight,
        });
      } else {
        setViewport({
          w: window.innerWidth,
          h: Math.max(460, window.innerHeight - 140),
        });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", updateSize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  // Auto-hide the first-visit hint after 5.5s or on first flip
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 5500);
    return () => clearTimeout(timer);
  }, []);

  // Sync fullscreen status
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Compute responsive single/double mode & exact A4 page dimensions
  const isNarrowScreen = viewport.w < 820;
  const isSinglePage = isNarrowScreen || forceSinglePage;

  const { pageWidth, pageHeight } = useMemo(() => {
    const padX = isNarrowScreen ? 24 : 116;
    const padY = isNarrowScreen ? 16 : 20;
    const availW = Math.max(240, viewport.w - padX);
    const availH = Math.max(320, viewport.h - padY);

    const maxSingleW = isSinglePage ? availW : availW / 2;
    let h = availH;
    let w = h * PAGE_RATIO;

    if (w > maxSingleW) {
      w = maxSingleW;
      h = w / PAGE_RATIO;
    }

    // Clamp crisp integer pixel dimensions up to full 794px A4 width
    const finalW = Math.max(220, Math.min(BASE_PAGE_W, Math.floor(w)));
    const finalH = Math.floor(finalW / PAGE_RATIO);

    return { pageWidth: finalW, pageHeight: finalH };
  }, [viewport.w, viewport.h, isNarrowScreen, isSinglePage]);

  // Center the closed book cover / back cover in landscape double-page mode
  // Using marginLeft instead of CSS transform avoids GPU bitmap blur on resting text
  const coverCenterMargin = useMemo(() => {
    if (isSinglePage) return 0;
    if (currentPage === 0) return -pageWidth;
    if (currentPage >= TOTAL_PAGES - 1) return pageWidth;
    return 0;
  }, [isSinglePage, currentPage, pageWidth]);

  const handleFlipEvent = useCallback((idx: number) => {
    setCurrentPage(idx);
    setPageInput(String(idx + 1));
    setShowHint(false);
    if (soundRef.current) {
      playPageTurnSound();
    }
  }, []);

  const handleReady = useCallback((instance: PageFlip | null) => {
    flipbookRef.current = instance;
  }, []);

  const flipToPage = useCallback((targetIndex: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, targetIndex));
    setShowHint(false);
    setShowToc(false);
    setShowThumbs(false);
    const pf = flipbookRef.current;
    if (!pf) {
      setCurrentPage(clamped);
      setPageInput(String(clamped + 1));
      return;
    }
    try {
      pf.flip(clamped, "top");
    } catch {
      pf.turnToPage(clamped);
      setCurrentPage(clamped);
      setPageInput(String(clamped + 1));
    }
  }, []);

  const handlePrev = useCallback(() => {
    setShowHint(false);
    flipbookRef.current?.flipPrev("top");
  }, []);

  const handleNext = useCallback(() => {
    setShowHint(false);
    flipbookRef.current?.flipNext("top");
  }, []);

  // Auto-play slideshow timer
  useEffect(() => {
    if (!isAutoPlay) return;
    const id = setInterval(() => {
      if (currentPage >= TOTAL_PAGES - 1) {
        setIsAutoPlay(false);
        return;
      }
      flipbookRef.current?.flipNext("top");
    }, 4500);
    return () => clearInterval(id);
  }, [isAutoPlay, currentPage]);

  const handleOpenLightbox = useCallback(
    (items: LightboxItem[], startIndex: number) => {
      setLightbox({ items, index: startIndex });
      setLightboxZoom(1);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightbox(null);
    setLightboxZoom(1);
  }, []);

  const handleLightboxStep = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev || prev.items.length <= 1) return prev;
      const nextIdx =
        (prev.index + delta + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIdx };
    });
    setLightboxZoom(1);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (lightbox) {
        if (e.key === "Escape") {
          e.preventDefault();
          handleCloseLightbox();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          handleLightboxStep(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          handleLightboxStep(-1);
        } else if (e.key === "+" || e.key === "=") {
          e.preventDefault();
          setLightboxZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))));
        } else if (e.key === "-") {
          e.preventDefault();
          setLightboxZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        flipToPage(0);
      } else if (e.key === "End") {
        e.preventDefault();
        flipToPage(TOTAL_PAGES - 1);
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
      } else if (e.key === "-") {
        e.preventDefault();
        setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
      } else if (e.key === "Escape") {
        setShowToc(false);
        setShowThumbs(false);
        setActiveVideo(null);
        setZoom(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    handleNext,
    handlePrev,
    flipToPage,
    lightbox,
    handleCloseLightbox,
    handleLightboxStep,
  ]);

  const handleZoomIn = () => {
    setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
  };

  const handleResetZoom = () => {
    setZoom(1);
    if (stageRef.current) {
      stageRef.current.scrollLeft = 0;
      stageRef.current.scrollTop = 0;
    }
  };

  // Drag-to-scroll cleanly when zoomed in
  const handlePanMouseDown = (e: React.MouseEvent) => {
    if (zoom <= 1 || !stageRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: stageRef.current.scrollLeft,
      scrollTop: stageRef.current.scrollTop,
    };
  };

  const handlePanMouseMove = (e: React.MouseEvent) => {
    if (!isPanning || zoom <= 1 || !stageRef.current) return;
    stageRef.current.scrollLeft =
      panStartRef.current.scrollLeft - (e.clientX - panStartRef.current.x);
    stageRef.current.scrollTop =
      panStartRef.current.scrollTop - (e.clientY - panStartRef.current.y);
  };

  const handlePanMouseUp = () => {
    if (isPanning) setIsPanning(false);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await appRef.current?.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  };

  const handlePageInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(pageInput, 10);
    if (!Number.isNaN(num)) {
      flipToPage(num - 1);
    } else {
      setPageInput(String(currentPage + 1));
    }
  };

  // Format human-readable spread label (e.g. "01" / "02–03" / "18")
  const spreadLabel = useMemo(() => {
    if (isSinglePage || currentPage === 0 || currentPage >= TOTAL_PAGES - 1) {
      return `${String(currentPage + 1).padStart(2, "0")}`;
    }
    const left = currentPage % 2 === 1 ? currentPage : currentPage - 1;
    const right = Math.min(TOTAL_PAGES - 1, left + 1);
    return `${String(left + 1).padStart(2, "0")}–${String(right + 1).padStart(2, "0")}`;
  }, [currentPage, isSinglePage]);

  const currentMeta = PROFILE_PAGES_META[currentPage] ?? PROFILE_PAGES_META[0];
  const progressPct = ((currentPage + 1) / TOTAL_PAGES) * 100;

  return (
    <>
      <div ref={appRef} className="flipbook-app">
        <div className="viewer-ambient-glow" />

        {/* ==================== TOP HEADER ==================== */}
        <header className="viewer-header">
          <div className="viewer-brand">
            <div className="viewer-brand-logo-wrap">
              <SaigonFilmLogo height={34} withBadge />
            </div>
            <div className="viewer-brand-divider" />
            <div className="viewer-brand-text">
              <div className="viewer-brand-title">
                HỒ SƠ NĂNG LỰC — SÀI GÒN PHIM
              </div>
              <div className="viewer-brand-sub">
                {currentMeta.section} &bull; {currentMeta.title}
              </div>
            </div>
          </div>

          <div className="viewer-header-actions">
            <button
              type="button"
              className="hdr-btn"
              onClick={() => setActiveVideo("dau")}
              title="Xem Video Đầu Trang (videodau.mp4)"
            >
              <Film size={15} />
              <span className="hdr-btn-label">Video Đầu</span>
            </button>

            <button
              type="button"
              className="hdr-btn"
              onClick={() => setActiveVideo("cuoi")}
              title="Xem Video Cuối Trang (videocuoi.mp4)"
            >
              <Film size={15} />
              <span className="hdr-btn-label">Video Cuối</span>
            </button>

            <button
              type="button"
              className={`hdr-btn ${showToc ? "active" : ""}`}
              onClick={() => {
                setShowToc((v) => !v);
                setShowThumbs(false);
              }}
              title="Mở Mục lục nhanh"
            >
              <List size={15} />
              <span className="hdr-btn-label">Mục lục</span>
            </button>

            <button
              type="button"
              className="hdr-btn"
              onClick={() => window.print()}
              title="In ấn bản A4 đầy đủ 18 trang"
            >
              <Printer size={15} />
              <span className="hdr-btn-label">In A4</span>
            </button>

            <a
              href="/downloads/Ho_So_Nang_Luc_SaigonFilm_2026.pdf"
              download="Ho_So_Nang_Luc_SaigonFilm_2026.pdf"
              className="hdr-btn primary"
              title="Tải file PDF Hồ Sơ Năng Lực"
            >
              <Download size={15} />
              <span className="hdr-btn-label">Tải PDF</span>
            </a>
          </div>
        </header>

        {/* ==================== BOOK STAGE ==================== */}
        <main
          ref={stageRef}
          className={`book-stage-viewport ${zoom > 1 ? "is-zoomed" : ""}`}
          onMouseMove={handlePanMouseMove}
          onMouseUp={handlePanMouseUp}
          onMouseLeave={handlePanMouseUp}
        >
          {/* Left Side Chevron */}
          <button
            type="button"
            className="side-nav-btn prev"
            onClick={handlePrev}
            disabled={currentPage === 0}
            aria-label="Trang trước"
            title="Trang trước (←)"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Crisp Vector Zoom Container (no GPU transform blur!) */}
          <div
            className={`book-zoom-layer ${
              zoom > 1 ? (isPanning ? "is-panning" : "can-pan") : ""
            }`}
            style={{
              zoom: zoom,
            }}
            onMouseDownCapture={zoom > 1 ? handlePanMouseDown : undefined}
          >
            {/* Cover Centering Layer (marginLeft keeps 100% native Retina text sharpness) */}
            <div
              className="book-center-shift"
              style={{
                marginLeft: coverCenterMargin,
              }}
            >
              {mounted && (
                <PageFlipBook
                  key={`${isSinglePage ? "single" : "double"}-${pageWidth}x${pageHeight}`}
                  pageWidth={pageWidth}
                  pageHeight={pageHeight}
                  isSinglePage={isSinglePage}
                  startPage={currentPage}
                  activePage={currentPage}
                  soundEnabled={soundEnabled}
                  onFlip={handleFlipEvent}
                  onReady={handleReady}
                  onNavigate={flipToPage}
                  onImageClick={handleOpenLightbox}
                />
              )}
            </div>
          </div>

          {/* Right Side Chevron */}
          <button
            type="button"
            className="side-nav-btn next"
            onClick={handleNext}
            disabled={currentPage >= TOTAL_PAGES - 1}
            aria-label="Trang tiếp theo"
            title="Trang tiếp theo (→)"
          >
            <ChevronRight size={26} />
          </button>

          {/* Subtle Flip Hint on First Visit */}
          {showHint && currentPage === 0 && (
            <div className="flip-hint-pill">
              <BookOpen size={14} color="#FFD782" />
              <span>
                Kéo góc trang, bấm vào bìa hoặc dùng phím mũi tên ← → để lật
                sách
              </span>
            </div>
          )}
        </main>

        {/* ==================== BOTTOM CONTROL DOCK ==================== */}
        <footer className="viewer-dock-wrap">
          <div className="viewer-progress-track" aria-hidden="true">
            <div
              className="viewer-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="viewer-dock" role="toolbar" aria-label="Điều khiển sách lật trang">
            {/* Page Navigation */}
            <button
              type="button"
              className="dock-btn"
              onClick={() => flipToPage(0)}
              disabled={currentPage === 0}
              title="Về trang bìa (Home)"
              aria-label="Về trang bìa"
            >
              <ChevronsLeft size={17} />
            </button>
            <button
              type="button"
              className="dock-btn"
              onClick={handlePrev}
              disabled={currentPage === 0}
              title="Trang trước (←)"
              aria-label="Trang trước"
            >
              <ChevronLeft size={18} />
            </button>

            <form
              onSubmit={handlePageInputSubmit}
              className="dock-page-box"
              title="Nhập số trang và nhấn Enter"
            >
              <input
                type="text"
                inputMode="numeric"
                className="dock-page-input"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                onBlur={() => setPageInput(String(currentPage + 1))}
                aria-label="Số trang hiện tại"
              />
              <span className="dock-page-total">/ {TOTAL_PAGES}</span>
              <span
                style={{
                  fontSize: 10,
                  color: "#FFD782",
                  marginLeft: 2,
                  paddingLeft: 6,
                  borderLeft: "1px solid rgba(255,255,255,0.16)",
                }}
              >
                Tr. {spreadLabel}
              </span>
            </form>

            <button
              type="button"
              className="dock-btn"
              onClick={handleNext}
              disabled={currentPage >= TOTAL_PAGES - 1}
              title="Trang sau (→)"
              aria-label="Trang sau"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              className="dock-btn"
              onClick={() => flipToPage(TOTAL_PAGES - 1)}
              disabled={currentPage >= TOTAL_PAGES - 1}
              title="Đến bìa sau (End)"
              aria-label="Đến bìa sau"
            >
              <ChevronsRight size={17} />
            </button>

            <div className="dock-divider" />

            {/* Thumbnails & TOC */}
            <button
              type="button"
              className={`dock-btn ${showThumbs ? "active" : ""}`}
              onClick={() => {
                setShowThumbs((v) => !v);
                setShowToc(false);
              }}
              title="Xem toàn bộ trang thu nhỏ (Thumbnails)"
              aria-label="Xem trang thu nhỏ"
            >
              <LayoutGrid size={17} />
            </button>

            <button
              type="button"
              className={`dock-btn ${showToc ? "active" : ""}`}
              onClick={() => {
                setShowToc((v) => !v);
                setShowThumbs(false);
              }}
              title="Mục lục chương"
              aria-label="Mục lục"
            >
              <List size={17} />
            </button>

            <div className="dock-divider" />

            {/* Zoom Controls */}
            <button
              type="button"
              className="dock-btn"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              title="Thu nhỏ (-)"
              aria-label="Thu nhỏ"
            >
              <ZoomOut size={16} />
            </button>

            <button
              type="button"
              className="dock-zoom-label"
              onClick={handleResetZoom}
              title="Khôi phục 100%"
            >
              {Math.round(zoom * 100)}%
            </button>

            <button
              type="button"
              className="dock-btn"
              onClick={handleZoomIn}
              disabled={zoom >= 2}
              title="Phóng to (+)"
              aria-label="Phóng to"
            >
              <ZoomIn size={16} />
            </button>

            {zoom > 1 && (
              <button
                type="button"
                className="dock-btn"
                onClick={handleResetZoom}
                title="Đặt lại góc nhìn"
                aria-label="Đặt lại phóng to"
              >
                <RotateCcw size={15} />
              </button>
            )}

            <div className="dock-divider" />

            {/* Single / Double Page Mode */}
            {!isNarrowScreen && (
              <button
                type="button"
                className={`dock-btn ${forceSinglePage ? "active" : ""}`}
                onClick={() => {
                  handleResetZoom();
                  setForceSinglePage((v) => !v);
                }}
                title={
                  forceSinglePage
                    ? "Chuyển sang chế độ sách 2 trang"
                    : "Chuyển sang chế độ xem 1 trang"
                }
                aria-label="Chuyển đổi chế độ 1 trang / 2 trang"
              >
                {forceSinglePage ? (
                  <BookOpen size={17} />
                ) : (
                  <Square size={16} />
                )}
              </button>
            )}

            {/* Auto-Play */}
            <button
              type="button"
              className={`dock-btn ${isAutoPlay ? "active" : ""}`}
              onClick={() => setIsAutoPlay((v) => !v)}
              title={
                isAutoPlay
                  ? "Dừng tự động lật trang"
                  : "Tự động trình chiếu lật trang"
              }
              aria-label="Tự động lật trang"
            >
              {isAutoPlay ? <Pause size={16} /> : <Play size={16} />}
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              className="dock-btn"
              onClick={() => setSoundEnabled((v) => !v)}
              title={
                soundEnabled ? "Tắt âm thanh lật giấy" : "Bật âm thanh lật giấy"
              }
              aria-label="Âm thanh lật trang"
            >
              {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>

            {/* Fullscreen */}
            <button
              type="button"
              className="dock-btn"
              onClick={toggleFullscreen}
              title={isFullscreen ? "Thoát toàn màn hình" : "Xem toàn màn hình"}
              aria-label="Toàn màn hình"
            >
              {isFullscreen ? (
                <Minimize2 size={16} />
              ) : (
                <Maximize2 size={16} />
              )}
            </button>
          </div>
        </footer>

        {/* ==================== TOC SIDEBAR DRAWER ==================== */}
        {showToc && (
          <>
            <div
              className="drawer-backdrop"
              onClick={() => setShowToc(false)}
            />
            <aside className="toc-drawer" aria-label="Mục lục hồ sơ năng lực">
              <div className="drawer-header">
                <div>
                  <div className="drawer-title">Mục Lục Hồ Sơ</div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.55)",
                      marginTop: 2,
                    }}
                  >
                    10 Phần &bull; 18 Trang chuẩn xuất bản
                  </div>
                </div>
                <button
                  type="button"
                  className="dock-btn"
                  onClick={() => setShowToc(false)}
                  aria-label="Đóng mục lục"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="drawer-list">
                <button
                  type="button"
                  className={`drawer-toc-item ${currentPage === 0 ? "active" : ""}`}
                  onClick={() => flipToPage(0)}
                >
                  <span className="drawer-toc-num">00</span>
                  <div className="drawer-toc-body">
                    <div className="drawer-toc-name">Trang Bìa &amp; Mục Lục</div>
                    <div className="drawer-toc-desc">
                      Bìa chính Sai Gon Film Productions &amp; Danh mục nội dung
                    </div>
                  </div>
                  <span className="drawer-toc-pg">01–02</span>
                </button>

                {TOC_CHAPTERS.map((ch, i) => {
                  const nextTarget =
                    TOC_CHAPTERS[i + 1]?.targetIndex ?? TOTAL_PAGES;
                  const isActive =
                    currentPage >= ch.targetIndex && currentPage < nextTarget;
                  return (
                    <button
                      key={ch.num}
                      type="button"
                      className={`drawer-toc-item ${isActive ? "active" : ""}`}
                      onClick={() => flipToPage(ch.targetIndex)}
                    >
                      <span className="drawer-toc-num">{ch.num}</span>
                      <div className="drawer-toc-body">
                        <div className="drawer-toc-name">{ch.name}</div>
                        <div className="drawer-toc-desc">{ch.desc}</div>
                      </div>
                      <span className="drawer-toc-pg">{ch.pageLabel}</span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </>
        )}

        {/* ==================== THUMBNAILS GALLERY ==================== */}
        {showThumbs && (
          <>
            <div
              className="drawer-backdrop"
              onClick={() => setShowThumbs(false)}
            />
            <section
              className="thumbs-drawer"
              aria-label="Danh sách trang thu nhỏ"
            >
              <div className="drawer-header" style={{ padding: "12px 18px" }}>
                <div className="drawer-title">
                  Xem Nhanh Tất Cả {TOTAL_PAGES} Trang
                </div>
                <button
                  type="button"
                  className="dock-btn"
                  onClick={() => setShowThumbs(false)}
                  aria-label="Đóng danh sách trang"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="thumbs-strip">
                {PROFILE_PAGES_META.map((meta) => {
                  const isActive =
                    meta.index === currentPage ||
                    (!isSinglePage &&
                      currentPage > 0 &&
                      currentPage < TOTAL_PAGES - 1 &&
                      meta.index ===
                        (currentPage % 2 === 1
                          ? currentPage + 1
                          : currentPage - 1));

                  return (
                    <button
                      key={meta.pageNumber}
                      type="button"
                      className={`thumb-card ${isActive ? "active" : ""}`}
                      onClick={() => flipToPage(meta.index)}
                    >
                      <div className="thumb-preview-box">
                        <div className="thumb-scaler">
                          {renderProfilePage(meta.index, undefined, true)}
                        </div>
                      </div>
                      <span className="thumb-label">
                        {String(meta.pageNumber).padStart(2, "0")}.{" "}
                        {meta.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* ==================== IMAGE ZOOM LIGHTBOX MODAL ==================== */}
        {lightbox && (
          <div
            className="lightbox-overlay"
            onClick={handleCloseLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh phóng to"
          >
            <div
              className="lightbox-topbar"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-caption-pill">
                {lightbox.items.length > 1 && (
                  <span style={{ color: "#FFD782", marginRight: 8 }}>
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
                {lightbox.items[lightbox.index]?.caption}
              </div>

              <div className="lightbox-actions">
                <button
                  type="button"
                  className="dock-btn"
                  onClick={() =>
                    setLightboxZoom((z) =>
                      Math.max(1, Number((z - 0.35).toFixed(2)))
                    )
                  }
                  disabled={lightboxZoom <= 1}
                  title="Thu nhỏ (-)"
                  aria-label="Thu nhỏ ảnh"
                >
                  <ZoomOut size={16} />
                </button>
                <button
                  type="button"
                  className="dock-zoom-label"
                  onClick={() => setLightboxZoom(1)}
                  title="Khôi phục 100%"
                >
                  {Math.round(lightboxZoom * 100)}%
                </button>
                <button
                  type="button"
                  className="dock-btn"
                  onClick={() =>
                    setLightboxZoom((z) =>
                      Math.min(3, Number((z + 0.35).toFixed(2)))
                    )
                  }
                  disabled={lightboxZoom >= 3}
                  title="Phóng to (+)"
                  aria-label="Phóng to ảnh"
                >
                  <ZoomIn size={16} />
                </button>
                <div className="dock-divider" />
                <button
                  type="button"
                  className="dock-btn"
                  onClick={handleCloseLightbox}
                  title="Đóng (Esc)"
                  aria-label="Đóng xem ảnh"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {lightbox.items.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav-btn prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLightboxStep(-1);
                  }}
                  aria-label="Ảnh trước"
                  title="Ảnh trước (←)"
                >
                  <ChevronLeft size={26} />
                </button>
                <button
                  type="button"
                  className="lightbox-nav-btn next"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLightboxStep(1);
                  }}
                  aria-label="Ảnh tiếp theo"
                  title="Ảnh tiếp theo (→)"
                >
                  <ChevronRight size={26} />
                </button>
              </>
            )}

            <div
              className="lightbox-stage"
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => {
                if (e.deltaY < 0) {
                  setLightboxZoom((z) =>
                    Math.min(3, Number((z + 0.15).toFixed(2)))
                  );
                } else {
                  setLightboxZoom((z) =>
                    Math.max(1, Number((z - 0.15).toFixed(2)))
                  );
                }
              }}
            >
              <img
                src={lightbox.items[lightbox.index]?.src}
                alt={lightbox.items[lightbox.index]?.caption}
                className={`lightbox-img ${lightboxZoom > 1 ? "is-zoomed" : ""}`}
                style={{
                  transform: `scale(${lightboxZoom})`,
                  transformOrigin: "center center",
                }}
                onClick={() =>
                  setLightboxZoom((z) => (z > 1 ? 1 : 1.75))
                }
              />
            </div>
          </div>
        )}

        {/* ==================== VIDEO SHOWCASE MODAL ==================== */}
        {activeVideo && (
          <div
            className="video-modal-overlay"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="video-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="video-modal-head">
                <div>
                  <div
                    style={{ fontSize: 13.5, fontWeight: 800, color: "#fff" }}
                  >
                    {activeVideo === "dau"
                      ? "SAI GON FILM PRODUCTIONS — VIDEO ĐẦU TRANG (INTRO LOGO)"
                      : "SAI GON FILM PRODUCTIONS — VIDEO CUỐI TRANG (SHOWREEL ĐỐI TÁC)"}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.6)",
                      marginTop: 2,
                    }}
                  >
                    “Chọn lối tiên phong” — Công ty CP Công nghệ Truyền hình Sài
                    Gòn Phim
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button
                    type="button"
                    className={`hdr-btn ${activeVideo === "dau" ? "active" : ""}`}
                    onClick={() => setActiveVideo("dau")}
                    style={{ height: 30, fontSize: 11 }}
                  >
                    Video Đầu
                  </button>
                  <button
                    type="button"
                    className={`hdr-btn ${activeVideo === "cuoi" ? "active" : ""}`}
                    onClick={() => setActiveVideo("cuoi")}
                    style={{ height: 30, fontSize: 11 }}
                  >
                    Video Cuối
                  </button>
                  <button
                    type="button"
                    className="dock-btn"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Đóng video"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="video-modal-body">
                <video
                  key={activeVideo}
                  src={
                    activeVideo === "dau"
                      ? "/videos/videodau.mp4"
                      : "/videos/videocuoi.mp4"
                  }
                  controls
                  autoPlay
                  playsInline
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================== PRINT-ONLY FULL 18-PAGE A4 DOCUMENT ==================== */}
      <div className="print-document" aria-hidden="true">
        {PROFILE_PAGES_META.map((meta) => (
          <div key={meta.pageNumber} className="print-page-break">
            {renderProfilePage(meta.index, undefined, true)}
          </div>
        ))}
      </div>
    </>
  );
}
