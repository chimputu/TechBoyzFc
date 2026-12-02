"use client";

import { FormEvent, useState } from "react";
import { signIn, signOut, useSession } from "@/lib/auth-client";

export function ClubAuthBar() {
    const { data: session, isPending } = useSession();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const result = await signIn.email({ email, password });
        setLoading(false);

        if (result.error) {
            setError(result.error.message ?? "Sign in failed.");
        } else {
            setEmail("");
            setPassword("");
        }
    }

    if (isPending) {
        return (
            <div className="rounded-xl border border-black/10 bg-white px-4 py-2.5 font-mono text-xs text-black/60">
                Checking session...
            </div>
        );
    }

    if (session?.user) {
        const role = ((session.user as { role?: string }).role ?? "FAN").toUpperCase();
        return (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/15 bg-white px-4 py-3 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-[#3B82F6] px-2.5 py-0.5 font-mono font-bold uppercase text-white">
            {role}
          </span>
                    <span className="font-semibold text-[#080808]">{session.user.name}</span>
                    <span className="text-black/60">({session.user.email})</span>
                </div>
                <button
                    type="button"
                    onClick={() => signOut()}
                    className="rounded-full border border-black/20 px-4 py-1.5 font-mono text-[11px] font-bold uppercase text-[#080808] transition hover:border-[#080808] hover:bg-[#080808] hover:text-white"
                >
                    Sign Out
                </button>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleLogin}
            className="flex flex-wrap items-center gap-2.5 rounded-xl border border-black/15 bg-white p-3 shadow-sm"
        >
      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#3B82F6]">
        Club Portal Login
      </span>
            <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="rounded-lg border border-black/20 px-3 py-1.5 text-xs text-[#080808] focus:border-[#3B82F6] focus:outline-none"
            />
            <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="rounded-lg border border-black/20 px-3 py-1.5 text-xs text-[#080808] focus:border-[#3B82F6] focus:outline-none"
            />
            <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-[#080808] px-4 py-1.5 font-mono text-[11px] font-bold uppercase text-white transition hover:bg-[#3B82F6] disabled:opacity-50"
            >
                {loading ? "Signing in..." : "Sign In"}
            </button>
            {error && <span className="text-xs font-medium text-red-600">{error}</span>}
        </form>
    );
}