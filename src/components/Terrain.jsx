import React from 'react';

// Each successive ridge hides the lines behind it, like a relief drawing.
const ridges = [
    [209,203,194,161,165,122,135,117,91,108,105,127,111,160,153,192,201],
    [228,218,171,163,143,166,165,181,157,158,130,84,99,136,162,197,219],
    [239,228,210,181,203,189,162,150,172,196,182,172,149,153,189,222,231],
    [244,242,234,216,214,210,204,206,197,203,201,179,176,211,224,238,245],
    [248,251,260,264,271,280,284,287,292,290,286,280,271,265,262,250,249]
];

function trace(points, next, t) {
    const y = points.map((v, i) => +(v * (1 - t) + next[i] * t).toFixed(2));
    const step = 34;
    return y.slice(1).reduce((path, value, i) => {
        const x = i * step + 8;
        const a = y[i] + (value - (y[i - 1] ?? y[i])) / 6;
        const b = value - ((y[i + 2] ?? value) - y[i]) / 6;
        return path + `C${x + 12} ${a.toFixed(1)} ${x + 22} ${b.toFixed(1)} ${x + step} ${value}`;
    }, 'M8 ' + y[0]);
}

const layers = ridges.slice(1).map((next, i) =>
    Array.from({ length: 16 }, (_, j) => trace(ridges[i], next, j / 16))
);

// A repeatable star field keeps the sky still when the navigation changes.
function starPaths() {
    let seed = 71;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const paths = ['', '', '', ''];
    for (let n = 0; n < 1200; n++) {
        const x = random() * 660 - 50;
        const y = n < 740 ? random() * 256 - 52
            : 174 - .4 * x + (random() + random() + random() - 1.5) * 62;
        const size = Math.floor(random() ** 3 * 4);
        paths[size] += `M${x.toFixed(1)} ${y.toFixed(1)}h.01`;
    }
    return paths;
}

const stars = starPaths();

function NightSky() {
    return (
        <g>
            <defs>
                <radialGradient id="sky-glow">
                    <stop stopColor="#304a7b" stopOpacity=".95"/>
                    <stop offset="1" stopColor="#304a7b" stopOpacity="0"/>
                </radialGradient>
                <radialGradient id="starlight">
                    <stop stopColor="#fff4ce" stopOpacity=".28"/>
                    <stop offset="1" stopColor="#aabafa" stopOpacity="0"/>
                </radialGradient>
                <linearGradient id="alpine" gradientUnits="userSpaceOnUse" x2="0" y1="82" y2="295">
                    <stop stopColor="#f5dfb0"/>
                    <stop offset=".4" stopColor="#94daca"/>
                    <stop offset="1" stopColor="#72a1c9"/>
                </linearGradient>
            </defs>
            <ellipse cx="286" cy="132" rx="330" ry="198" fill="url(#sky-glow)"/>
            {stars.map((d,i) => <path key={i} d={d} stroke={i===3 ? '#ffe4af' : '#deefff'}
                strokeLinecap="round" strokeWidth={.7 + .34*i} opacity={.48 + i*.16}/>)}
            <path d="M311 49L350 19 389 30 433 4 455 36 497 54" fill="none" stroke="#d5ecff" strokeWidth=".7" opacity=".4"/>
            {[[311,49],[350,19],[389,30],[433,4],[455,36],[497,54],[94,75],[250,21],[60,164],[283,69],[522,120]].map(([x,y],i) => (
                <g key={x} transform={`translate(${x} ${y})`} className={i%2 ? 'spark' : 'spark alternate'}>
                    <circle r="10" fill="url(#starlight)"/>
                    <path d="M0-6 Q.5-.6 5 0 Q.5.6 0 6 Q-.5.6-5 0 Q-.5-.6 0-6" fill="#fff3cd"/>
                </g>
            ))}
        </g>
    );
}

export default function Terrain({ night }) {
    return (
        <svg className="terrain" viewBox="0 0 560 320" aria-hidden="true">
            <defs>
                <pattern id="grid" width="15" height="15" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r=".85" fill="currentColor" opacity=".36"/>
                </pattern>
                <linearGradient id="haze">
                    <stop stopColor="white" stopOpacity="0"/>
                    <stop offset=".12" stopColor="white"/>
                    <stop offset=".88" stopColor="white"/>
                    <stop offset="1" stopColor="white" stopOpacity="0"/>
                </linearGradient>
                <mask id="hills" maskUnits="userSpaceOnUse" x="0" y="-74" width="560" height="395">
                    <rect y="-74" width="560" height="395" fill="url(#haze)"/>
                </mask>
            </defs>
            <g mask="url(#hills)">
                {night ? <NightSky /> : <>
                    <rect x="10" y="25" width="540" height="252" fill="url(#grid)"/>
                    <circle cx="219" cy="99" r="53" fill="#E5B84B"/>
                </>}
                {layers.map((lines, i) => (
                    <g key={i} stroke={night ? 'url(#alpine)' : 'currentColor'} strokeWidth="1.1" fill="none">
                        <path d={lines[0] + 'V310H8Z'} fill="var(--background)" stroke="none"/>
                        {lines.map((line, j) => <path key={j} d={line} opacity={.5 + i * .14}/>)}
                    </g>
                ))}
            </g>
            {!night && (
                <>
                    <g stroke="currentColor" strokeWidth="1" fill="none">
                        <path d="M83 91h12m-6-6v12M481 75h12m-6-6v12M48 276h12m-6-6v12M459 292h12m-6-6v12"/>
                        <path d="M144 143V67M382 84V25M280 197v105" strokeDasharray="3 5"/>
                    </g>
                    {[[144,143],[382,84],[280,197]].map(([x,y]) =>
                        <circle key={x} cx={x} cy={y} r="5" fill="#bd5126" stroke="var(--background)" strokeWidth="2"/>
                    )}
                </>
            )}
        </svg>
    );
}
