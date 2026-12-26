const art = {
  home: "home-ambient",
  work: "projects-ambient",
  about: "about-ambient",
  experience: "experience",
  contact: "contact",
};
// Separate stone, cyan illumination and cool shadows before mapping them
// to a daylight palette. Keep the brightest mineral faces silver.
function DaylightPalette() {
  return (
    <svg className="palette" focusable="false">
      <defs>
        <filter
          id="daylight-stone"
          colorInterpolationFilters="sRGB"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <feColorMatrix
            values="
             1  0  0 0 0
            -1  1  0 0 0
             0 -1  1 0 0
             0  0  0 1 0"
          />
          <feComponentTransfer>
            <feFuncR
              type="table"
              tableValues="0 .08 .18 .29 .37 .4 .38 .32 .25 .19 .13"
            />
            <feFuncG
              type="table"
              tableValues="0 .14 .29 .47 .64 .77 .87 .93 .97 .99 1"
            />
            <feFuncB type="linear" slope="1.3" />
          </feComponentTransfer>
          <feColorMatrix
            values="
            -1   -1.08 -.42 0 .985
            -.93  -.5  -.32 0 .997
            -.88  -.48 -.15 0 1
             0     0    0   1 0"
          />
        </filter>
      </defs>
    </svg>
  );
}

export default function Environment({ page }) {
  const file = "/art/" + art[page];
  return (
    <div className="environment" aria-hidden="true">
      <DaylightPalette />
      <div className={page === "home" ? "chamber" : "backdrop"}>
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet={`/art/mobile/${page === "work" ? "projects" : page}.webp`}
          />
          <img src={file + ".webp"} alt="" fetchPriority="high" />
        </picture>
        {page === "home" && (
          <>
            {/* ViewBox matches the portrait file, including the tilted satellite tracks. */}
            <svg className="portrait-orbit" viewBox="0 0 941 1672" fill="none">
              <ellipse cx="470" cy="1087" rx="224" ry="222" />
              <ellipse
                cx="470"
                cy="1087"
                rx="322"
                ry="86"
                transform="rotate(-16 470 1087)"
              />
              <ellipse
                cx="470"
                cy="1087"
                rx="293"
                ry="139"
                transform="rotate(23 470 1087)"
              />
              {[
                [160, 1176],
                [779, 998],
                [470, 865],
                [694, 1087],
                [246, 1087],
              ].map(([cx, cy], i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={cy}
                  r="4"
                  style={{ animationDelay: -i * 0.6 + "s" }}
                />
              ))}
            </svg>
            <svg className="desktop-orbit" viewBox="0 0 1672 941" fill="none">
              <ellipse
                cx="1290"
                cy="324"
                rx="248"
                ry="242"
                transform="rotate(-16 1290 324)"
              />
              <path d="M1081 339L1126 319L1178 316L1245 273L1316 299L1377 333L1462 280L1494 268M1178 316L1179 240L1227 155L1338 186L1377 333L1230 425L1187 505" />
              {[
                [1126, 319],
                [1178, 316],
                [1245, 273],
                [1377, 333],
                [1227, 155],
                [1338, 186],
                [1295, 119],
              ].map(([x, y], i) => (
                <circle
                  key={x}
                  cx={x}
                  cy={y}
                  r="4"
                  style={{ animationDelay: -i * 0.7 + "s" }}
                />
              ))}
            </svg>
          </>
        )}
      </div>
    </div>
  );
}
