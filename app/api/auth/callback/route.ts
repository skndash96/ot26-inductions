
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { login } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const POST = async (request: NextRequest) => {
  try {
    const { code } = await request.json();

    // Check for mock parameter via URL if needed, but usually code is enough.
    // If code is "mock_code", we simulate a user.

    let userData;

    // REAL DAUTH FLOW
    const requestOrigin = new URL(request.url).origin;

    // 1. Exchange code for token
    const tokenRes = await axios.post(
      "https://auth.delta.nitt.edu/api/oauth/token",
      {
        client_id: process.env.DAUTH_CLIENT_ID,
        client_secret: process.env.DAUTH_CLIENT_SECRET,
        grant_type: "authorization_code",
        code,
        redirect_uri: (process.env.NEXT_PUBLIC_URL || requestOrigin) + "/auth/callback"
      },
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const accessToken = tokenRes.data.access_token;

    // 2. Get User Profile
    const userRes = await axios.post("https://auth.delta.nitt.edu/api/resources/user", null, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    // Map DAuth response to our schema
    // Note: Adjust fields based on actual DAuth response structure. 
    // Assuming standard OIDC/Delta fields.
    const dauthData = userRes.data;
    userData = {
      email: dauthData.email,
      name: dauthData.name,
      gender: dauthData.gender,
      rollNumber: dauthData.roll, // or roll_number
      batch: dauthData.batch, // optional
      phoneNumber: dauthData.phoneNumber // optional
    };

    if (!userData || !userData.email) {
      return NextResponse.json({ error: "Failed to fetch user data" }, { status: 400 });
    }

    // 3. Upsert User in DB
    const [existingUser] = await db.select().from(users).where(eq(users.email, userData.email));

    let userId = existingUser?.id;

    if (!existingUser) {
      const [newUser] = await db.insert(users).values({
        email: userData.email,
        name: userData.name,
        gender: userData.gender,
        rollNumber: userData.rollNumber,
        batch: userData.batch,
        phoneNumber: userData.phoneNumber,
      }).returning();
      userId = newUser.id;
    } else {
      // Update user details if needed (optional)
      await db.update(users).set({
        name: userData.name,
        gender: userData.gender,
        rollNumber: userData.rollNumber,
        batch: userData.batch,
        phoneNumber: userData.phoneNumber
      }).where(eq(users.email, userData.email));
    }

    // 4. Create Session (Cookie)
    await login({ id: userId, email: userData.email, name: userData.name });

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error("Auth Callback Error:", error);
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
};
