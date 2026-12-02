import { Player } from "@/data/teams";

interface TacticalPitchProps {
    players: Player[];
    isVolleyball?: boolean;
}

interface Spot {
    x: number;
    y: number;
    player: Player;
}

export function TacticalPitch({
                                  players,
                                  isVolleyball = false,
                              }: TacticalPitchProps) {
    if (isVolleyball) {
        const courtSpots: { x: number; y: number; code: string }[] = [
            { x: 25, y: 24, code: "OH" },
            { x: 50, y: 22, code: "MB" },
            { x: 75, y: 24, code: "OPP" },
            { x: 28, y: 74, code: "S" },
            { x: 50, y: 78, code: "L" },
            { x: 72, y: 74, code: "OH" },
        ];

        const used = new Set<string>();
        const assigned: Spot[] = courtSpots
            .map((spot) => {
                const match = players.find(
                    (p) => p.shortPos === spot.code && !used.has(p.id)
                );
                if (!match) return null;
                used.add(match.id);
                return { x: spot.x, y: spot.y, player: match };
            })
            .filter((s): s is Spot => s !== null);

        return (
            <div className="relative mx-auto mt-8 aspect-[4/5] w-full max-w-4xl overflow-hidden rounded-3xl border border-black/15 bg-blue-500 shadow-2xl sm:aspect-[16/11]">
                <svg
                    viewBox="0 0 1000 680"
                    className="h-full w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <rect x="0" y="0" width="1000" height="680" fill="#3b82f6" />
                    <rect
                        x="90"
                        y="50"
                        width="820"
                        height="580"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="4"
                    />
                    <line
                        x1="90"
                        y1="243"
                        x2="910"
                        y2="243"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeDasharray="10 8"
                    />
                    <line
                        x1="90"
                        y1="340"
                        x2="910"
                        y2="340"
                        stroke="#ffffff"
                        strokeWidth="5"
                    />
                    <line
                        x1="90"
                        y1="437"
                        x2="910"
                        y2="437"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeDasharray="10 8"
                    />
                    <circle cx="500" cy="340" r="18" fill="#000000" stroke="#ffffff" strokeWidth="3" />
                    <circle cx="500" cy="340" r="6" fill="#ffffff" />
                </svg>

                {assigned.map(({ x, y, player }) => (
                    <div
                        key={player.id}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    >
                        <div className="flex w-[clamp(4rem,22vw,5.5rem)] flex-col items-center rounded-xl border border-white/35 bg-black/85 px-1 py-1.5 text-center shadow-lg backdrop-blur-sm sm:w-32 sm:px-3 sm:py-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 font-display text-[11px] font-bold text-white sm:h-8 sm:w-8 sm:text-sm">
                {player.number}
              </span>
                            <p className="mt-1 w-full truncate text-[9px] font-bold text-white sm:text-xs">
                                {player.name}
                            </p>
                            <span className="font-mono text-[9px] font-bold uppercase text-blue-500 sm:text-[10px]">
                {player.shortPos}
              </span>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    const slotsByPos: Record<string, { x: number; y: number }[]> = {
        LW: [{ x: 22, y: 17 }],
        ST: [{ x: 50, y: 13 }],
        RW: [{ x: 78, y: 17 }],
        CAM: [{ x: 50, y: 34 }],
        CM: [
            { x: 32, y: 38 },
            { x: 68, y: 38 },
        ],
        CDM: [
            { x: 34, y: 43 },
            { x: 66, y: 43 },
        ],
        LB: [{ x: 16, y: 66 }],
        CB: [
            { x: 38, y: 71 },
            { x: 62, y: 71 },
        ],
        RB: [{ x: 84, y: 66 }],
        GK: [{ x: 50, y: 89 }],
    };

    const posCounters: Record<string, number> = {};
    const spots: Spot[] = players.map((player) => {
        const list = slotsByPos[player.shortPos] ?? [{ x: 50, y: 50 }];
        const idx = posCounters[player.shortPos] ?? 0;
        posCounters[player.shortPos] = idx + 1;
        const coord = list[idx % list.length];
        return { x: coord.x, y: coord.y, player };
    });

    return (
        <div className="relative mx-auto mt-8 aspect-[3/4] w-full max-w-4xl overflow-hidden rounded-3xl border border-black/15 bg-blue-500 shadow-2xl sm:aspect-[10/11]">
            <svg
                viewBox="0 0 1000 1100"
                className="h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <defs>
                    <pattern
                        id="pitchStripes"
                        width="1000"
                        height="110"
                        patternUnits="userSpaceOnUse"
                    >
                        <rect x="0" y="0" width="1000" height="55" fill="#3b82f6" />
                        <rect
                            x="0"
                            y="55"
                            width="1000"
                            height="55"
                            fill="#000000"
                            fillOpacity="0.06"
                        />
                    </pattern>
                </defs>

                <rect x="0" y="0" width="1000" height="1100" fill="url(#pitchStripes)" />

                {/* Outer Touchlines & Goal Lines */}
                <rect
                    x="50"
                    y="45"
                    width="900"
                    height="1010"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />

                {/* Top & Bottom Goals */}
                <rect
                    x="435"
                    y="22"
                    width="130"
                    height="23"
                    fill="#000000"
                    fillOpacity="0.25"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                />
                <rect
                    x="435"
                    y="1055"
                    width="130"
                    height="23"
                    fill="#000000"
                    fillOpacity="0.25"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                />

                {/* Halfway Line */}
                <line
                    x1="50"
                    y1="550"
                    x2="950"
                    y2="550"
                    stroke="#ffffff"
                    strokeWidth="4"
                />

                {/* Center Circle */}
                <circle
                    cx="500"
                    cy="550"
                    r="118"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />

                {/* Top Penalty Box & 6-Yard Goal Area */}
                <rect
                    x="230"
                    y="45"
                    width="540"
                    height="175"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />
                <rect
                    x="375"
                    y="45"
                    width="250"
                    height="65"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />
                <circle cx="500" cy="158" r="5" fill="#ffffff" />
                <path
                    d="M 412 220 A 110 110 0 0 0 588 220"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />

                {/* Bottom Penalty Box & 6-Yard Goal Area */}
                <rect
                    x="230"
                    y="880"
                    width="540"
                    height="175"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />
                <rect
                    x="375"
                    y="990"
                    width="250"
                    height="65"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />
                <circle cx="500" cy="942" r="5" fill="#ffffff" />
                <path
                    d="M 412 880 A 110 110 0 0 1 588 880"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                />

                {/* Four Corner Arcs */}
                <path
                    d="M 50 67 A 22 22 0 0 0 72 45"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                />
                <path
                    d="M 928 45 A 22 22 0 0 0 950 67"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                />
                <path
                    d="M 50 1033 A 22 22 0 0 1 72 1055"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                />
                <path
                    d="M 928 1055 A 22 22 0 0 1 950 1033"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                />

                {/* Football Placed at Center Spot */}
                <g transform="translate(500, 550)">
                    <circle
                        r="22"
                        fill="#ffffff"
                        stroke="#000000"
                        strokeWidth="3.5"
                    />
                    <polygon
                        points="0,-10 9.5,-3 6,8 -6,8 -9.5,-3"
                        fill="#000000"
                    />
                    <line x1="0" y1="-10" x2="0" y2="-21" stroke="#000000" strokeWidth="2.5" />
                    <line x1="9.5" y1="-3" x2="20" y2="-6" stroke="#000000" strokeWidth="2.5" />
                    <line x1="6" y1="8" x2="13" y2="17" stroke="#000000" strokeWidth="2.5" />
                    <line x1="-6" y1="8" x2="-13" y2="17" stroke="#000000" strokeWidth="2.5" />
                    <line x1="-9.5" y1="-3" x2="-20" y2="-6" stroke="#000000" strokeWidth="2.5" />
                </g>
            </svg>

            {spots.map(({ x, y, player }) => (
                <div
                    key={player.id}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                >
                    <div className="flex w-[clamp(4.5rem,24vw,6rem)] flex-col items-center rounded-xl border border-white/35 bg-black/85 px-1.5 py-1.5 text-center shadow-lg backdrop-blur-sm transition-transform duration-200 hover:scale-105 hover:border-white sm:w-32 sm:px-3 sm:py-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 font-display text-[11px] font-bold text-white sm:h-8 sm:w-8 sm:text-sm">
              {player.number}
            </span>
                        <p className="mt-1 w-full truncate text-[9px] font-bold text-white sm:text-xs">
                            {player.name}
                        </p>
                        <span className="font-mono text-[9px] font-bold uppercase text-blue-500 sm:text-[10px]">
              {player.shortPos}
            </span>
                    </div>
                </div>
            ))}
        </div>
    );
}