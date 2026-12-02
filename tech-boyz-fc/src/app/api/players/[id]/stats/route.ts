import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/roles";

export async function PATCH(
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    const guard = await requireRole(["ADMIN", "COACH", "PLAYER"]);
    if (!guard.ok) {
        return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    try {
        const { id } = await context.params;
        const body = await request.json();

        const updated = await prisma.player.update({
            where: { id },
            data: {
                ...(typeof body.appearances === "number" ? { appearances: body.appearances } : {}),
                ...(typeof body.seasonApps === "number" ? { seasonApps: body.seasonApps } : {}),
                ...(typeof body.goalsOrPoints === "number"
                    ? { goalsOrPoints: body.goalsOrPoints }
                    : {}),
                ...(typeof body.seasonGoals === "number" ? { seasonGoals: body.seasonGoals } : {}),
                ...(typeof body.assistsOrBlocks === "number"
                    ? { assistsOrBlocks: body.assistsOrBlocks }
                    : {}),
                ...(typeof body.seasonAssists === "number"
                    ? { seasonAssists: body.seasonAssists }
                    : {}),
            },
        });

        return NextResponse.json({ player: updated });
    } catch (error) {
        console.error("PATCH /api/players/[id]/stats failed:", error);
        return NextResponse.json(
            { error: "Failed to update player stats" },
            { status: 500 }
        );
    }
}