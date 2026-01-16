"use client";

import { useState } from "react"

export default function AccordionItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-300 py-8">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full text-left focus:outline-none"
      >
        <div className="flex justify-between items-baseline gap-8">
          <h3
            className={`text-xl md:text-2xl font-light transition-colors ${
              open ? "text-black" : "text-gray-800"
            }`}
          >
            {question}
          </h3>

          <span className="text-sm tracking-widest text-gray-400 uppercase">
            {open ? "Close" : "Open"}
          </span>
        </div>
      </button>

      {open && (
        <p className="mt-6 max-w-3xl text-gray-600 leading-relaxed">
          {answer}
        </p>
      )}
    </div>
  );
}
