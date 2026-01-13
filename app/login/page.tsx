"use client";
import axios from 'axios';
import { useState } from 'react'
import { toast } from 'react-toastify';
import DeltaIcon from '../components/delta';

export default function LoginPage() {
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

  return (
    <div className='py-10 max-w-sm mx-auto flex flex-col items-center justify-center gap-8 px-4'>
      <h1 className='text-4xl text-center'>
        Continue with DAuth
      </h1>

      <button
        type="button"
        disabled={loading}
        onClick={handleLogin}
        className="w-full px-8 py-4 flex justify-center items-center gap-4 rounded-full shadow-lg bg-black disabled:opacity-50"
      >
        <DeltaIcon width={24} height={24} />

        <span className='text-2xl text-white font-semibold'>
          {loading ? "Redirecting..." : "Login"}
        </span>
      </button>
    </div>
  )
}
