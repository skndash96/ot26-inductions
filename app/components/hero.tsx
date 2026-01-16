"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type HeroPhase = "video" | "headline" | "content";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
const TARGET = "ORIENTATION";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [phase, setPhase] = useState<HeroPhase>("video");
  const [scrambledText, setScrambledText] = useState("");
  const [videoStarted, setVideoStarted] = useState(false);

  /* -----------------------------
     VIDEO PLAYBACK (SOURCE OF TRUTH)
  ------------------------------*/
  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      setPhase("headline");
      return;
    }

    const advance = () => setPhase("headline");

    const startPlayback = async () => {
      try {
        video.muted = true;
        video.playbackRate = 1.5;
        await video.play();
        setVideoStarted(true); // 🔑 sync point
      } catch {
        advance();
      }
    };

    if (video.readyState >= 1) {
      startPlayback();
    } else {
      video.addEventListener("loadedmetadata", startPlayback, { once: true });
    }

    video.addEventListener("ended", advance);
    video.addEventListener("error", advance);

    return () => {
      video.removeEventListener("ended", advance);
      video.removeEventListener("error", advance);
    };
  }, []);

  /* -----------------------------
     TEXT SCRAMBLE (TRULY PARALLEL)
  ------------------------------*/
  useEffect(() => {
    if (phase !== "video" || !videoStarted) return;

    let iteration = 0;

    const id = setInterval(() => {
      setScrambledText(
        TARGET.split("").map((_, i) =>
          i < iteration
            ? TARGET[i]
            : CHARS[Math.floor(Math.random() * CHARS.length)]
        ).join("")
      );

      iteration = Math.min(iteration + 1, TARGET.length);
    }, 50);

    return () => clearInterval(id);
  }, [phase, videoStarted]);

  /* -----------------------------
     ENSURE FINAL TEXT
  ------------------------------*/
  useEffect(() => {
    if (phase !== "video") {
      setScrambledText(TARGET);
    }
  }, [phase]);

  /* -----------------------------
     HEADLINE → CONTENT DELAY
  ------------------------------*/
  useEffect(() => {
    if (phase !== "headline") return;
    const t = setTimeout(() => setPhase("content"), 400);
    return () => clearTimeout(t);
  }, [phase]);

  return (
    <main className="mx-auto relative overflow-x-hidden w-screen lg:min-h-[calc(100vh-40px)]">
      {/* TEXT */}
      <div className="px-8 pt-12 lg:py-12 flex flex-col relative z-[2]">
        <h1 className="text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none whitespace-nowrap">
          {scrambledText}
        </h1>

        <div
          className={`transition-all duration-400 ease-out ${
            phase === "content"
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-8"
          }`}
        >
          <div className="text-[clamp(1.2rem,2.5vw,2.8rem)] tracking-wide">
            Inductions &apos;26
          </div>

          <p className="mt-6 max-w-xl">
            Orientation is the entry point into the creative and technical
            ecosystem of our community. It is not a formality — it is a filter.
          </p>

          <Link
            href="/apply"
            className="mt-10 px-10 py-4 block w-fit text-sm tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors"
          >
            Apply Now
          </Link>
        </div>
      </div>

      {/* VIDEO */}
      <video
        ref={videoRef}
        src="/car.mp4"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        className="-mt-12 w-full md:max-w-150 lg:max-w-200 lg:absolute lg:bottom-4 lg:right-4"
      />
    </main>
  );
}
