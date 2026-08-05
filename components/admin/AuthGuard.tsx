"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getAdminSession } from "@/lib/auth";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (!getAdminSession()) {
      router.replace("/admin/login");
      return;
    }

    setIsChecking(false);
  }, [router]);

  if (isChecking) {
    return <div className="grid min-h-screen place-items-center bg-[#f8fbff] text-slate-500">Checking your session…</div>;
  }

  return <>{children}</>;
}
