import { useState } from "react";

export default function AccordionItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/20 py-8">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full text-left focus:outline-none group"
      >
        <div className="flex justify-between items-baseline gap-8">
          <h3
            className={`text-2xl font-light transition-colors ${open ? "text-white" : "text-white/70 group-hover:text-white"
              }`}
          >
            {question}
          </h3>

          <span className="text-sm tracking-widest text-white/30 uppercase group-hover:text-white/50 transition-colors">
            {open ? "Close" : "Open"}
          </span>
        </div>
      </button>

      {open && (
        <p className="mt-6 max-w-3xl text-white/60 leading-relaxed font-light text-lg">
          {answer}
        </p>
      )}
    </div>
  );
}
