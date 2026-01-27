"use client";

import { useEffect, useMemo, useState } from "react";
import { TEAMS, DEADLINE, TEAMS_PREF_COUNT } from "@/lib/constants";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import clsx from "clsx";
import { useAuth } from "@/hooks/use-auth";
import { useApplication } from "@/hooks/use-application";

export default function TeamSelectionPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { preferences, responses, phoneNumber: contextPhoneNumber, loading: appLoading, refresh } = useApplication();

  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [saving, setSaving] = useState(false);
  const deadlinePassed = new Date() > new Date(DEADLINE);
  const alreadySelected = useMemo(() => {
    return preferences.length > 0 && preferences.every(pref => !!responses[pref]);
  }, [preferences, responses]);

  useEffect(() => {
    setSelectedTeams(preferences);
  }, [preferences]);

  useEffect(() => {
    if (contextPhoneNumber) {
      setPhoneNumber(contextPhoneNumber);
    }
  }, [contextPhoneNumber]);

  const toggleTeam = (teamId: string) => {
    if (deadlinePassed) return;

    setSelectedTeams(prev => {
      if (prev.includes(teamId)) {
        return prev.filter(id => id !== teamId);
      }

      if (prev.length >= TEAMS_PREF_COUNT) {
        toast.error(`Select exactly ${TEAMS_PREF_COUNT} teams.`);
        return prev;
      }

      return [...prev, teamId];
    });
  };

  const handleSubmit = async () => {
    if (deadlinePassed) return;

    if (selectedTeams.length !== TEAMS_PREF_COUNT) {
      toast.error(`Select exactly ${TEAMS_PREF_COUNT} teams.`);
      return;
    }

    const sanitized = phoneNumber.replace(/\s+/g, "");
    if (!sanitized.startsWith("+") || sanitized.length < 12) {
      toast.error("Enter a valid phone number with country code.");
      return;
    }

    setSaving(true);
    try {
      await axios.post("/api/apply/preferences", {
        preferences: selectedTeams,
        phoneNumber: sanitized,
      });
      await refresh();
      router.push("/apply/questions");
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="">
      <section className="max-w-6xl mx-auto px-8 pb-40">
        {/* Intro */}
        <div className="mt-20 max-w-2xl">
          <h1 className="text-[clamp(3rem,6vw,4.5rem)] font-extralight tracking-tight leading-none">
            Team Selection
          </h1>
          <p className="mt-6 text-lg text-gray-500">
            Hello {user?.name || ""}!
          </p>
        </div>

        <ul className="pl-6 list-disc text-gray-600">
          <li>
            You can only apply to {TEAMS_PREF_COUNT} teams.
          </li>
          <li>
            You cannot change the preferences after submission.
          </li>
          <li>
            Usage of AI / GPT is not recommended.
          </li>
          {alreadySelected && (
            <li className="text-green-600">
              You have already applied and your response is saved. Feel free to edit your answers.
            </li>
          )}
          {user && user.email.slice(4, 6) !== "25" && (
            <li className="text-red-800 opacity-70">
              Since you are {user.email.slice(4, 6)}&apos;th batch, you are not eligible to apply. But feel free to enjoy the questionnaire!!
            </li>
          )}
          {deadlinePassed && (
            <li className="text-red-800 opacity-70">
              Deadline Passed. You cannot apply anymore. Contact us if you need help.
            </li>
          )}
        </ul>

        {/* Phone */}
        <div className="mt-16 max-w-md space-y-3">
          <label className="text-xs tracking-widest uppercase text-gray-400">
            Contact Number
          </label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            disabled={deadlinePassed}
            placeholder="+91 9XXXXXXXXX"
            className="
              w-full
              bg-transparent
              border-b border-gray-300
              focus:border-black
              outline-none
              py-3
              text-lg
              tracking-wide
              disabled:text-gray-400
            "
          />
        </div>

        {/* Teams */}
        <div className="mt-24 space-y-10">
          {(appLoading || authLoading) ? (
            <div className="text-gray-400">
              Loading…
            </div>
          ) : (
            TEAMS.map(team => {
              const isSelected = selectedTeams.includes(team.id);
              const index = selectedTeams.indexOf(team.id);
              const disabled =
                alreadySelected ||
                (!isSelected && selectedTeams.length >= TEAMS_PREF_COUNT) ||
                deadlinePassed;

              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => !disabled && toggleTeam(team.id)}
                  disabled={disabled}
                  className={clsx(
                    "w-full text-left transition-colors focus:outline-none",
                    !disabled && "hover:bg-black/5 focus-visible:bg-black/5",
                    disabled && !isSelected && "opacity-40",
                    disabled && "cursor-not-allowed"
                  )}
                >
                  <div className={clsx("p-2 flex-1 border-l-2", isSelected ? "border-black" : "border-transparent")}>
                    <div className="flex gap-4 items-baseline justify-between">
                      <h2 className="text-3xl font-light tracking-tight">
                        Team {team.name}
                      </h2>

                      <div className="flex items-center gap-6">
                        {isSelected ? (
                          <span className="text-2xl font-light text-gray-500">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        ) : (
                          !disabled && (
                            <span className="text-xs tracking-widest text-gray-400 uppercase">
                              Select
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            }))}
        </div>
      </section>

      {/* Footer */}
      <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-16 text-sm uppercase tracking-widest">
        <div className="text-gray-500">
          {selectedTeams.length} / {TEAMS_PREF_COUNT}
        </div>

        <button
          onClick={handleSubmit}
          disabled={
            deadlinePassed ||
            selectedTeams.length !== TEAMS_PREF_COUNT ||
            saving
          }
          className="font-semibold disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {saving ? "Saving…" : deadlinePassed ? "Deadline Passed" : "Continue →"}
        </button>
      </nav>
    </main>
  );
}
