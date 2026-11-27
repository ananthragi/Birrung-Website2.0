"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

export function FeatureVideo({
  src,
  alt,
  poster,
  className,
}: {
  src: string;
  alt: string;
  poster: StaticImageData;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useInView(rootRef, { amount: 0.35, margin: "120px 0px" });
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    if (!inView) return;
    setActive(true);
  }, [inView]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active || failed) return;
    video.muted = muted;
    if (inView) {
      const play = video.play();
      if (play && typeof play.catch === "function") play.catch(() => {});
    } else {
      video.pause();
    }
  }, [active, failed, inView, muted]);

  function toggleMute() {
    setMuted((value) => !value);
  }

  return (
    <div ref={rootRef} className={["sol-photo sol-video", className].filter(Boolean).join(" ")}>
      <Image
        src={poster}
        alt={alt}
        fill
        loading="lazy"
        placeholder="blur"
        quality={70}
        sizes="(min-width: 900px) 50vw, 100vw"
        className={active && !failed ? "is-video-poster" : undefined}
      />
      {active && !failed ? (
        <video
          ref={videoRef}
          muted={muted}
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label={alt}
          onLoadedData={(event) => {
            if (event.currentTarget.videoWidth === 0) setFailed(true);
          }}
          onError={() => setFailed(true)}
        >
          <source src={src} />
          {src.endsWith(".mov") ? <source src="/videos/church1.mp4" type="video/mp4" /> : null}
        </video>
      ) : null}
      {active && !failed ? (
        <button
          type="button"
          className="sol-video-mute"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          aria-pressed={!muted}
        >
          {muted ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M16.5 12a4.5 4.5 0 0 0-2.25-3.9v2.18l2.2 2.2c.03-.16.05-.32.05-.48Zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A7.92 7.92 0 0 0 21 12c0-3.63-2.4-6.69-5.66-7.66v2.1A5.99 5.99 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H4v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.1a8.94 8.94 0 0 0 3.77-1.8L19.73 21 21 19.73 4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M3 10v4h4l5 5V5L7 10H3Zm13.5 2A4.5 4.5 0 0 0 14.25 8.1v7.8A4.5 4.5 0 0 0 16.5 12ZM14.25 4.23v2.06a5.99 5.99 0 0 1 0 11.42v2.06A7.99 7.99 0 0 0 14.25 4.23Z"
              />
            </svg>
          )}
          <span>{muted ? "Unmute" : "Mute"}</span>
        </button>
      ) : null}
    </div>
  );
}
