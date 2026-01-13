
import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { login } from "@/lib/auth";
import { eq } from "drizzle-orm";

export const POST = async (request: NextRequest) => {
  try {
    const { code } = await request.json();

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

    const dauthData = userRes.data;
    const userData = {
      email: dauthData.email,
      name: dauthData.name,
      gender: dauthData.gender,
      batch: dauthData.batch,
      phoneNumber: dauthData.phoneNumber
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
        batch: userData.batch,
        phoneNumber: userData.phoneNumber,
      }).returning();
      userId = newUser.id;
    } else {
      await db.update(users).set({
        name: userData.name,
        gender: userData.gender,
        batch: userData.batch,
        phoneNumber: userData.phoneNumber
      }).where(eq(users.email, userData.email));
    }

    const year = userData.email.slice(4,6);
    if (year !== "25") {
      // return NextResponse.json({ message: `Batch ${year}', you had your chance before.` }, { status: 400 });
    }

    // 4. Create Session (Cookie)
    await login({ id: userId, email: userData.email, name: userData.name });

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error("Auth Callback Error:", error);
    return NextResponse.json({ error: "Authentication failed" }, { status: 500 });
  }
};
