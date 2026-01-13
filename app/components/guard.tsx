"use client"

import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/use-auth";
import { useEffect } from "react";

export default function AuthGuard() {
  const router = useRouter();
  const { loading, user } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/login")
    }
  }, [loading, user, router]);

  return null;
}