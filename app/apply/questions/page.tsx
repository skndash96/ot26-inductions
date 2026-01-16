"use client";

import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { TEAMS, TEAM_QUESTIONS, DEADLINE } from "@/lib/constants";
import clsx from "clsx";

export default function QuestionsPage() {
  const router = useRouter();

  const [preferences, setPreferences] = useState<string[]>([]);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deadlinePassed, setDeadlinePassed] = useState(false);

  useEffect(() => {
    if (new Date() > new Date(DEADLINE)) {
      setDeadlinePassed(true);
    }

    const load = async () => {
      try {
        const [prefRes, respRes] = await Promise.all([
          axios.get("/api/apply/preferences"),
          axios.get("/api/apply/responses"),
        ]);

        const prefs = prefRes.data.preferences;
        if (!prefs || prefs.length === 0) {
          toast.error("Select teams first.");
          router.replace("/apply");
          return;
        }

        setPreferences(prefs);

        const map: Record<string, any> = {};
        (respRes.data.responses || []).forEach((r: any) => {
          map[r.teamId] = r.answers;
        });
        setResponses(map);
      } catch {
        toast.error("Failed to load questionnaire.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [router]);

  const teamId = preferences[currentIndex];
  const team = TEAMS.find((t) => t.id === teamId);

  const isTeamComplete = useMemo(() => {
    const teamAnswers = responses[teamId] || {};
    const questions = TEAM_QUESTIONS[teamId] || [];

    return questions.every((q) => {
      if (q.isOptional) return true;

      const value = teamAnswers[q.id];

      if (q.type === "text") {
        return typeof value === "string" && value.trim().length > 0;
      }

      if (q.type === "mcq_single") {
        return typeof value === "string" && value.length > 0;
      }

      if (q.type === "mcq_multi") {
        return Array.isArray(value) && value.length > 0;
      }

      return false;
    });
  }, [responses, teamId]);

  const updateAnswer = (qid: string, value: string) => {
    if (deadlinePassed) return;
    setResponses((prev) => ({
      ...prev,
      [teamId]: {
        ...(prev[teamId] || {}),
        [qid]: value,
      },
    }));
  };

  const toggleMulti = (qid: string, option: string) => {
    if (deadlinePassed) return;

    setResponses((prev) => {
      const current = prev[teamId]?.[qid];
      const safeArray = Array.isArray(current) ? current : [];

      const exists = safeArray.includes(option);
      const nextValue = exists
        ? safeArray.filter((v) => v !== option)
        : [...safeArray, option];

      return {
        ...prev,
        [teamId]: {
          ...(prev[teamId] || {}),
          [qid]: nextValue,
        },
      };
    });
  };

  const saveTeam = async () => {
    if (deadlinePassed) return;
    await axios.post("/api/apply/responses", {
      team_id: teamId,
      answers: responses[teamId] || {},
    });
  };

  const next = async () => {
    if (!deadlinePassed) await saveTeam();
    setCurrentIndex((i) => Math.min(i + 1, preferences.length - 1));
  };

  const prev = () => {
    setCurrentIndex((i) => Math.max(i - 1, 0));
  };

  const submitAll = async () => {
    if (deadlinePassed) return;
    setSubmitting(true);
    try {
      await saveTeam();
      toast.success("Responses saved.");
      router.push("/");
    } catch {
      toast.error("Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading…
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Content */}
      <section className="max-w-4xl mx-auto px-8 pb-40">
        {/* Team Intro */}
        <div className="mt-24">
          <div>
            {currentIndex + 1} / {preferences.length}
          </div>

          <h1 className="text-[clamp(3rem,8vw,6rem)] font-extrabold tracking-tight leading-none">
            {team?.name}
          </h1>

          <p className="max-w-xl mt-6 text-lg text-gray-500">
            {team?.description}
          </p>

          {deadlinePassed && (
            <p className="mt-6 italic text-gray-400">
              Applications are closed. Responses are view-only.
            </p>
          )}
        </div>

        {/* Questions */}
        <div className="mt-24 space-y-28">
          {(TEAM_QUESTIONS[teamId] || []).map((q, idx) => (
            <div key={q.id} className="">
              <div className="text-sm tracking-widest text-gray-400 uppercase">
                Question {idx + 1}
              </div>

              <h2 className="my-6 text-2xl font-semibold leading-snug">
                {q.text} {!q.isOptional && <RequiredText />}
              </h2>

              {/* TEXT */}
              {q.type === "text" && (
                <textarea
                  rows={1}
                  disabled={deadlinePassed}
                  value={responses[teamId]?.[q.id] || ""}
                  onChange={(e) => updateAnswer(q.id, e.target.value)}
                  className="
                    w-full
                    bg-transparent
                    border-b border-gray-300
                    focus:border-black
                    outline-none
                    text-lg
                    leading-relaxed
                    py-4
                    resize-none
                    disabled:text-gray-400
                  "
                  placeholder="Write your response here…"
                />
              )}

              {/* SINGLE MCQ */}
              {q.type === "mcq_single" && (
                <div className="space-y-4">
                  {q.options?.map((opt) => (
                    <label
                      key={opt}
                      className={clsx(
                        "flex items-center gap-4 cursor-pointer",
                        deadlinePassed && "opacity-60 cursor-not-allowed",
                      )}
                    >
                      <input
                        type="radio"
                        name={`${teamId}_${q.id}`}
                        checked={responses[teamId]?.[q.id] === opt}
                        onChange={() => updateAnswer(q.id, opt)}
                        disabled={deadlinePassed}
                        className="accent-black"
                      />
                      <span className="text-lg">
                        {opt}
                        {!q.isOptional && <RequiredText />}
                      </span>{" "}
                    </label>
                  ))}
                </div>
              )}

              {/* MULTI MCQ */}
              {q.type === "mcq_multi" && (
                <div className="space-y-4">
                  {q.options?.map((opt) => {
                    const arr = Array.isArray(responses[teamId]?.[q.id])
                      ? responses[teamId][q.id]
                      : [];
                    const checked = arr.includes(opt);

                    return (
                      <label
                        key={opt}
                        className={clsx(
                          "flex items-center gap-4 cursor-pointer",
                          deadlinePassed && "opacity-60 cursor-not-allowed",
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleMulti(q.id, opt)}
                          disabled={deadlinePassed}
                          className="accent-black"
                        />
                        <span className="text-lg">
                          {opt}
                          {' '}{!q.isOptional && <RequiredText />}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Floating Navigation */}
        <nav className="mt-20 w-fit ml-auto flex gap-16">
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="opacity-60 hover:opacity-100 disabled:opacity-20 whitespace-nowrap"
          >
            ← BACK
          </button>

          {currentIndex < preferences.length - 1 ? (
            <button
              onClick={next}
              disabled={!isTeamComplete}
              className="whitespace-nowrap disabled:opacity-50"
            >
              CONTINUE →
            </button>
          ) : (
            !deadlinePassed && (
              <button
                onClick={submitAll || !isTeamComplete}
                disabled={submitting}
                className="font-semibold disabled:opacity-50"
              >
                {submitting ? "Submitting…" : "Submit"}
              </button>
            )
          )}
        </nav>
      </section>
    </main>
  );
}

const RequiredText = () => <span className="text-red-500"> *</span>;
