"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

interface MatchRecord {
    id: string;
    competition: string;
    opponent: string;
    venue: string;
    dateLabel: string;
    kickoff: string;
    status: "UPCOMING" | "COMPLETED";
    homeScore: number | null;
    awayScore: number | null;
    team?: { slug: string; name: string };
}

interface ApplicationRecord {
    id: string;
    fullName: string;
    studentId: string;
    programme: string;
    teamChoice: string;
    position: string | null;
    status: string;
}

export function ClubStaffConsole() {
    const { data: session, isPending } = useSession();
    const role = ((session?.user as { role?: string } | undefined)?.role ?? "FAN").toUpperCase();
    const isStaff = role === "ADMIN" || role === "COACH";

    const [matches, setMatches] = useState<MatchRecord[]>([]);
    const [applications, setApplications] = useState<ApplicationRecord[]>([]);
    const [scoreDrafts, setScoreDrafts] = useState<
        Record<string, { homeScore: string; awayScore: string; status: "UPCOMING" | "COMPLETED" }>
    >({});
    const [feedback, setFeedback] = useState<string | null>(null);
    const [busyId, setBusyId] = useState<string | null>(null);

    const loadConsoleData = useCallback(async () => {
        setFeedback(null);
        const [overviewRes, appsRes] = await Promise.all([
            fetch("/api/club-overview"),
            fetch("/api/join-applications"),
        ]);

        if (overviewRes.ok) {
            const overviewData = await overviewRes.json();
            const loadedMatches: MatchRecord[] = overviewData.matches ?? [];
            setMatches(loadedMatches);

            const initialDrafts: Record<
                string,
                { homeScore: string; awayScore: string; status: "UPCOMING" | "COMPLETED" }
            > = {};
            for (const m of loadedMatches) {
                initialDrafts[m.id] = {
                    homeScore: m.homeScore !== null ? String(m.homeScore) : "0",
                    awayScore: m.awayScore !== null ? String(m.awayScore) : "0",
                    status: m.status,
                };
            }
            setScoreDrafts(initialDrafts);
        }

        if (appsRes.ok) {
            const appsData = await appsRes.json();
            setApplications(appsData.applications ?? []);
        }
    }, []);

    useEffect(() => {
        if (!isPending && isStaff) {
            void loadConsoleData();
        }
    }, [isPending, isStaff, loadConsoleData]);

    if (isPending || !isStaff) {
        return null;
    }

    async function handleSaveMatch(matchId: string) {
        const draft = scoreDrafts[matchId];
        if (!draft) return;

        setBusyId(matchId);
        setFeedback(null);

        try {
            const res = await fetch(`/api/matches/${matchId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    homeScore: Number(draft.homeScore),
                    awayScore: Number(draft.awayScore),
                    status: draft.status,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                setFeedback(data.error ?? "Failed to update match.");
            } else {
                setFeedback(`Updated match ${data.match.opponent} (${data.match.status}).`);
                await loadConsoleData();
            }
        } catch {
            setFeedback("Network error while saving match.");
        } finally {
            setBusyId(null);
        }
    }

    async function handleApplicationStatus(appId: string, status: "APPROVED" | "REJECTED") {
        setBusyId(appId);
        setFeedback(null);

        try {
            const res = await fetch(`/api/join-applications/${appId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });

            const data = await res.json();
            if (!res.ok) {
                setFeedback(data.error ?? "Failed to update application.");
            } else {
                setFeedback(`Application for ${data.application.fullName} marked as ${status}.`);
                await loadConsoleData();
            }
        } catch {
            setFeedback("Network error while updating application.");
        } finally {
            setBusyId(null);
        }
    }

    return (
        <section className="border-t border-black/10 bg-[#FFFFFF]">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-0.5 w-7 bg-[#3B82F6]" />
                            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#3B82F6]">
                                {role} Operations Desk
                            </p>
                        </div>
                        <h2 className="mt-2 text-2xl font-bold text-[#080808] md:text-3xl">
                            Match Scores &amp; Squad Applications
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={() => void loadConsoleData()}
                        className="rounded-full border border-black/20 px-4 py-2 font-mono text-xs font-bold uppercase text-[#080808] transition hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:text-white"
                    >
                        Refresh Records
                    </button>
                </div>

                {feedback && (
                    <p className="mt-4 rounded-lg border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-4 py-2.5 text-sm font-medium text-[#080808]">
                        {feedback}
                    </p>
                )}

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                    <div className="rounded-2xl border border-black/15 bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-[#080808]">Fixtures &amp; Scorelines</h3>
                        <div className="mt-4 space-y-4">
                            {matches.map((m) => {
                                const draft = scoreDrafts[m.id] ?? {
                                    homeScore: "0",
                                    awayScore: "0",
                                    status: m.status,
                                };
                                return (
                                    <div
                                        key={m.id}
                                        className="rounded-xl border border-black/10 p-4"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase text-[#3B82F6]">
                        {m.competition} • {m.dateLabel}
                      </span>
                                            <span className="rounded-full bg-[#080808] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                        {draft.status}
                      </span>
                                        </div>
                                        <p className="mt-1 font-bold text-[#080808]">
                                            Tech Boyz FC vs {m.opponent}
                                        </p>
                                        <p className="text-xs text-black/65">{m.venue}</p>

                                        <div className="mt-3 flex flex-wrap items-center gap-2">
                                            <input
                                                type="number"
                                                min={0}
                                                value={draft.homeScore}
                                                onChange={(e) =>
                                                    setScoreDrafts((prev) => ({
                                                        ...prev,
                                                        [m.id]: { ...draft, homeScore: e.target.value },
                                                    }))
                                                }
                                                aria-label="Home score"
                                                className="w-16 rounded-lg border border-black/20 px-2.5 py-1 text-xs font-bold text-[#080808]"
                                            />
                                            <span className="font-mono text-xs font-bold text-black/60">-</span>
                                            <input
                                                type="number"
                                                min={0}
                                                value={draft.awayScore}
                                                onChange={(e) =>
                                                    setScoreDrafts((prev) => ({
                                                        ...prev,
                                                        [m.id]: { ...draft, awayScore: e.target.value },
                                                    }))
                                                }
                                                aria-label="Away score"
                                                className="w-16 rounded-lg border border-black/20 px-2.5 py-1 text-xs font-bold text-[#080808]"
                                            />
                                            <select
                                                value={draft.status}
                                                onChange={(e) =>
                                                    setScoreDrafts((prev) => ({
                                                        ...prev,
                                                        [m.id]: {
                                                            ...draft,
                                                            status: e.target.value as "UPCOMING" | "COMPLETED",
                                                        },
                                                    }))
                                                }
                                                aria-label="Match status"
                                                className="rounded-lg border border-black/20 px-2.5 py-1 text-xs font-semibold text-[#080808]"
                                            >
                                                <option value="UPCOMING">UPCOMING</option>
                                                <option value="COMPLETED">COMPLETED</option>
                                            </select>
                                            <button
                                                type="button"
                                                disabled={busyId === m.id}
                                                onClick={() => void handleSaveMatch(m.id)}
                                                className="rounded-full bg-[#3B82F6] px-4 py-1.5 font-mono text-[11px] font-bold uppercase text-white transition hover:bg-[#080808] disabled:opacity-50"
                                            >
                                                {busyId === m.id ? "Saving..." : "Save"}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-black/15 bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-[#080808]">Join Applications</h3>
                        <div className="mt-4 space-y-3">
                            {applications.length === 0 ? (
                                <p className="text-sm text-black/60">No applications submitted yet.</p>
                            ) : (
                                applications.map((app) => (
                                    <div
                                        key={app.id}
                                        className="rounded-xl border border-black/10 p-4"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="font-bold text-[#080808]">{app.fullName}</p>
                                            <span className="rounded-full bg-[#3B82F6]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#3B82F6]">
                        {app.status}
                      </span>
                                        </div>
                                        <p className="mt-0.5 text-xs text-black/70">
                                            {app.studentId} • {app.programme} • <strong>{app.teamChoice}</strong>
                                            {app.position ? ` (${app.position})` : ""}
                                        </p>
                                        <div className="mt-3 flex gap-2">
                                            <button
                                                type="button"
                                                disabled={busyId === app.id}
                                                onClick={() => void handleApplicationStatus(app.id, "APPROVED")}
                                                className="rounded-full bg-[#3B82F6] px-3.5 py-1 font-mono text-[10px] font-bold uppercase text-white transition hover:bg-[#080808] disabled:opacity-50"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                type="button"
                                                disabled={busyId === app.id}
                                                onClick={() => void handleApplicationStatus(app.id, "REJECTED")}
                                                className="rounded-full border border-black/20 px-3.5 py-1 font-mono text-[10px] font-bold uppercase text-[#080808] transition hover:border-[#080808] hover:bg-[#080808] hover:text-white disabled:opacity-50"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}