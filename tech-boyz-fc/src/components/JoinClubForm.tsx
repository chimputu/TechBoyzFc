"use client";

import { FormEvent, useState } from "react";

export function JoinClubForm() {
    const [fullName, setFullName] = useState("");
    const [studentId, setStudentId] = useState("");
    const [programme, setProgramme] = useState("BSc Computer Science");
    const [teamChoice, setTeamChoice] = useState("First Team");
    const [position, setPosition] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState<{
        type: "success" | "error";
        text: string;
    } | null>(null);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitting(true);
        setMessage(null);

        try {
            const res = await fetch("/api/join-applications", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    fullName,
                    studentId,
                    programme,
                    teamChoice,
                    position: position || null,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                setMessage({
                    type: "error",
                    text: data.error ?? "Could not submit your application.",
                });
                return;
            }

            setMessage({
                type: "success",
                text: `Application received for ${fullName} (${teamChoice}). Status: ${data.application?.status ?? "PENDING"}.`,
            });
            setFullName("");
            setStudentId("");
            setPosition("");
        } catch {
            setMessage({
                type: "error",
                text: "Network error while submitting application.",
            });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-black/15 bg-white p-6 shadow-md"
        >
            <h3 className="text-xl font-bold text-[#080808]">Apply to Join Tech Boyz FC</h3>
            <p className="mt-1 text-sm text-black/70">
                Open to student-athletes across First Team, Women&apos;s Team, and Volleyball.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#080808]">
                        Full Name
                    </label>
                    <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Chanda Mwape"
                        className="mt-1.5 w-full rounded-lg border border-black/20 bg-white px-3.5 py-2 text-sm text-[#080808] focus:border-[#3B82F6] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#080808]">
                        Student ID
                    </label>
                    <input
                        type="text"
                        required
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="e.g. MU-CS-2026-042"
                        className="mt-1.5 w-full rounded-lg border border-black/20 bg-white px-3.5 py-2 text-sm text-[#080808] focus:border-[#3B82F6] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#080808]">
                        Programme
                    </label>
                    <input
                        type="text"
                        required
                        value={programme}
                        onChange={(e) => setProgramme(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-black/20 bg-white px-3.5 py-2 text-sm text-[#080808] focus:border-[#3B82F6] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#080808]">
                        Squad
                    </label>
                    <select
                        value={teamChoice}
                        onChange={(e) => setTeamChoice(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-black/20 bg-white px-3.5 py-2 text-sm text-[#080808] focus:border-[#3B82F6] focus:outline-none"
                    >
                        <option value="First Team">First Team</option>
                        <option value="Women's Team">Women&apos;s Team</option>
                        <option value="Volleyball">Volleyball</option>
                    </select>
                </div>

                <div className="sm:col-span-2">
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#080808]">
                        Preferred Position / Role (Optional)
                    </label>
                    <input
                        type="text"
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        placeholder="e.g. CDM / Central Midfielder or Libero"
                        className="mt-1.5 w-full rounded-lg border border-black/20 bg-white px-3.5 py-2 text-sm text-[#080808] focus:border-[#3B82F6] focus:outline-none"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="mt-5 rounded-full bg-[#3B82F6] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#080808] disabled:opacity-50"
            >
                {submitting ? "Submitting..." : "Submit Application"}
            </button>

            {message && (
                <p
                    className={`mt-4 text-sm font-medium ${
                        message.type === "success" ? "text-[#3B82F6]" : "text-red-600"
                    }`}
                >
                    {message.text}
                </p>
            )}
        </form>
    );
}