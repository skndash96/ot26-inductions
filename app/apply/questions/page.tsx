
"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { TEAMS, TEAM_QUESTIONS, Question, DEADLINE } from "@/lib/constants";
import { clsx } from "clsx";
import { CheckCircle2, ChevronRight, ChevronLeft, Lock } from "lucide-react";
import Link from "next/link";

export default function QuestionsPage() {
  const router = useRouter();
  const [preferences, setPreferences] = useState<string[]>([]);
  const [responses, setResponses] = useState<Record<string, any>>({}); // teamId -> answers
  const [loading, setLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [deadlinePassed, setDeadlinePassed] = useState(false);

  useEffect(() => {
    if (new Date() > new Date(DEADLINE)) {
      setDeadlinePassed(true);
    }

    const fetchData = async () => {
      try {
        const [prefRes, respRes] = await Promise.all([
          axios.get("/api/apply/preferences"),
          axios.get("/api/apply/responses")
        ]);

        const userPrefs = prefRes.data.preferences;
        if (!userPrefs || userPrefs.length === 0) {
          toast.error("Please select teams first.");
          router.replace("/apply");
          return;
        }
        setPreferences(userPrefs);

        // Map existing responses
        // responses API returns Array of { teamId, answers }
        const userResponses = respRes.data.responses || [];
        const respMap: Record<string, any> = {};
        userResponses.forEach((r: any) => {
          respMap[r.teamId] = r.answers;
        });
        setResponses(respMap);

      } catch (error) {
        console.error(error);
        toast.error("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleAnswerChange = (teamId: string, questionId: string, value: any) => {
    if (deadlinePassed) return;

    setResponses((prev) => ({
      ...prev,
      [teamId]: {
        ...(prev[teamId] || {}),
        [questionId]: value,
      },
    }));
  };

  const handleSaveTeam = async (teamId: string) => {
    if (deadlinePassed) return;
    try {
      await axios.post("/api/apply/responses", {
        team_id: teamId,
        answers: responses[teamId] || {}
      });
      toast.success(`Saved answers for ${TEAMS.find(t => t.id === teamId)?.name}`);
    } catch (err) {
      toast.error("Failed to save.");
      console.error(err);
    }
  };

  const handleSubmitAll = async () => {
    if (deadlinePassed) {
      toast.error("Deadline passed. Cannot submit.");
      return;
    }
    setSubmitting(true);
    try {
      // Save current tab first just in case
      if (preferences[currentTab]) {
        await handleSaveTeam(preferences[currentTab]);
      }

      toast.success("All responses saved successfully!");
      setTimeout(() => router.push("/"), 1500);
    } catch (err) {
      toast.error("Error submitting.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading Questions...</div>;

  const currentTeamId = preferences[currentTab];
  const currentTeam = TEAMS.find((t) => t.id === currentTeamId);
  const questions = TEAM_QUESTIONS[currentTeamId] || [];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white border-b shadow-sm sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">Induction Questionnaire</h1>
          <div className="flex items-center gap-4">
            {deadlinePassed && (
              <div className="px-3 py-1 bg-red-100 text-red-700 rounded-md flex items-center gap-2 text-sm font-semibold">
                <Lock className="w-4 h-4" />
                ReadOnly
              </div>
            )}
            <div className="flex gap-2">
              {preferences.map((teamId, idx) => (
                <button
                  key={teamId}
                  onClick={() => setCurrentTab(idx)}
                  className={clsx(
                    "px-4 py-2 rounded-lg text-sm font-medium transition",
                    idx === currentTab ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  {TEAMS.find(t => t.id === teamId)?.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-3xl w-full mx-auto p-6 md:p-12 space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-gray-900">{currentTeam?.name} Questionaire</h2>
          <p className="text-gray-500">{currentTeam?.description}</p>
          {deadlinePassed && (
            <p className="text-red-600 font-medium">Applications are closed. You can view your answers but cannot edit them.</p>
          )}
        </div>

        <div className="space-y-8">
          {questions.map((q) => (
            <div key={q.id} className="space-y-3 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <label className="block text-lg font-medium text-gray-900">{q.text}</label>

              {q.type === "text" && (
                <textarea
                  className="w-full min-h-[120px] p-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-50 disabled:text-gray-500"
                  placeholder="Type your answer here..."
                  value={responses[currentTeamId]?.[q.id] || ""}
                  onChange={(e) => handleAnswerChange(currentTeamId, q.id, e.target.value)}
                  disabled={deadlinePassed}
                />
              )}

              {q.type === "mcq_single" && (
                <div className="space-y-2">
                  {q.options?.map((opt) => (
                    <label key={opt} className={clsx("flex items-center gap-3 p-3 rounded-lg border border-gray-200 transition", deadlinePassed ? "opacity-75 cursor-not-allowed" : "hover:bg-gray-50 cursor-pointer")}>
                      <input
                        type="radio"
                        name={`${currentTeamId}_${q.id}`}
                        value={opt}
                        checked={responses[currentTeamId]?.[q.id] === opt}
                        onChange={(e) => handleAnswerChange(currentTeamId, q.id, opt)}
                        className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500 disabled:text-gray-400"
                        disabled={deadlinePassed}
                      />
                      <span className="text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {q.type === "mcq_multi" && (
                <div className="space-y-2">
                  {q.options?.map((opt) => {
                    const currentVal = responses[currentTeamId]?.[q.id] || [];
                    const isChecked = currentVal.includes(opt);
                    return (
                      <label key={opt} className={clsx("flex items-center gap-3 p-3 rounded-lg border border-gray-200 transition", deadlinePassed ? "opacity-75 cursor-not-allowed" : "hover:bg-gray-50 cursor-pointer")}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            let newVal;
                            if (isChecked) newVal = currentVal.filter((v: string) => v !== opt);
                            else newVal = [...currentVal, opt];
                            handleAnswerChange(currentTeamId, q.id, newVal);
                          }}
                          className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 disabled:text-gray-400"
                          disabled={deadlinePassed}
                        />
                        <span className="text-gray-700">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between md:pt-8 bg-gray-50 sticky bottom-0 z-10 pb-4 md:pb-0">
          <button
            onClick={() => setCurrentTab(prev => Math.max(0, prev - 1))}
            disabled={currentTab === 0}
            className="px-6 py-3 rounded-lg font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          {currentTab < preferences.length - 1 ? (
            <button
              onClick={() => {
                if (!deadlinePassed) handleSaveTeam(currentTeamId);
                setCurrentTab(prev => prev + 1);
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              {deadlinePassed ? "Next" : "Save & Next"}
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            !deadlinePassed && (
              <button
                onClick={handleSubmitAll}
                disabled={submitting}
                className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold shadow-lg hover:bg-green-700 disabled:opacity-50 transition flex items-center gap-2"
              >
                {submitting ? "Submitting..." : "Submit All"}
                <CheckCircle2 className="w-5 h-5" />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
