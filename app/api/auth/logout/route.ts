
import { NextResponse } from "next/server";
import { logout } from "@/lib/auth";

export const POST = async () => {
  await logout();
  return NextResponse.json({ success: true });
};
