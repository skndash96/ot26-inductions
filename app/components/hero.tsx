"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type HeroPhase = "video" | "headline" | "content";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<HeroPhase>("video");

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
      const t = setTimeout(() => setPhase("content"), 600);
      return () => clearTimeout(t);
    }
  }, [phase]);

  return (
    <section className="px-8 py-12 mx-auto relative h-[calc(100vh-40px)] flex flex-col overflow-hidden">
      {/* VIDEO — ALWAYS PRESENT */}
      <video
        ref={videoRef}
        src="/car.webm"
        className="absolute bottom-0 right-0 w-auto h-full"
        autoPlay
        muted
        playsInline
        preload="auto"
      />

      {/* HEADLINE */}
      <h1
        className={`text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none
        transition-all duration-700 ease-out
        ${
          phase !== "video"
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        ORIENTATION
      </h1>

      {/* SUPPORTING CONTENT */}
      <div
        className={`transition-opacity duration-700 delay-200 ${
          phase === "content" ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="text-[clamp(1.2rem,2.5vw,2.8rem)] tracking-wide">
          Inductions ’26
        </div>

        <p className="mt-6 max-w-xl">
          Orientation is the entry point into the creative and technical ecosystem
          of our community. It is not a formality — it is a filter.
        </p>

        <Link
          href="/apply"
          className="mt-10 px-10 py-4 block w-fit text-sm tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors"
        >
          Apply Now
        </Link>
      </div>
    </section>
  );
}
