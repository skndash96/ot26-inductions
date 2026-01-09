
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { isDeadlinePassed } from "@/lib/constants";

export const GET = async () => {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [user] = await db.select({ preferences: users.preferences }).from(users).where(eq(users.id, session.id as string));
  return NextResponse.json({ preferences: user?.preferences || [] });
};

export const POST = async (request: NextRequest) => {
  if (isDeadlinePassed()) {
    return NextResponse.json({ error: "Application deadline has passed" }, { status: 403 });
  }

  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { preferences } = await request.json();

  // Validate: 3 teams, no duplicates
  if (!Array.isArray(preferences) || preferences.length !== 3) {
    return NextResponse.json({ error: "Must select exactly 3 teams" }, { status: 400 });
  }
  const unique = new Set(preferences);
  if (unique.size !== 3) {
    return NextResponse.json({ error: "Teams must be unique" }, { status: 400 });
  }

  await db.update(users).set({ preferences }).where(eq(users.id, session.id as string));
  return NextResponse.json({ success: true });
};
