
import { NextResponse } from "next/server";
import { getSession, logout } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const GET = async () => {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  // Fetch full user details from DB
  const [user] = await db.select().from(users).where(eq(users.id, session.id as string));

  if (!user) {
    await logout();
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({ user });
};
