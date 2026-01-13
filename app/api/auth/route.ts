
import { NextRequest } from "next/server";

export const GET = async (request: NextRequest) => {
  const requestOrigin = new URL(request.url).origin;
  const urlParams = new URL(request.url).searchParams;
  const redirectTo = urlParams.get("redirect") || "/";

  const params = new URLSearchParams({
    client_id: process.env.DAUTH_CLIENT_ID!,
    redirect_uri:
      (process.env.NEXT_PUBLIC_URL || requestOrigin) + "/auth/callback",
    response_type: "code",
    grant_type: "authorization_code",
    scope: "email+profile+user+openid",
    state: redirectTo,
  });

  return Response.json({
    data: "https://auth.delta.nitt.edu/authorize?" + params.toString(),
    error: null,
  });
};
