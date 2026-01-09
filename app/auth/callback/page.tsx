
"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "@/hooks/use-auth";

export default function CallbackPage() {
  const { refreshAuth } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [processed, setProcessed] = useState(false);

  useEffect(() => {
    const code = searchParams.get("code");
    const redirectTo =
      searchParams.get("state") || searchParams.get("redirect") || "/";

    if (!code) {
      console.warn("[Callback] No code found in query params");
      return;
    }

    if (processed) {
      return;
    }

    setProcessed(true); // prevent duplicate execution
    console.log("[Callback] Received code:", code);
    console.log("[Callback] Redirecting to:", redirectTo);

    async function handleCallback() {
      try {
        await axios.post("/api/auth/callback", { code });
        console.log("[Callback] Login Success - calling refreshAuth");

        await refreshAuth();
        toast.success("Login Success");

        setTimeout(() => {
          console.log("[Callback] Navigating to:", redirectTo);
          router.replace(redirectTo); // Remove code param from URL
        }, 1000);
      } catch (error) {
        console.error("[Callback] Login Failed", error);
        toast.error("Login Failed");

        setTimeout(() => router.replace("/"), 1500);
      }
    }

    handleCallback();
  }, [refreshAuth, router, searchParams, processed]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-xl font-medium animate-pulse">Authenticating...</div>
    </div>
  );
}
