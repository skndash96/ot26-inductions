
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { isDeadlinePassed } from "@/lib/constants";
import { z } from "zod";
import { TEAMS } from "@/lib/constants";

const teamIds = TEAMS.map(t => t.id) as [string, ...string[]];

const PreferencesSchema = z.object({
  preferences: z.array(z.enum(teamIds)).min(3).max(3).refine((items) => new Set(items).size === 3, {
    message: "Must select 3 unique teams",
  }),
  phoneNumber: z.string().transform(val => val.replace(/\s+/g, '')).pipe(
    z.string().min(12, "Phone number must include country code (e.g., +91...) and be at least 10 digits").max(16, "Phone number is too long").regex(/^\+\d+$/, "Invalid phone number format (must start with + and contain only digits)")
  ),
});

export const GET = async () => {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [user] = await db.select({
    preferences: users.preferences,
    phoneNumber: users.phoneNumber
  }).from(users).where(eq(users.id, session.id as string));

  return NextResponse.json({
    preferences: user?.preferences || [],
    phoneNumber: user?.phoneNumber || ""
  });
};

export const POST = async (request: NextRequest) => {
  if (isDeadlinePassed()) {
    return NextResponse.json({ error: "Application deadline has passed" }, { status: 403 });
  }

  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();

  const result = PreferencesSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: result.error.message }, { status: 400 });
  }

  const { preferences, phoneNumber } = result.data;

  await db.update(users).set({ preferences, phoneNumber }).where(eq(users.id, session.id as string));
  return NextResponse.json({ success: true });
};
