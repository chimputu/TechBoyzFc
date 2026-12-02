import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getActiveSession, requireRole } from "@/lib/roles";

export async function GET() {
    const guard = await requireRole(["ADMIN", "COACH"]);
    if (!guard.ok) {
        return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    const applications = await prisma.joinApplication.findMany({
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ applications });
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const fullName = String(body.fullName ?? "").trim();
        const studentId = String(body.studentId ?? "").trim();
        const programme = String(body.programme ?? "").trim();
        const teamChoice = String(body.teamChoice ?? "").trim();
        const position = body.position ? String(body.position).trim() : null;

        if (!fullName || !studentId || !programme || !teamChoice) {
            return NextResponse.json(
                { error: "fullName, studentId, programme, and teamChoice are required" },
                { status: 400 }
            );
        }

        const session = await getActiveSession();

        const application = await prisma.joinApplication.create({
            data: {
                userId: session?.user?.id ?? null,
                fullName,
                studentId,
                programme,
                teamChoice,
                position,
            },
        });

        return NextResponse.json({ application }, { status: 201 });
    } catch (error) {
        console.error("POST /api/join-applications failed:", error);
        return NextResponse.json(
            { error: "Failed to submit join application" },
            { status: 500 }
        );
    }
}