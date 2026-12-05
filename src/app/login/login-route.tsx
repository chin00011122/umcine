"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoginPage } from "@/screens/account/login-page";
import { useAuthStore } from "@/stores/auth-store";

export function LoginRouteScreen() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  useEffect(() => {
    if (hasHydrated && accessToken) router.replace("/");
  }, [accessToken, hasHydrated, router]);

  if (!hasHydrated || accessToken) {
    return <main className="p-8" role="status">로그인 상태를 확인하고 있어요.</main>;
  }

  return <LoginPage />;
}
