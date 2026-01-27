"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { DEADLINE } from "@/lib/constants";
import { isDeadlinePassed } from "../../lib/constants";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
const TARGET = "ORIENTATION";

export default function Hero() {
  const isReload =
    typeof performance !== "undefined" &&
    performance.getEntriesByType("navigation")[0]?.entryType === "reload";

  const shouldAnimate = !isReload;

  const [scrambledText, setScrambledText] = useState(
    shouldAnimate ? "" : TARGET,
  );
  const [showContent, setShowContent] = useState(!shouldAnimate);

  /* -----------------------------
     SCRAMBLE (ONLY IF ANIMATING)
  ------------------------------*/
  useEffect(() => {
    if (!shouldAnimate) return;

    let iteration = 0;

    const id = setInterval(() => {
      setScrambledText(
        TARGET.split("")
          .map((_, i) =>
            i < iteration
              ? TARGET[i]
              : CHARS[Math.floor(Math.random() * CHARS.length)],
          )
          .join(""),
      );

      iteration = Math.min(iteration + 1, TARGET.length);
    }, 50);

    return () => clearInterval(id);
  }, [shouldAnimate]);

  /* -----------------------------
     TIMELINE (ONLY IF ANIMATING)
  ------------------------------*/
  useEffect(() => {
    if (!shouldAnimate) return;

    const t = setTimeout(() => {
      setScrambledText(TARGET);
      setShowContent(true);
    }, 600);

    return () => clearTimeout(t);
  }, [shouldAnimate]);

  return (
    <main className="mx-auto relative overflow-x-hidden w-screen lg:min-h-[calc(100vh-40px)]">
      {/* TEXT */}
      <div className="px-8 pt-12 lg:py-12 flex flex-col relative z-2">
        <h1 className="text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none whitespace-nowrap">
          {scrambledText}
        </h1>

        <div
          className={
            shouldAnimate
              ? `transition-all duration-500 ease-out ${
                  showContent
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-8"
                }`
              : "opacity-100 translate-y-0"
          }
        >
          <div className="text-[clamp(1.2rem,2.5vw,2.8rem)] tracking-wide">
            Inductions &apos;26
          </div>

          <p className="mt-6 max-w-xl">
            Annual freshman fellowship ceremony of NIT Trichy. The team makes
            sure that every freshman feels welcomed, guided, and excited to
            start their college journey from day one. Now you can be part of a
            close-knit team that works hard, has fun and creates unforgettable
            memories for the freshers. A million memories await you!
          </p>

          <Link
            href="/apply"
            className="mt-10 px-10 py-4 block w-fit text-sm tracking-widest bg-black text-white hover:bg-neutral-800 transition-colors"
          >
            Apply Now
          </Link>

          <div className="mt-6 text-sm">
            <span className="text-neutral-500 uppercase tracking-widest">
              Deadline
            </span>
            <div className={"font-medium"}>
              <span className={isDeadlinePassed() ? "line-through" : ""}>
                {DEADLINE.toLocaleDateString('en-US', {
                  day: "numeric",
                  month: "long",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                })} IST
              </span>{' '}
              {isDeadlinePassed() && "Expired"}
            </div>
          </div>

        </div>
      </div>

      {/* GIF */}
      <Image
        width={600}
        height={400}
        src="/car.gif"
        alt="Car animation"
        draggable={false}
        className="-mt-12 w-full md:max-w-150 lg:max-w-200 lg:absolute lg:bottom-4 lg:right-4"
      />
    </main>
  );
}
