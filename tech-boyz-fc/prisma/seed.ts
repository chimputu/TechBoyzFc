import "dotenv/config";
import { PrismaClient, SquadRole, MatchStatus, Role } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.user.upsert({
        where: { email: "admin@techboyzfc.mu.zm" },
        update: { role: Role.ADMIN },
        create: {
            email: "admin@techboyzfc.mu.zm",
            name: "Kafiswe Chimputu Jr",
            studentId: "MU-CS-2026-001",
            role: Role.ADMIN,
        },
    });

    const firstTeam = await prisma.team.upsert({
        where: { slug: "first-team" },
        update: {},
        create: {
            slug: "first-team",
            name: "First Team",
            tagline: "Men's Senior Squad • MU League & Programme Cup",
            blurb:
                "High-pressing, disciplined football built by student-athletes at Mulungushi University.",
            coachName: "Kafiswe Chimputu Jr",
            coachRole: "Player-Manager / CDM",
            coachBio: "Fourth-year Computer Science student-athlete driving match tempo and discipline.",
        },
    });

    const womensTeam = await prisma.team.upsert({
        where: { slug: "womens-team" },
        update: {},
        create: {
            slug: "womens-team",
            name: "Women's Team",
            tagline: "Women's Football Squad • Campus & Invitational",
            blurb: "Fast transitions, composed build-up play, and relentless competitive spirit.",
            coachName: "Mwaka Zulu",
            coachRole: "Squad Captain & Lead",
            coachBio: "Leading midfield coordination and squad cohesion across campus fixtures.",
        },
    });

    const volleyballTeam = await prisma.team.upsert({
        where: { slug: "volleyball" },
        update: {},
        create: {
            slug: "volleyball",
            name: "Volleyball",
            tagline: "SET Tournament Squad",
            blurb: "Sharp floor defense, coordinated spikes, and high-energy set play.",
            coachName: "Mweemba Lungu",
            coachRole: "Court Captain",
            coachBio: "Organizing net defense and attacking rotations for Tech Boyz FC.",
        },
    });

    const starters = [
        { number: 1, name: "Butemwe", position: "Goalkeeper", shortPos: "GK" },
        { number: 2, name: "Lamaswala", position: "Right Back", shortPos: "RB" },
        { number: 3, name: "Mate H", position: "Center Back", shortPos: "CB" },
        { number: 4, name: "Adon C", position: "Center Back", shortPos: "CB" },
        { number: 5, name: "Edward K Jr", position: "Left Back", shortPos: "LB" },
        { number: 6, name: "Kafiswe Jr", position: "Central Defensive Midfielder", shortPos: "CDM" },
        { number: 7, name: "Jimmy", position: "Right Winger", shortPos: "RW" },
        { number: 8, name: "Given Nkonde", position: "Central Midfielder", shortPos: "CM" },
        { number: 9, name: "Christopher Nyirongo", position: "Striker", shortPos: "ST" },
        { number: 10, name: "Chawa", position: "Attacking Midfielder", shortPos: "CAM" },
        { number: 11, name: "Micheal", position: "Left Winger", shortPos: "LW" },
    ];

    for (const p of starters) {
        await prisma.player.upsert({
            where: { teamId_number: { teamId: firstTeam.id, number: p.number } },
            update: { name: p.name, position: p.position, shortPos: p.shortPos },
            create: {
                teamId: firstTeam.id,
                number: p.number,
                name: p.name,
                position: p.position,
                shortPos: p.shortPos,
                squadRole: SquadRole.STARTER,
                programme: "BSc Computer Science",
                year: "Year 4",
                statLabels: ["Apps", "Goals", "Assists"],
            },
        });
    }

    const subsAndReserves = [
        { number: 14, name: "Jr", position: "Utility", shortPos: "SUB", role: SquadRole.SUBSTITUTION },
        { number: 15, name: "Chiza Killian", position: "Midfielder", shortPos: "CM", role: SquadRole.SUBSTITUTION },
        { number: 16, name: "Paul", position: "Defender", shortPos: "DEF", role: SquadRole.SUBSTITUTION },
        { number: 17, name: "Nawa", position: "Squad Reserve", shortPos: "RES", role: SquadRole.RESERVE },
        { number: 18, name: "Edwin", position: "Squad Reserve", shortPos: "RES", role: SquadRole.RESERVE },
        { number: 19, name: "Lloyd Bulaya", position: "Squad Reserve", shortPos: "RES", role: SquadRole.RESERVE },
    ];

    for (const p of subsAndReserves) {
        await prisma.player.upsert({
            where: { teamId_number: { teamId: firstTeam.id, number: p.number } },
            update: { name: p.name, position: p.position, shortPos: p.shortPos, squadRole: p.role },
            create: {
                teamId: firstTeam.id,
                number: p.number,
                name: p.name,
                position: p.position,
                shortPos: p.shortPos,
                squadRole: p.role,
                programme: "BSc Computer Science",
                year: "Year 3–4",
                statLabels: ["Apps", "Goals", "Assists"],
            },
        });
    }

    await prisma.standingRow.deleteMany({ where: { competition: "MU League" } });
    await prisma.standingRow.createMany({
        data: [
            { pos: 1, teamName: "Tech Boyz FC", played: 4, won: 3, drawn: 1, lost: 0, gd: "+6", points: 10, isClub: true },
            { pos: 2, teamName: "SET United", played: 4, won: 2, drawn: 1, lost: 1, gd: "+2", points: 7, isClub: false },
            { pos: 3, teamName: "ICT Rovers", played: 4, won: 1, drawn: 2, lost: 1, gd: "0", points: 5, isClub: false },
            { pos: 4, teamName: "Engineering Athletic", played: 4, won: 1, drawn: 0, lost: 3, gd: "-8", points: 3, isClub: false },
        ],
    });

    await prisma.match.createMany({
        data: [
            {
                teamId: firstTeam.id,
                competition: "Programme Cup",
                opponent: "Tech Boyz FC 3rd Years",
                venue: "Mulungushi Main Campus Pitch A",
                dateLabel: "27-11-2026",
                kickoff: "15:30 CAT",
                status: MatchStatus.COMPLETED,
                homeScore: 3,
                awayScore: 1,
            },
            {
                teamId: firstTeam.id,
                competition: "MU League",
                opponent: "SET United",
                venue: "Mulungushi Main Campus Pitch A",
                dateLabel: "Upcoming",
                kickoff: "15:00 CAT",
                status: MatchStatus.UPCOMING,
            },
        ],
        skipDuplicates: true,
    });

    await prisma.mediaItem.createMany({
        data: [
            { kind: "VIDEO", title: "Zambia 4-2 Congo Brazzaville | Highlights | 2026 World Cup Qualifiers (CAF)", category: "Match Highlights", youtubeId: "yV2jgotvHec", duration: "08:31" },
            { kind: "VIDEO", title: "Zambia 2-1 Comoros | Extended Highlights | AFCON Qualifier", category: "Match Highlights", youtubeId: "iCP5_BRQqjs", duration: "09:46" },
            { kind: "VIDEO", title: "Zambia 1-0 Ivory Coast | Extended Highlights | AFCON 2025 Qualifier", category: "Match Highlights", youtubeId: "WAfTFxpmteM", duration: "09:18" },
            { kind: "VIDEO", title: "SABOBO HIGHLIGHTS", category: "Squad Spotlight", youtubeId: "gGBbl7zvJNM", duration: "12:55" },
            { kind: "VIDEO", title: "Zambia 8-0 Namibia | #AFCONU17 COSAFA Qualifier | Highlights", category: "Youth Highlights", youtubeId: "-NQhvKviCDo", duration: "07:31" },
            { kind: "VIDEO", title: "Uganda vs Zambia, U-17 Women's World Cup Qualifier First Leg", category: "Women's Football", youtubeId: "CWOTL0YBQ1Y", duration: "04:41" },
        ],
        skipDuplicates: true,
    });

    console.log("Seeded Tech Boyz FC database successfully:", {
        teams: [firstTeam.slug, womensTeam.slug, volleyballTeam.slug],
    });
}

main()
    .catch((err) => {
        console.error("Seed error:", err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
        await pool.end();
    });