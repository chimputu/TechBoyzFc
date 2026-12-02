export interface VideoItem {
    id: string;
    title: string;
    category: string;
    youtubeId: string;
    duration: string;
}

export interface PhotoItem {
    id: string;
    title: string;
    tag: string;
    caption: string;
    imageUrl?: string;
}

export const VIDEOS: VideoItem[] = [
    {
        id: "vid-1",
        title: "Zambia 4-2 Congo Brazzaville | Highlights | 2026 World Cup Qualifiers (CAF)",
        category: "Match Highlights",
        youtubeId: "yV2jgotvHec",
        duration: "08:31",
    },
    {
        id: "vid-2",
        title: "Zambia 2-1 Comoros | Extended Highlights | AFCON Qualifier",
        category: "Match Highlights",
        youtubeId: "iCP5_BRQqjs",
        duration: "09:46",
    },
    {
        id: "vid-3",
        title: "Zambia 1-0 Ivory Coast | Extended Highlights | AFCON 2025 Qualifier",
        category: "Match Highlights",
        youtubeId: "WAfTFxpmteM",
        duration: "09:18",
    },
    {
        id: "vid-4",
        title: "SABOBO HIGHLIGHTS",
        category: "Squad Spotlight",
        youtubeId: "gGBbl7zvJNM",
        duration: "12:55",
    },
    {
        id: "vid-5",
        title: "Zambia 8-0 Namibia | #AFCONU17 COSAFA Qualifier | Highlights",
        category: "Youth Highlights",
        youtubeId: "-NQhvKviCDo",
        duration: "07:31",
    },
    {
        id: "vid-6",
        title: "Uganda vs Zambia, U-17 Women's World Cup Qualifier First Leg",
        category: "Women's Football",
        youtubeId: "CWOTL0YBQ1Y",
        duration: "04:41",
    },
];

export const PHOTOS: PhotoItem[] = [
    {
        id: "ph-1",
        title: "Main Campus Kickoff",
        tag: "First Team",
        caption: "Starting XI lineup before inter-departmental clash.",
    },
    {
        id: "ph-2",
        title: "Women's Squad Warmup",
        tag: "Women's Team",
        caption: "Pre-match possession rondo at Main Campus Pitch B.",
    },
    {
        id: "ph-3",
        title: "Net Dominance",
        tag: "Volleyball",
        caption: "Double block at the net during the SET Tournament.",
    },
    {
        id: "ph-4",
        title: "Code Hard. Play Harder.",
        tag: "Club Culture",
        caption: "Computer Science 4th-year founders celebrating a clean sheet.",
    },
];