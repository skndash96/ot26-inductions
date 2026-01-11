
"use client";
import { useEffect, useState } from "react";
import { TEAMS, DEADLINE, isDeadlinePassed, TEAMS_PREF_COUNT } from "@/lib/constants";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { clsx } from "clsx";
import { CheckCircle2, ArrowRight, Lock } from "lucide-react";

export default function TeamSelectionPage() {
  const router = useRouter();
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deadlinePassed, setDeadlinePassed] = useState(false);

  useEffect(() => {
    // Check deadline on client side as well for immediate UI feedback
    if (new Date() > new Date(DEADLINE)) {
      setDeadlinePassed(true);
    }

    // Fetch existing preferences and phone number
    axios.get("/api/apply/preferences")
      .then((res) => {
        if (res.data.preferences && Array.isArray(res.data.preferences)) {
          setSelectedTeams(res.data.preferences);
        }
        if (res.data.phoneNumber) {
          setPhoneNumber(res.data.phoneNumber);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const toggleTeam = (teamId: string) => {
    if (deadlinePassed) return;

    if (selectedTeams.includes(teamId)) {
      setSelectedTeams(selectedTeams.filter((id) => id !== teamId));
    } else {
      if (selectedTeams.length >= TEAMS_PREF_COUNT) {
        toast.warning(`You can only select ${TEAMS_PREF_COUNT} teams.`);
        return;
      }
      setSelectedTeams([...selectedTeams, teamId]);
    }
  };

  const handleSubmit = async () => {
    if (deadlinePassed) {
      toast.error("Deadline has passed. Cannot submit.");
      return;
    }
    if (selectedTeams.length !== TEAMS_PREF_COUNT) {
      toast.error(`Please select exactly ${TEAMS_PREF_COUNT} teams.`);
      return;
    }
    const sanitizedPhoneNumber = phoneNumber.replace(/\s+/g, "");
    if (!sanitizedPhoneNumber || !sanitizedPhoneNumber.startsWith("+") || sanitizedPhoneNumber.length < 12) {
      toast.error("Please enter a valid phone number starting with '+' (e.g., +91...)");
      return;
    }

    setSaving(true);
    try {
      await axios.post("/api/apply/preferences", { preferences: selectedTeams, phoneNumber });
      toast.success("Preferences saved!");
      router.push("/apply/questions");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to save preferences.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">Select Your Teams</h1>
              <p className="text-gray-600">Choose exactly {TEAMS_PREF_COUNT} teams. <strong>The order of selection determines your preference ranking.</strong></p>
            </div>
            {deadlinePassed && (
              <div className="px-4 py-2 bg-red-100 text-red-700 rounded-lg flex items-center gap-2 font-semibold">
                <Lock className="w-5 h-5" />
                Applications Closed
              </div>
            )}
          </div>

          {/* Phone Number Input */}
          <div className="space-y-1">
            <label htmlFor="phoneNumber" className="text-sm font-semibold text-gray-900 block">Contact Number</label>
            <div className="relative max-w-sm">
              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                disabled={deadlinePassed}
                placeholder="e.g., +91 98765 43210"
                className="w-full px-0 py-2 border-b-2 border-gray-200 focus:border-blue-600 bg-transparent outline-none transition-colors placeholder:text-gray-400 font-medium text-lg"
              />
            </div>
            <p className="text-xs text-gray-500">We might contact you for interviews on this number.</p>
          </div>
        </header>

        {deadlinePassed && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800">
            The deadline for applications was {new Date(DEADLINE).toLocaleString()}. You can no longer modify your selection.
          </div>
        )}

        {/* Selected Rankings View */}
        {!loading && selectedTeams.length > 0 && (
          <div className="flex gap-4 p-4 bg-blue-50 border border-blue-100 rounded-xl overflow-x-auto">
            {selectedTeams.map((teamId, index) => {
              const team = TEAMS.find(t => t.id === teamId);
              return (
                <div key={teamId} className="flex-shrink-0 flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-blue-200 shadow-sm">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold">{index + 1}</span>
                  <span className="font-medium text-sm text-gray-900">{team?.name}</span>
                  {!deadlinePassed && (
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleTeam(teamId); }}
                      className="ml-2 text-gray-400 hover:text-red-500"
                    >
                      &times;
                    </button>
                  )}
                </div>
              )
            })}
            {!deadlinePassed && selectedTeams.length < TEAMS_PREF_COUNT && (
              <div className="flex items-center text-sm text-gray-500 italic">
                Select {TEAMS_PREF_COUNT - selectedTeams.length} more...
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAMS.map((team) => {
            const isSelected = selectedTeams.includes(team.id);
            const selectionIndex = selectedTeams.indexOf(team.id);
            const isDisabled = (!isSelected && selectedTeams.length >= TEAMS_PREF_COUNT) || deadlinePassed;

            return (
              <div
                key={team.id}
                onClick={() => !isDisabled && toggleTeam(team.id)}
                className={clsx(
                  "relative p-6 rounded-xl border-2 transition-all duration-200 group flex flex-col gap-3 shadow-sm",
                  isSelected
                    ? "border-blue-600 bg-blue-50/50"
                    : isDisabled
                      ? "border-gray-200 opacity-50 cursor-not-allowed bg-gray-100"
                      : "border-gray-200 bg-white hover:border-blue-300 cursor-pointer hover:shadow-md"
                )}
              >
                <div className="flex justify-between items-start">
                  <h3 className={clsx("font-bold text-lg", isSelected ? "text-blue-900" : "text-gray-900")}>
                    {team.name}
                  </h3>
                  {isSelected && (
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold shadow-md">
                      {selectionIndex + 1}
                    </div>
                  )}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{team.description}</p>
                <div className={clsx("absolute inset-0 rounded-xl ring-2 ring-blue-600 transition-opacity pointer-events-none", isSelected ? "opacity-100" : "opacity-0")}></div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between items-center pt-8 bg-gray-50 sticky bottom-0 border-t border-gray-200 md:border-none md:relative z-10 pb-4 md:pb-0">
          <div className="flex flex-col">
            <span className="text-gray-500 font-medium">Selected: {selectedTeams.length} / {TEAMS_PREF_COUNT}</span>
            {!deadlinePassed && <span className="text-xs text-gray-400">Order based on selection</span>}
          </div>

          {deadlinePassed ? (
            <button
            >
              View Questions (Read Only)
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={selectedTeams.length !== TEAMS_PREF_COUNT || saving}
              className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {saving ? "Saving..." : "Next Step"}
              {!saving && <ArrowRight className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
