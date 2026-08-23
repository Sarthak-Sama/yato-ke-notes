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
      className="rounded-sm font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#73786b] underline decoration-[#a3a691] underline-offset-4 outline-none hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf] disabled:opacity-60"
    >
      {pending ? "Closing…" : "Log out"}
    </button>
  );
}
