"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short, silent product clip. It loads and plays only while it is on screen, and can be
 * paused. Visitors who ask for less motion see its first frame until they press play.
 */
export function Clip({
  name,
  label,
  width,
  height,
  className,
}: {
  /** File name in /clips, without its ending: a video and its first frame. */
  name: string;
  label: string;
  width: number;
  height: number;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  /** What the visitor chose; until then the clip plays unless they prefer less motion. */
  const chosen = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        const wanted = chosen.current ? chosen.current === "play" : !lessMotion.matches;
        // The first frame stays up when the browser refuses to play on its own.
        if (entry?.isIntersecting && wanted) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    chosen.current = video.paused ? "play" : "pause";
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <div className="clip">
      <video
        ref={ref}
        src={`/clips/${name}.mp4`}
        poster={`/clips/${name}.jpg`}
        aria-label={label}
        width={width}
        height={height}
        className={className}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="clip-toggle"
        onClick={toggle}
        aria-label={playing ? `Pause clip: ${label}` : `Play clip: ${label}`}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
        </svg>
      </button>
    </div>
  );
}
