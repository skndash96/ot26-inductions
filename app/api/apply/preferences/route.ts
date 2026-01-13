import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { applications, users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { isDeadlinePassed, TEAMS, TEAMS_PREF_COUNT } from "@/lib/constants";
import { z } from "zod";

const teamIds = TEAMS.map(t => t.id) as string[];

const PreferencesSchema = z.object({
  preferences: z.array(z.enum(teamIds)).min(TEAMS_PREF_COUNT).max(TEAMS_PREF_COUNT).refine((items) => new Set(items).size === TEAMS_PREF_COUNT, {
    message: `Must select ${TEAMS_PREF_COUNT} unique teams`,
  }),
  phoneNumber: z.string().transform(val => val.replace(/\s+/g, '')).pipe(
    z.string().min(12, "Phone number must include country code (e.g., +91...) and be at least 10 digits").max(16, "Phone number is too long").regex(/^\+\d+$/, "Invalid phone number format (must start with + and contain only digits)")
  ),
});

export const GET = async () => {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Try to get existing application
  const [application] = await db.select().from(applications).where(eq(applications.userId, session.id as string));

  if (application) {
    return NextResponse.json({
      preferences: application.preferences,
      phoneNumber: application.phoneNumber
    });
  }

  // Fallback: Get phone from user profile
  const [user] = await db.select({
    phoneNumber: users.phoneNumber
  }).from(users).where(eq(users.id, session.id as string));

  return NextResponse.json({
    preferences: [],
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
    return NextResponse.json({ error: result.error.issues[0]?.message }, { status: 400 });
  }

  const { preferences, phoneNumber } = result.data;

  // Upsert into applications table
  await db.insert(applications).values({
    userId: session.id as string,
    preferences,
    phoneNumber,
    updatedAt: new Date()
  }).onConflictDoUpdate({
    target: applications.userId,
    set: { preferences, phoneNumber, updatedAt: new Date() }
  });

  return NextResponse.json({ success: true });
};
