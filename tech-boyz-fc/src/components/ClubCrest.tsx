interface ClubCrestProps {
    className?: string;
}

export function ClubCrest({ className = "h-10 w-10" }: ClubCrestProps) {
    return (
        <svg
            viewBox="0 0 220 260"
            className={className}
            role="img"
            aria-label="Tech Boyz FC Official Crest"
        >
            {/* Outer Chamfered Shield */}
            <path
                d="M 110 6 L 204 32 L 198 138 C 193 194 159 232 110 254 C 61 232 27 194 22 138 L 16 32 Z"
                fill="#080808"
                stroke="#3B82F6"
                strokeWidth="7"
                strokeLinejoin="round"
            />

            {/* Inner Crisp White Trim */}
            <path
                d="M 110 16 L 193 39 L 188 137 C 183 187 153 222 110 242 C 67 222 37 187 32 137 L 27 39 Z"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
            />

            {/* Top Royal Blue Crown Header */}
            <path
                d="M 28 40 L 110 18 L 192 40 L 190 78 L 30 78 Z"
                fill="#3B82F6"
            />
            <line
                x1="30"
                y1="78"
                x2="190"
                y2="78"
                stroke="#FFFFFF"
                strokeWidth="2.5"
            />

            {/* Club Name Centered Cleanly in Crown */}
            <text
                x="110"
                y="55"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="20.5"
                fontWeight="900"
                fontFamily="system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
                letterSpacing="1.8"
            >
                TECH BOYZ
            </text>

            {/* FC Sub-badge Pill */}
            <rect
                x="85"
                y="67"
                width="50"
                height="19"
                rx="9.5"
                fill="#080808"
                stroke="#FFFFFF"
                strokeWidth="2"
            />
            <text
                x="110"
                y="80"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="900"
                fontFamily="system-ui, -apple-system, sans-serif"
                letterSpacing="2"
            >
                FC
            </text>

            {/* Central Large Football Housing Laptop + </> + EST. 2026 */}
            <g transform="translate(110, 154)">
                {/* Outer Football Sphere */}
                <circle
                    r="60"
                    fill="#FFFFFF"
                    stroke="#3B82F6"
                    strokeWidth="4"
                />

                {/* Classic Football Pentagon Edge Panels */}
                <polygon points="-13,-58 13,-58 0,-44" fill="#080808" />
                <polygon points="49,-33 58,-11 40,-17" fill="#080808" />
                <polygon points="-49,-33 -58,-11 -40,-17" fill="#080808" />
                <polygon points="43,39 24,54 26,37" fill="#080808" />
                <polygon points="-43,39 -24,54 -26,37" fill="#080808" />

                {/* Football Panel Seam Lines */}
                <line x1="0" y1="-44" x2="0" y2="-33" stroke="#080808" strokeWidth="2.8" />
                <line x1="40" y1="-17" x2="31" y2="-13" stroke="#080808" strokeWidth="2.8" />
                <line x1="-40" y1="-17" x2="-31" y2="-13" stroke="#080808" strokeWidth="2.8" />
                <line x1="26" y1="37" x2="21" y2="26" stroke="#080808" strokeWidth="2.8" />
                <line x1="-26" y1="37" x2="-21" y2="26" stroke="#080808" strokeWidth="2.8" />

                {/* Inner Dark Core Circle Inside the Football */}
                <circle
                    r="37"
                    fill="#080808"
                    stroke="#3B82F6"
                    strokeWidth="2.8"
                />

                {/* Laptop + </> Inside the Football Core */}
                <g transform="translate(0, -6)">
                    <rect
                        x="-22"
                        y="-14"
                        width="44"
                        height="25"
                        rx="3.5"
                        fill="#3B82F6"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                    />
                    <polyline
                        points="-6.5,-4.5 -14,-1.5 -6.5,1.5"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <line
                        x1="2"
                        y1="-6.5"
                        x2="-2"
                        y2="3.5"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />
                    <polyline
                        points="6.5,-4.5 14,-1.5 6.5,1.5"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M -27 12 L 27 12 L 23.5 16 L -23.5 16 Z"
                        fill="#FFFFFF"
                    />
                </g>

                {/* EST. 2026 Inside the Lower Core of the Football */}
                <text
                    x="0"
                    y="23"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="900"
                    fontFamily="monospace"
                    letterSpacing="1.3"
                >
                    EST. 2026
                </text>
            </g>
        </svg>
    );
}