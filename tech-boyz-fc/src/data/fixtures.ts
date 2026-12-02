import { TeamSlug } from "./teams";

export type CompetitionName = "MU League" | "Programme Cup" | "SET Tournament";

export interface MatchItem {
    id: string;
    teamSlug: TeamSlug;
    teamName: string;
    competition: CompetitionName;
    opponent: string;
    venue: string;
    dateLabel: string;
    kickoff: string;
    status: "upcoming" | "completed";
    homeScore?: number;
    awayScore?: number;
}

export const MATCHES: MatchItem[] = [
    {
        id: "m-1",
        teamSlug: "first-team",
        teamName: "First Team",
        competition: "MU League",
        opponent: "CS 3rd Years XI",
        venue: "Main Campus Pitch A",
        dateLabel: "27 Nov 2026",
        kickoff: "15:30 CAT",
        status: "completed",
        homeScore: 3,
        awayScore: 1,
    },
    {
        id: "m-2",
        teamSlug: "womens-team",
        teamName: "Women's Team",
        competition: "Programme Cup",
        opponent: "School of Business",
        venue: "Main Campus Pitch B",
        dateLabel: "29 Nov 2026",
        kickoff: "14:00 CAT",
        status: "completed",
        homeScore: 2,
        awayScore: 0,
    },
    {
        id: "m-3",
        teamSlug: "volleyball",
        teamName: "Volleyball",
        competition: "SET Tournament",
        opponent: "Engineering Spikers",
        venue: "Indoor Sports Arena",
        dateLabel: "30 Nov 2026",
        kickoff: "16:30 CAT",
        status: "completed",
        homeScore: 3,
        awayScore: 1,
    },
    {
        id: "m-4",
        teamSlug: "first-team",
        teamName: "First Team",
        competition: "SET Tournament",
        opponent: "Civil & Mechanical XI",
        venue: "Main Campus Stadium",
        dateLabel: "05 Dec 2026",
        kickoff: "15:00 CAT",
        status: "upcoming",
    },
    {
        id: "m-5",
        teamSlug: "womens-team",
        teamName: "Women's Team",
        competition: "MU League",
        opponent: "Natural Sciences",
        venue: "Main Campus Pitch A",
        dateLabel: "06 Dec 2026",
        kickoff: "10:30 CAT",
        status: "upcoming",
    },
    {
        id: "m-6",
        teamSlug: "volleyball",
        teamName: "Volleyball",
        competition: "Programme Cup",
        opponent: "IT & Cyber Spikers",
        venue: "Court 1 — Sports Complex",
        dateLabel: "06 Dec 2026",
        kickoff: "14:00 CAT",
        status: "upcoming",
    },
];