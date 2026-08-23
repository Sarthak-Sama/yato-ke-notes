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
      <label htmlFor="email" className="block font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#51594c]">
        Owner email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@example.com"
        className="mt-3 w-full rounded-sm border border-[#747b68]/55 bg-[#f8f3e7]/70 px-4 py-3.5 font-sans text-base text-[#282d28] shadow-[inset_0_-1px_0_rgba(94,100,84,0.13)] outline-none placeholder:text-[#686d62] focus:border-[#6b735e] focus:ring-2 focus:ring-[#8b4e32]/45"
      />
      <div aria-live="polite" className="mt-3 min-h-6 font-sans text-sm text-[#913f2c]">
        {error}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-3 w-full rounded-sm border border-[#58604f] bg-[#4d5548] px-5 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#f7f2e7] shadow-[3px_3px_0_#bdaf95] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf] active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Opening…" : "Open the writing desk"}
      </button>
    </form>
  );
}
