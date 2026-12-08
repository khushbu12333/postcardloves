export default function SceneArt({ kind = "sunset" }) {
  switch (kind) {
    case "mountain":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Alpine peaks">
          <defs>
            <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6fb0e6" />
              <stop offset="1" stopColor="#e4f3ff" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#mt-sky)" />
          <circle cx="320" cy="70" r="26" fill="#fff6d6" />
          <polygon points="0,230 90,110 170,220 230,140 330,240 400,180 400,300 0,300" fill="#6d7f99" />
          <polygon points="90,110 112,146 98,140 84,152 74,138" fill="#ffffff" />
          <polygon points="230,140 250,170 238,164 226,176 218,160" fill="#ffffff" />
          <polygon points="0,265 120,195 220,270 320,205 400,262 400,300 0,300" fill="#3f6b56" />
        </svg>
      );
    case "forest":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Forest lake">
          <defs>
            <linearGradient id="fo-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9fd6d0" />
              <stop offset="1" stopColor="#f1f7e6" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#fo-sky)" />
          <polygon points="20,190 50,60 80,190" fill="#2d6a4f" />
          <polygon points="60,200 100,50 140,200" fill="#255a43" />
          <polygon points="300,190 340,70 380,190" fill="#2d6a4f" />
          <polygon points="250,200 290,60 330,200" fill="#255a43" />
          <rect y="190" width="400" height="110" fill="#8fbf9f" />
          <ellipse cx="200" cy="245" rx="150" ry="28" fill="#457b9d" />
          <ellipse cx="200" cy="245" rx="60" ry="5" fill="#a8dadc" opacity=".7" />
        </svg>
      );
    case "desert":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Desert night">
          <defs>
            <linearGradient id="de-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2b2d42" />
              <stop offset=".7" stopColor="#8d5a7a" />
              <stop offset="1" stopColor="#f4a261" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#de-sky)" />
          {[[40, 40], [110, 70], [190, 30], [260, 60], [340, 40], [370, 95], [150, 110]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" />
          ))}
          <circle cx="330" cy="120" r="22" fill="#fff3d1" />
          <path d="M0 200 Q 120 160 230 200 T 400 190 V300 H0Z" fill="#d08c60" />
          <path d="M0 240 Q 140 210 260 245 T 400 235 V300 H0Z" fill="#b5703f" />
        </svg>
      );
    case "city":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="City lights">
          <defs>
            <linearGradient id="ci-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b1f3b" />
              <stop offset="1" stopColor="#3d2f5c" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#ci-sky)" />
          {[
            [10, 120, 50], [65, 90, 60], [130, 140, 45], [180, 70, 70], [255, 110, 55], [315, 85, 60], [370, 130, 40],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={300 - y} fill="#0f1126" />
              {Array.from({ length: 6 }).map((_, j) => (
                <rect
                  key={j}
                  x={x + 6 + (j % 3) * (w / 3.4)}
                  y={y + 10 + Math.floor(j / 3) * 18}
                  width="5"
                  height="7"
                  fill={(i + j) % 3 === 0 ? "#f9d56e" : "#2d3360"}
                />
              ))}
            </g>
          ))}
        </svg>
      );
    case "snow":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Snow village">
          <defs>
            <linearGradient id="sn-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bcd7e6" />
              <stop offset="1" stopColor="#eef6fa" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sn-sky)" />
          <ellipse cx="90" cy="240" rx="180" ry="60" fill="#ffffff" />
          <ellipse cx="320" cy="250" rx="200" ry="70" fill="#f4fbff" />
          {[[110, 170, 50], [180, 150, 58], [260, 175, 46]].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height="48" fill="#8a5a44" />
              <polygon
                points={`${x - 6},${y} ${x + w / 2},${y - 34} ${x + w + 6},${y}`}
                fill="#ffffff"
                stroke="#9db6c6"
                strokeWidth="2"
              />
              <rect x={x + w / 2 - 5} y={y + 16} width="10" height="12" fill="#ffd166" />
            </g>
          ))}
          {[[40, 40], [90, 80], [150, 30], [230, 60], [300, 25], [360, 80], [60, 130], [340, 150]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#ffffff" />
          ))}
        </svg>
      );
    case "sunset":
    default:
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sunset over the sea">
          <defs>
            <linearGradient id="su-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffb88c" />
              <stop offset=".55" stopColor="#ff7a8a" />
              <stop offset="1" stopColor="#ffd6a5" />
            </linearGradient>
            <linearGradient id="su-sea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a7ca5" />
              <stop offset="1" stopColor="#1d3d63" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#su-sky)" />
          <circle cx="200" cy="165" r="46" fill="#fff3c4" />
          <rect y="180" width="400" height="120" fill="url(#su-sea)" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={150 - i * 18}
              y={192 + i * 14}
              width={100 + i * 36}
              height="3"
              rx="1.5"
              fill="#fff3c4"
              opacity={0.6 - i * 0.12}
            />
          ))}
          <polygon points="0,180 60,150 120,180" fill="#c2562f" opacity=".5" />
          <polygon points="330,180 380,140 400,180" fill="#c2562f" opacity=".5" />
        </svg>
      );
  }
}
