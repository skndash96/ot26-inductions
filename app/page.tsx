"use client";

import Link from "next/link";
import { TEAMS, FAQS } from "@/lib/constants";
import AccordionItem from "./components/accordion-item";
import Hero from "./components/hero";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const videos = document.querySelectorAll("video.aspect-square");
    videos.forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });
  }, []);

  return (
    <>
      <div className="">
        {/* HERO */}
        <Hero />

        {/* TEAMS INTRO */}
        <section className="px-4 relative bg-[#121212] text-white text-center py-24">
          <h2 className="text-6xl font-light tracking-tight">Teams</h2>
          <p className="mt-4 max-w-xl mx-auto text-neutral-400">
            Each team operates independently, with its own standards, culture,
            and expectations. Choose carefully.
          </p>

          {TEAMS.map((t, idx) => (
            <section
              key={t.id}
              id={t.id}
              className={
                "relative py-24 max-w-7xl mx-auto grid place-items-center md:grid-cols-[3fr_5fr]"
              }
            >
              <video
                src={t.image}
                muted
                loop
                autoPlay
                playsInline
                preload="auto"
                disablePictureInPicture
                controls={false}
                aria-hidden="true"
                className="w-full aspect-square max-md:absolute max-md:top-1/2 max-md:left-1/2 max-md:-translate-x-1/2 max-md:-translate-y-1/2 max-md:w-3/4 max-md:max-w-80"
              />

              <div className="relative max-w-6xl mx-auto px-8 text-left w-full">
                <div className="team-label text-sm tracking-[0.3em] uppercase opacity-70 mb-4">
                  {String(idx + 1).padStart(2, "0")} / {t.id}
                </div>
                <h2 className="text-[clamp(3rem,8vw,8rem)] font-light tracking-tight leading-none">
                  {t.name}
                </h2>
                <p className="text-xl mt-2 opacity-90 font-light">
                  {t.subtitle}
                </p>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-90">
                  {t.description}
                </p>

                <Link
                  href="/apply"
                  style={{
                    backgroundColor: t.bgColor,
                  }}
                  className="mt-10 px-12 py-5 group inline-flex items-center text-sm tracking-widest uppercase transition-colors"
                >
                  Apply for {t.id}
                  <span className="ml-2 transform group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </Link>
              </div>
            </section>
          ))}
        </section>

        {/* FAQS */}
        <section className="">
          <div className="max-w-5xl mx-auto p-12 py-24">
            <h2 className="text-5xl font-light tracking-tight text-center">
              FAQs
            </h2>

            <div className="mt-12">
              {FAQS.map(({ question, answer }) => (
                <AccordionItem
                  key={question}
                  question={question}
                  answer={answer}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      <footer className="px-4 py-12 text-center opacity-95 text-sm">
        Made with <span className="grayscale">❤️</span> by the OTD
      </footer>
    </>
  );
}
