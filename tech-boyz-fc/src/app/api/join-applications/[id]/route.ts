import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/roles";

const ALLOWED_STATUSES = new Set(["PENDING", "APPROVED", "REJECTED"]);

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
        const status = String(body.status ?? "").toUpperCase();

        if (!ALLOWED_STATUSES.has(status)) {
            return NextResponse.json(
                { error: "Status must be PENDING, APPROVED, or REJECTED" },
                { status: 400 }
            );
        }

        const updated = await prisma.joinApplication.update({
            where: { id },
            data: { status },
        });

        return NextResponse.json({ application: updated });
    } catch (error) {
        console.error("PATCH /api/join-applications/[id] failed:", error);
        return NextResponse.json(
            { error: "Failed to update application status" },
            { status: 500 }
        );
    }
}