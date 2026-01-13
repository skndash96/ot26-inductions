"use server";

import AuthGuard from "@/app/components/guard";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return <>
    <AuthGuard />
    {children}
  </>
}
