"use client";

import Link from "next/link";
import { TEAMS, FAQS } from "@/lib/constants";
import AccordionItem from "./components/accordion-item";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="">
        {/* HERO */}
        <section className="px-8 py-12 mx-auto relative min-h-[100dvh] flex flex-col">
          <Image
            src="/car.webp"
            alt="Car"
            className="absolute bottom-0 right-0"
            width={500}
            height={300}
          />

          <h1 className="font-[neuemontrealregular] text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none">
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

        {/* TEAMS */}
        <section className="relative bg-[#121212]">
          <div className="relative max-w-6xl mx-auto px-8 py-24">
            <div className="mb-20 text-white">
              <h2 className="text-6xl font-light tracking-tight">Teams</h2>
              <p className="mt-4 max-w-xl text-lg text-neutral-300">
                Each team operates independently, with its own standards,
                culture, and expectations. Choose carefully.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {TEAMS.map((team) => (
                <div
                  key={team.id}
                  className="group bg-[#ebebeb] p-10 border border-black/5 hover:border-black transition-colors"
                >
                  <h3 className="text-3xl font-light tracking-tight text-black">
                    {team.name}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
                    {team.description}
                  </p>

                  <Link href="/apply" className="mt-10 flex items-center text-sm tracking-widest uppercase text-gray-500 group-hover:text-black transition-colors">
                    Apply Now
                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform">
                      →
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section className="max-w-5xl mx-auto p-8">
          <h2 className="text-5xl font-light tracking-tight text-center">
            FAQs
          </h2>

          <div className="mt-8">
            {FAQS.map(({ question, answer }) => (
              <AccordionItem
                key={question}
                question={question}
                answer={answer}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="px-4 py-12 text-center">
        Made with <span className="grayscale">❤️</span> by the OTD
      </footer>
    </>
  );
}
