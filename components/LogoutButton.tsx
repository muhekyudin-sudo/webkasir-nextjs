"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export function LogoutButton({ className, children }: { className?: string; children: ReactNode }) {
  const router = useRouter();
  const [error, setError] = useState("");

  const signOut = async () => {
    setError("");
    const { error: signOutError } = await createClient().auth.signOut();
    if (signOutError) {
      setError("Logout gagal. Coba lagi.");
      return;
    }
    router.replace("/login");
    router.refresh();
  };

  return (
    <>
      <button className={className} type="button" onClick={signOut}>{children}</button>
      {error && <span className="logout-error" role="alert">{error}</span>}
    </>
  );
}
