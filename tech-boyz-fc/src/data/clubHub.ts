export interface StandingRow {
    pos: number;
    team: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    gd: string;
    points: number;
    isClub?: boolean;
}

export interface NewsItem {
    id: string;
    category: string;
    date: string;
    title: string;
    summary: string;
    featured?: boolean;
    imageUrl?: string;
}

export const STANDINGS: StandingRow[] = [
    {
        pos: 1,
        team: "Tech Boyz FC",
        played: 6,
        won: 5,
        drawn: 1,
        lost: 0,
        gd: "+14",
        points: 16,
        isClub: true,
    },
    {
        pos: 2,
        team: "Civil & Mechanical XI",
        played: 6,
        won: 4,
        drawn: 1,
        lost: 1,
        gd: "+8",
        points: 13,
    },
    {
        pos: 3,
        team: "CS 3rd Years XI",
        played: 6,
        won: 3,
        drawn: 1,
        lost: 2,
        gd: "+3",
        points: 10,
    },
    {
        pos: 4,
        team: "Natural Sciences FC",
        played: 6,
        won: 2,
        drawn: 0,
        lost: 4,
        gd: "-6",
        points: 6,
    },
    {
        pos: 5,
        team: "School of Business",
        played: 6,
        won: 0,
        drawn: 1,
        lost: 5,
        gd: "-19",
        points: 1,
    },
];

export const NEWS_ITEMS: NewsItem[] = [
    {
        id: "n-1",
        category: "SET Tournament",
        date: "02 Dec 2026",
        title: "Tech Boyz FC Ready For SET Tournament Clash",
        summary:
            "Final tactical preparations complete ahead of Saturday's SET Tournament showdown against Civil & Mechanical XI at Main Campus Stadium...",
        featured: true,
    },
    {
        id: "n-2",
        category: "MU League",
        date: "28 Nov 2026",
        title: "The Tech Boyz Have Claimed Top Spot!",
        summary:
            "Christopher Nyirongo netted twice in a 3-1 MU League triumph over CS 3rd Years XI to keep our unbeaten run intact.",
    },
    {
        id: "n-3",
        category: "Club Statement",
        date: "30 Nov 2026",
        title: "Club Statement: ICT Department Squad Trials",
        summary:
            "Registration opens soon for all programmes across the ICT department with Student ID eligibility verification.",
    },
    {
        id: "n-4",
        category: "Programme Cup",
        date: "01 Dec 2026",
        title: "Official: Three Squads Locked In For Programme Cup",
        summary:
            "First Team, Women's Team, and Volleyball confirm matchday rosters backed by ICTAZ Mulungushi University Chapter.",
    },
];