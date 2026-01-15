"use client";

import Link from "next/link";
import { TEAMS, FAQS } from "@/lib/constants";
import AccordionItem from "./components/accordion-item";

export default function Home() {
  return (
    <>
      <main className="">
        {/* HERO */}
        <section className="px-8 py-12 mx-auto relative bg-[#4D2FB2] min-h-[100dvh] flex flex-col">
          {/* <Image
            src="/car.webp"
            alt="Car"
            className="absolute bottom-0 right-0"
            width={500}
            height={300}
          /> */}

          <video
            src="/car.webm"
            className="absolute bottom-0 right-0 w-auto h-full"
            autoPlay
            muted
            playsInline
            preload="auto"
          />

          <h1 className="font-[departure] text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none">
            ORIENTATION
          </h1>

          <div className="text-[clamp(1.2rem,2.5vw,2.8rem)] tracking-wide">
            Inductions ’26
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
        </section>

        {/* TEAMS INTRO */}
        <section className="relative bg-[#121212] py-24">
          <div className="relative max-w-6xl mx-auto px-8">
            <div className="text-white">
              <h2 className="text-6xl font-light tracking-tight">Teams</h2>
              <p className="mt-4 max-w-xl text-lg text-neutral-300">
                Each team operates independently, with its own standards,
                culture, and expectations. Choose carefully.
              </p>
            </div>
          </div>
        </section>

        {/* CONTENT TEAM */}
        <section className="relative bg-[#FF6B6B] min-h-screen flex items-center py-24 overflow-hidden">
          <video
            src="/typewriter_000.webm"
            className="absolute md:right-10 top-1/2 -translate-y-1/2 opacity-40 md:opacity-50 w-[600px] h-auto transition-all duration-500 hover:opacity-100 hover:scale-110"
            autoPlay
            muted
            playsInline
            preload="auto"
            loop
          />
          <div className="relative max-w-6xl mx-auto px-8 w-full">
            <div className="text-white">
              <div className="team-label text-sm tracking-[0.3em] uppercase opacity-70 mb-4">
                01 / Content
              </div>
              <h2 className="text-[clamp(3rem,8vw,8rem)] font-light tracking-tight leading-none">
                {TEAMS[0].name}
              </h2>
              <p className="text-xl mt-2 opacity-90 font-light">
                {TEAMS[0].subtitle}
              </p>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-90">
                {TEAMS[0].description}
              </p>
              <Link
                href="/apply"
                className="mt-12 inline-block px-12 py-5 bg-white text-black hover:bg-opacity-90 transition-all text-sm tracking-widest uppercase font-medium"
              >
                Apply for Content →
              </Link>
            </div>
          </div>
        </section>

        {/* DESIGN TEAM */}
        <section className="relative bg-[#2D5BFF] min-h-screen flex items-center py-24 overflow-hidden">
          <video
            src="/gun.webm"
            className="absolute md:right-10 top-1/2 -translate-y-1/2 opacity-40 md:opacity-50 w-[600px] h-auto transition-all duration-500 hover:opacity-100 hover:scale-110"
            autoPlay
            muted
            playsInline
            preload="auto"
            loop
          />
          <div className="relative max-w-6xl mx-auto px-8 w-full">
            <div className="text-white">
              <div className="team-label text-sm tracking-[0.3em] uppercase opacity-70 mb-4">
                02 / Design
              </div>
              <h2 className="text-[clamp(3rem,8vw,8rem)] font-light tracking-tight leading-none">
                {TEAMS[1].name}
              </h2>
              <p className="text-xl mt-2 opacity-90 font-light">
                {TEAMS[1].subtitle}
              </p>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-90">
                {TEAMS[1].description}
              </p>
              <Link
                href="/apply"
                className="mt-12 inline-block px-12 py-5 bg-white text-black hover:bg-opacity-90 transition-all text-sm tracking-widest uppercase font-medium"
              >
                Apply for Design →
              </Link>
            </div>
          </div>
        </section>

        {/* EVENTS TEAM */}
        <section className="relative bg-[#F7B731] min-h-screen flex items-center py-24 overflow-hidden">
          <video
            src="/gram.webm"
            className="absolute md:right-10 top-1/2 -translate-y-1/2 opacity-40 md:opacity-100 w-[600px] h-auto transition-all duration-500 hover:opacity-100 hover:scale-110"
            autoPlay
            muted
            playsInline
            preload="auto"
            loop
          />
          <div className="relative max-w-6xl mx-auto px-8 w-full">
            <div className="text-white">
              <div className="team-label text-sm tracking-[0.3em] uppercase opacity-70 mb-4">
                03 / Events
              </div>
              <h2 className="text-[clamp(3rem,8vw,8rem)] font-light tracking-tight leading-none">
                {TEAMS[2].name}
              </h2>
              <p className="text-xl mt-2 opacity-90 font-light">
                {TEAMS[2].subtitle}
              </p>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-90">
                {TEAMS[2].description}
              </p>
              <Link
                href="/apply"
                className="mt-12 inline-block px-12 py-5 bg-white text-black hover:bg-opacity-90 transition-all text-sm tracking-widest uppercase font-medium"
              >
                Apply for Events →
              </Link>
            </div>
          </div>
        </section>

        {/* GUEST LECTURES & PROSHOWS TEAM */}
        <section className="relative bg-[#20BF6B] min-h-screen flex items-center py-24 overflow-hidden">
          <video
            src="/mic.webm"
            className="absolute md:right-10 top-1/2 -translate-y-1/2 opacity-40 md:opacity-100 w-[600px] h-auto transition-all duration-500 hover:opacity-100 hover:scale-110"
            autoPlay
            muted
            playsInline
            preload="auto"
            loop
          />
          <div className="relative max-w-6xl mx-auto px-8 w-full">
            <div className="text-white">
              <div className="team-label text-sm tracking-[0.3em] uppercase opacity-70 mb-4">
                04 / Guest Lectures & Proshows
              </div>
              <h2 className="text-[clamp(3rem,8vw,8rem)] font-light tracking-tight leading-none">
                {TEAMS[3].name}
              </h2>
              <p className="text-xl mt-2 opacity-90 font-light">
                {TEAMS[3].subtitle}
              </p>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed opacity-90">
                {TEAMS[3].description}
              </p>
              <Link
                href="/apply"
                className="mt-12 inline-block px-12 py-5 bg-white text-black hover:bg-opacity-90 transition-all text-sm tracking-widest uppercase font-medium"
              >
                Apply for Guest Lectures →
              </Link>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section className="bg-black text-white">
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
      </main>

      <footer className="bg-black text-white px-4 py-12 text-center opacity-95 text-sm">
        Made with <span className="grayscale">❤️</span> by the OTD
      </footer>
    </>
  );
}
