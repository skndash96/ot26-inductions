
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { responses } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { isDeadlinePassed } from "@/lib/constants";

export const GET = async () => {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userResponses = await db.select().from(responses).where(eq(responses.userId, session.id as string));
  return NextResponse.json({ responses: userResponses });
};

export const POST = async (request: NextRequest) => {
  if (isDeadlinePassed()) {
    return NextResponse.json({ error: "Application deadline has passed" }, { status: 403 });
  }

  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Expecting array of answers or single answer submission?
  // Let's handle bulk submission or per team.
  // Spec says "Persist answers per team".
  // Let's accept { user_id, team_id, answers } structure as per spec but validated against session.

  const body = await request.json();
  const { team_id, answers } = body;

  // Remove existing for this team if any (re-submission / edit)
  await db.delete(responses).where(
    and(eq(responses.userId, session.id as string), eq(responses.teamId, team_id))
  );

  await db.insert(responses).values({
    userId: session.id as string,
    teamId: team_id,
    answers: answers
  });

  return NextResponse.json({ success: true });
};
