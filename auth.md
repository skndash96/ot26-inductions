Dauth integration snippets


```js
  const handleLogin = () => {
    setLoading(true);
    axios
      .get("/api/auth")
      .then((res) => {
        const authUrl = new URL(res.data.data);
        console.log("[Login] OAuth URL:", authUrl.toString());
        authUrl.searchParams.set("state", redirect);
        console.log("[Login] Redirecting to:", authUrl.toString());
        window.location.href = authUrl.toString();
      })
      .catch((err) => {
        console.error("Error while logging in", err);
        toast.error("Login failed");
      })
      .finally(() => setLoading(false));
  };

  <button
    disabled={loading}
    onClick={handleLogin}
    className="mt-4 px-8 py-4 text-white rounded-full shadow-lg bg-gradient-to-r from-primary to-secondary font-semibold"
  >
    {loading ? "..." : "Login with DAuth"}
  </button>```
  
  ```js
  // /api/auth
  import { NextRequest } from "next/server";

export const GET = async (request: NextRequest) => {
  const requestOrigin = new URL(request.url).origin;
  const urlParams = new URL(request.url).searchParams;
  const redirectTo = urlParams.get("redirect") || "/";
  console.log(redirectTo);

  const params = new URLSearchParams({
    client_id: process.env.DAUTH_CLIENT_ID!,
    redirect_uri:
      (process.env.NEXT_PUBLIC_URL || requestOrigin) + "/auth/callback",
    response_type: "code",
    grant_type: "authorization_code",
    scope: "email+profile+user+openid",
    state: redirectTo, // Pass the desired post-login redirect in state
  });

  return Response.json({
    data: "https://auth.delta.nitt.edu/authorize?" + params.toString(),
    error: null,
  });
};
```

```js
// /auth/callback
"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../../_hooks/useAuth";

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
      console.warn(
        "[Callback] Already processed code, skipping duplicate call"
      );
      return;
    }

    setProcessed(true); // prevent duplicate execution
    console.log("[Callback] Received code:", code);
    console.log("[Callback] Redirecting to:", redirectTo);

    async function handleCallback() {
      try {
        await axios.post("/api/auth/callback", { code });
        console.log("[Callback] Login Success - calling refreshAuth");

        refreshAuth();
        toast.success("Login Success");

        setTimeout(() => {
          console.log("[Callback] Navigating to:", redirectTo);
          router.replace(redirectTo); // Remove code param from URL
        }, 1500);
      } catch (error) {
        console.error("[Callback] Login Failed", error);
        toast.error("Login Failed");

        setTimeout(() => router.replace("/login"), 1500);
      }
    }

    handleCallback();
  }, [refreshAuth, router, searchParams, processed]);

  return <div className="p-8 text-xl text-center">Loading...</div>;
}
```
