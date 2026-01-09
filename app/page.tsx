
"use client";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "@/hooks/use-auth";
import Link from "next/link";

export default function Home() {
  const { user, loading: authLoading, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    axios
      .get("/api/auth")
      .then((res) => {
        const authUrl = new URL(res.data.data);
        console.log("[Login] OAuth URL:", authUrl.toString());
        // Default redirect to /apply
        authUrl.searchParams.set("state", "/apply");
        console.log("[Login] Redirecting to:", authUrl.toString());
        window.location.href = authUrl.toString();
      })
      .catch((err) => {
        console.error("Error while logging in", err);
        toast.error("Login failed");
      })
      .finally(() => setLoading(false));
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50 text-gray-900">
      <div className="max-w-md w-full text-center space-y-8">
        <h1 className="text-4xl font-bold tracking-tight">OT26 Inductions</h1>
        <p className="text-lg text-gray-600">
          Welcome to the official induction portal. Please login to continue.
        </p>

        {user ? (
          <div className="space-y-4">
            <p className="text-xl font-medium">Hello, {user.name}!</p>
            <div className="flex flex-col gap-3">
              <Link
                href="/apply"
                className="w-full px-8 py-3 text-white rounded-lg shadow-md bg-blue-600 hover:bg-blue-700 font-semibold transition"
              >
                Go to Application
              </Link>
              <button
                onClick={() => logout()}
                className="w-full px-8 py-3 text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-100 font-semibold transition"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <button
            disabled={loading}
            onClick={handleLogin}
            className="w-full px-8 py-4 text-white rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold hover:from-blue-700 hover:to-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Redirecting..." : "Login with DAuth"}
          </button>
        )}
      </div>
    </main>
  );
}
