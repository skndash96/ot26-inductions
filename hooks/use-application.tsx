"use client";

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

interface ApplicationContextType {
  preferences: string[];
  phoneNumber: string;
  responses: Record<string, any>;
  loading: boolean;
  refresh: () => Promise<void>;
  updatePreferences: (prefs: string[]) => void;
  updatePhoneNumber: (phone: string) => void;
  updateResponses: (teamId: string, answers: any) => void;
}

const ApplicationContext = createContext<ApplicationContextType>({
  preferences: [],
  phoneNumber: "",
  responses: {},
  loading: true,
  refresh: async () => { },
  updatePreferences: () => { },
  updatePhoneNumber: () => { },
  updateResponses: () => { },
});

export function ApplicationProvider({ children }: { children: React.ReactNode }) {
  const [preferences, setPreferences] = useState<string[]>([]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const [prefRes, respRes] = await Promise.all([
        axios.get("/api/apply/preferences"),
        axios.get("/api/apply/responses"),
      ]);

      if (prefRes.data.preferences) {
        setPreferences(prefRes.data.preferences);
      }
      if (prefRes.data.phoneNumber) {
        setPhoneNumber(prefRes.data.phoneNumber);
      }

      const map: Record<string, any> = {};
      (respRes.data.responses || []).forEach((r: any) => {
        map[r.teamId] = r.answers;
      });
      setResponses(map);
    } catch (error) {
      console.error("Failed to load application data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const updatePreferences = (prefs: string[]) => {
    setPreferences(prefs);
  };

  const updatePhoneNumber = (phone: string) => {
    setPhoneNumber(phone);
  };

  const updateResponses = (teamId: string, answers: any) => {
    setResponses((prev) => ({
      ...prev,
      [teamId]: answers,
    }));
  };

  return (
    <ApplicationContext.Provider
      value={{
        preferences,
        phoneNumber,
        responses,
        loading,
        refresh,
        updatePreferences,
        updatePhoneNumber,
        updateResponses,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export const useApplication = () => useContext(ApplicationContext);
