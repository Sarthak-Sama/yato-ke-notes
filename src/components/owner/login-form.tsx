"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/app/actions/auth";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      const result = await login(new FormData(event.currentTarget));
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.push("/owner");
      router.refresh();
    } catch {
      setError("The desk could not be opened. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-9" noValidate>
      <label htmlFor="email" className="block font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--ink)]">
        Owner email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        className="mt-3 w-full border-2 border-[var(--line)] bg-[var(--card)] px-4 py-3.5 font-mono text-sm text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--sheet)]"
      />
      <div aria-live="polite" className="mt-3 min-h-6 font-mono text-xs font-bold text-[var(--accent-deep)]">
        {error}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-3 w-full border-2 border-[var(--line)] bg-[var(--ink)] px-5 py-3.5 font-mono text-xs font-black uppercase tracking-[0.14em] text-[var(--inverse)] shadow-[4px_4px_0_var(--accent)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--sheet)] active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Opening…" : "Open the writing desk"}
      </button>
    </form>
  );
}
