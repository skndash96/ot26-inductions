import { WHATSAPP_LINK } from "@/lib/constants";

export default function SubmittedPage() {
  return (
    <main className="px-8 py-12">
        {/* Eyebrow */}
        <div className="mb-6 text-sm tracking-[0.3em] uppercase text-gray-400">
          Application Complete
        </div>

        {/* Title */}
        <h1 className="text-[clamp(2.8rem,6vw,4.5rem)] font-extrabold tracking-tight leading-none">
          You’re done.
        </h1>

        {/* Body */}
        <p className="mt-4 mx-auto max-w-xl text-lg leading-relaxed text-gray-600">
          Your responses have been successfully submitted.
          <br />
          Shortlisted candidates will be contacted after the evaluation process.
        </p>

        {/* WhatsApp CTA */}
        <div className="mt-8">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center justify-center
              px-10 py-4
              border border-black
              text-sm tracking-widest uppercase
              transition
              hover:bg-black hover:text-white
            "
          >
            Join the WhatsApp Group
          </a>

          <p className="mt-6 text-sm text-gray-400 max-w-md mx-auto">
            All official announcements and updates will be shared here.
            This is the only communication channel.
          </p>
        </div>

        {/* Exit */}
        <div className="mt-12">
          <a
            href="/"
            className="inline-block text-sm tracking-widest uppercase text-gray-500 hover:text-black transition"
          >
            Return Home →
          </a>
        </div>
    </main>
  );
}
