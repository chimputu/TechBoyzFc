import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const [teams, players, matches, standings, news, media] = await Promise.all([
            prisma.team.findMany({ orderBy: { createdAt: "asc" } }),
            prisma.player.findMany({
                include: { team: { select: { slug: true, name: true } } },
                orderBy: [{ teamId: "asc" }, { number: "asc" }],
            }),
            prisma.match.findMany({
                include: { team: { select: { slug: true, name: true } } },
                orderBy: { createdAt: "desc" },
            }),
            prisma.standingRow.findMany({
                orderBy: { pos: "asc" },
            }),
            prisma.newsPost.findMany({
                where: { published: true },
                orderBy: { createdAt: "desc" },
            }),
            prisma.mediaItem.findMany({
                orderBy: { createdAt: "desc" },
            }),
        ]);

        return NextResponse.json({
            teams,
            players,
            matches,
            standings,
            news,
            media,
        });
    } catch (error) {
        console.error("GET /api/club-overview failed:", error);
        return NextResponse.json(
            { error: "Failed to load club overview" },
            { status: 500 }
        );
    }
}