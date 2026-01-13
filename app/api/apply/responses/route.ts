import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { responses } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { isDeadlinePassed, TEAMS } from "@/lib/constants";
import { z } from "zod";

const teamIds = TEAMS.map(t => t.id) as string[];

const ResponseSchema = z.object({
  team_id: z.enum(teamIds),
  answers: z.record(z.string(), z.any())
});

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

  const body = await request.json();
  const result = ResponseSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: "Invalid Request: " + result.error.issues[0].message }, { status: 400 });
  }

  const { team_id, answers } = result.data;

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
