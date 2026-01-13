"use client";

import Link from "next/link";
import { TEAMS } from "@/lib/constants";
import AccordionItem from "./components/accordion-item";

export default function Home() {
  return (
    <main className="">
      {/* HERO */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-[neuemontrealregular] text-[clamp(0rem,13vw,14rem)] font-bold tracking-tight leading-none">
          ORIENTATION
        </h1>

        <div className="-mt-[2vw] text-[clamp(1.2rem,2.5vw,2.8rem)] tracking-wide text-gray-600">
          Inductions ’26
        </div>

        <div className="mt-16">
          <Link
            href="/apply"
            className="
              inline-block
              px-10 py-4
              text-sm
              uppercase
              tracking-widest
              bg-black
              text-white
              hover:bg-neutral-800
              transition-colors
            "
          >
            Apply Now
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-8 py-32">
        {/* Image */}
        {/* <div className="aspect-4/5 bg-neutral-300">
        </div> */}

        {/* Text */}
        <div className="space-y-8">
          <h2 className="text-4xl font-light tracking-tight">
            What is Orientation?
          </h2>

          <p className="text-lg leading-relaxed text-gray-600">
            Orientation is the entry point into the creative and technical
            ecosystem of our community. It is not a formality — it is a filter.
          </p>

          <p className="text-lg leading-relaxed text-gray-600">
            Over the course of inductions, we look for people who think clearly,
            build deliberately, and care deeply about the quality of their work.
            Skills matter, but intent matters more.
          </p>

          <p className="text-lg leading-relaxed text-gray-600">
            If you’re here to explore, experiment, and contribute — you’re in the
            right place.
          </p>
        </div>
      </section>

      {/* TEAMS */}
      <section className="max-w-6xl mx-auto px-8 py-32">
        <h2 className="text-5xl font-light tracking-tight mb-20">
          Teams
        </h2>

        <div className="space-y-16">
          {TEAMS.map((team) => (
            <div key={team.id} className="space-y-4">
              <h3 className="text-3xl font-light tracking-tight">
                {team.name}
              </h3>

              <p className="max-w-3xl text-lg text-gray-600 leading-relaxed">
                {team.description}
              </p>

              <div className="h-px bg-gray-200" />
            </div>
          ))}
        </div>
      </section>

      {/* FAQS */}
      {/* FAQS */}
      <section className="max-w-4xl mx-auto px-8 py-32">
        <h2 className="text-5xl font-light tracking-tight mb-20 text-center">
          FAQs
        </h2>

        <div>
          <AccordionItem
            question="Who can apply?"
            answer="Any student with a genuine interest in learning and contributing can apply. Prior experience helps, but it is not mandatory."
          />

          <AccordionItem
            question="Can I apply to multiple teams?"
            answer="Yes. You will be asked to rank your team preferences during the application process."
          />

          <AccordionItem
            question="Is this a time commitment?"
            answer="Yes. Each team expects consistent participation. Orientation is designed to be intensive so expectations are clear from the start."
          />

          <AccordionItem
            question="What happens after selection?"
            answer="Selected candidates move into a probation phase, working closely with their teams before full induction."
          />
        </div>
      </section>
    </main>
  );
}
