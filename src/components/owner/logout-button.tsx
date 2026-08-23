"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/app/actions/auth";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await logout();
        router.push("/owner/login");
        router.refresh();
      }}
      className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[var(--ink)] underline decoration-2 underline-offset-4 outline-none hover:text-[var(--accent-deep)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)] disabled:opacity-60"
    >
      {pending ? "Closing…" : "Log out"}
    </button>
  );
}
