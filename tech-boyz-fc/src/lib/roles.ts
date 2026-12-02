import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export type ClubRole = "FAN" | "PLAYER" | "COACH" | "ADMIN";

export async function getActiveSession() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });
    return session;
}

export function hasRequiredRole(
    userRole: string | undefined,
    allowedRoles: ClubRole[]
): boolean {
    if (!userRole) return false;
    return allowedRoles.includes(userRole.toUpperCase() as ClubRole);
}

export async function requireRole(allowedRoles: ClubRole[]) {
    const session = await getActiveSession();
    if (!session?.user) {
        return { ok: false as const, status: 401, error: "Unauthorized" };
    }

    const role = (session.user as { role?: string }).role ?? "FAN";
    if (!hasRequiredRole(role, allowedRoles)) {
        return { ok: false as const, status: 403, error: "Forbidden: insufficient role" };
    }

    return { ok: true as const, session, role: role.toUpperCase() as ClubRole };
}