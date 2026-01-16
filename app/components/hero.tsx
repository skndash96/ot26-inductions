"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type HeroPhase = "video" | "headline" | "content";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
const TARGET = "ORIENTATION";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<HeroPhase>("video");
  const [scrambledText, setScrambledText] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Scramble effect while video is loading/playing
  useEffect(() => {
    if (phase === "video") {
      let iteration = 0;

      intervalRef.current = setInterval(() => {
        setScrambledText(
          TARGET.split("")
            .map((char, index) => {
              if (index < iteration) {
                return TARGET[index];
              }
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join(""),
        );

        iteration += 1 / 8;

        if (iteration >= TARGET.length) {
          iteration = 0;
        }
      }, 50);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setTimeout(() => setScrambledText(TARGET), 0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [phase]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      setTimeout(() => setPhase("headline"), 0);
      return;
    }
    const advance = () => setPhase("headline");
    video.addEventListener("ended", advance);
    video.addEventListener("error", advance);
    return () => {
      video.removeEventListener("ended", advance);
      video.removeEventListener("error", advance);
    };
  }, []);

  useEffect(() => {
    if (phase === "headline") {
      const t = setTimeout(() => setPhase("content"), 400);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <main className="mx-auto relative h-[calc(100vh-40px)] overflow-x-hidden w-screen">
      <div className="px-8 py-12 flex flex-col">
        <h1
          className={`text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none transition-all duration-1000 ease-out
          ${
            phase !== "video"
              ? "opacity-100 translate-y-0"
              : "opacity-100 translate-y-0"
          }`}
        >
          {scrambledText}
        </h1>

        {/* SUPPORTING CONTENT */}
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

      <video
        id="hero-video"
        ref={videoRef}
        src="/car.webm"
        className="-mt-20 invert w-full max-w-100 sm:max-w-100 md:max-w-150 lg:max-w-200 lg:absolute lg:bottom-4 lg:right-4"
        autoPlay
        muted
        playsInline
        preload="auto"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
        const video = document.getElementById("hero-video");
        video.playbackRate = 1.5;
        video.play();
      `,
        }}
      ></script>
    </main>
  );
}
