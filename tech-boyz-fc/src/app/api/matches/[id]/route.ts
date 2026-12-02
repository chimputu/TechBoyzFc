import { NextRequest, NextResponse } from "next/server";
import { MatchStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/roles";

export async function PATCH(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const guard = await requireRole(["ADMIN", "COACH"]);
    if (!guard.ok) {
        return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    try {
        const { id } = await context.params;
        const body = await request.json();

        const homeScore =
            body.homeScore !== undefined ? Number(body.homeScore) : undefined;
        const awayScore =
            body.awayScore !== undefined ? Number(body.awayScore) : undefined;
        const status =
            body.status === "COMPLETED"
                ? MatchStatus.COMPLETED
                : body.status === "UPCOMING"
                    ? MatchStatus.UPCOMING
                    : undefined;

        const updated = await prisma.match.update({
            where: { id },
            data: {
                ...(homeScore !== undefined && !Number.isNaN(homeScore) ? { homeScore } : {}),
                ...(awayScore !== undefined && !Number.isNaN(awayScore) ? { awayScore } : {}),
                ...(status ? { status } : {}),
            },
        });

        return NextResponse.json({ match: updated });
    } catch (error) {
        console.error("PATCH /api/matches/[id] failed:", error);
        return NextResponse.json(
            { error: "Failed to update match" },
            { status: 500 }
        );
    }
}