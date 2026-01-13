
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "@/hooks/use-auth";

export default function CallbackPage() {
  const { refreshAuth } = useAuth();
  const router = useRouter();
  const [processed, setProcessed] = useState(false);

  useEffect(() => {
    if (processed) {
      return;
    }

    const searchParams = new URLSearchParams(window.location.search);

    const code = searchParams.get("code");
    const redirectTo =
      searchParams.get("state") || searchParams.get("redirect") || "/";

    if (!code) {
      console.warn("[Callback] No code found in query params");
      return;
    }

    setTimeout(() => {
      setProcessed(true);
    }, 0);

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
      } catch (error: any) {
        console.error("[Callback] Login Failed", error);
        toast.error(error.response?.data?.message || "Login Failed");

        setTimeout(() => router.replace("/"), 1500);
      }
    }

    handleCallback();
  }, [refreshAuth, router, processed]);

  return (
    <div className="py-20 flex items-center justify-center">
      <div className="text-xl font-medium animate-pulse">Authenticating...</div>
    </div>
  );
}
