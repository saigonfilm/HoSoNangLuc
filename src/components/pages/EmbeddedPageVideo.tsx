"use client";

import React, { useEffect, useRef } from "react";

interface EmbeddedPageVideoProps {
  src: string;
  poster: string;
  frameClassName: string;
  isStaticPreview?: boolean;
  isActive?: boolean;
  soundEnabled?: boolean;
  staticImageSrc: string;
  staticImageStyle?: React.CSSProperties;
  alt: string;
}

export function EmbeddedPageVideo({
  src,
  poster,
  frameClassName,
  isStaticPreview,
  isActive = true,
  soundEnabled = true,
  staticImageSrc,
  staticImageStyle,
  alt,
}: EmbeddedPageVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (isStaticPreview) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let cleanupUnlock: (() => void) | null = null;

    if (!isActive) {
      video.pause();
      video.muted = true;
      return;
    }

    const tryPlayWithSound = () => {
      if (cancelled) return;
      video.muted = !soundEnabled;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (cancelled) return;
          // Browser blocked unmuted autoplay before first user gesture:
          // start muted immediately and unlock audio on the very first gesture.
          video.muted = true;
          video.play().catch(() => {});

          if (soundEnabled) {
            const unlockAudio = () => {
              if (!cancelled && videoRef.current) {
                videoRef.current.muted = false;
                videoRef.current.play().catch(() => {});
              }
              removeUnlockListeners();
            };
            const removeUnlockListeners = () => {
              window.removeEventListener("pointerdown", unlockAudio, true);
              window.removeEventListener("keydown", unlockAudio, true);
              window.removeEventListener("touchstart", unlockAudio, true);
            };
            window.addEventListener("pointerdown", unlockAudio, true);
            window.addEventListener("keydown", unlockAudio, true);
            window.addEventListener("touchstart", unlockAudio, true);
            cleanupUnlock = removeUnlockListeners;
          }
        });
      }
    };

    tryPlayWithSound();

    return () => {
      cancelled = true;
      if (cleanupUnlock) cleanupUnlock();
    };
  }, [isActive, soundEnabled, isStaticPreview]);

  return (
    <div className={frameClassName}>
      {isStaticPreview ? (
        <img
          src={staticImageSrc}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            ...staticImageStyle,
          }}
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          loop
          playsInline
          preload="auto"
        />
      )}
    </div>
  );
}
