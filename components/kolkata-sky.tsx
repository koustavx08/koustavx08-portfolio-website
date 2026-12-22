/** Catenary, bridge and rooftops share a horizon at y=160. The narrow crop
 * follows the bridge, keeping the spark and truss in frame on phones. */
const drops = Array.from({ length: 80 }, (_, i) => {
  const x = (i * 137) % 1440
  const y = (i * 53) % 212
  return `M${x} ${y}l-3 16`
}).join(" ")

// Two irregular rows of parapets, lift rooms and water tanks.
function roofline(offset: number) {
  let path = "M-20 212"
  for (let x = -20, i = offset; x < 1440; i++) {
    const width = 18 + ((i * 47) % 51)
    const top = 164 - ((i * i * 17) % 29)
    path += `V${top}h5`
    if (i % 4 === 1) path += "v-7h10v7"
    else if (i % 3 === 0) path += "v-9l2-2h5l2 2v9"
    x += width
    path += `H${x}`
  }
  return path + "V212Z"
}

const distant = roofline(4)
const near = roofline(11)

export function KolkataSky({ rain, cloud }: { rain: boolean; cloud: boolean }) {
  return (
    <div className="kolkata-sky pointer-events-none absolute inset-x-0 top-0 h-[190px] overflow-hidden" aria-hidden>
      <svg viewBox="0 0 1440 212" preserveAspectRatio="none" className="absolute h-full w-full min-w-[1440px]">
        <defs>
          <g id="aerial" stroke="currentColor" fill="none">
            <path d="M0 0v-28m-8 4h18m-16 4H8m-12 4h9" />
          </g>
          <path id="tank" d="M0 0v-13l3-3h3v-2h5v2h3l3 3V0Z" />
          <path id="pigeon" d="M-7 2l4-6q1-3 4-3q1-6 5-3l2 1-2 .5Q6-2 2-1v2H1V0h-2v1h-1v-2Z" />
          <path id="gull" d="M0 0q5-1 8 2q2-4 8-5q-6 3-8 7Q5 1 0 0" />

          {/* Half of the Howrah Bridge, mirrored about the centre of the span. */}
          <g id="cantilever" fill="none" stroke="currentColor" strokeLinejoin="round">
            <path strokeWidth="2" d="M0 155h171M0 151l26-13 46-35 54 29 45 4M26 138l46-16 54 22h45" />
            <path strokeWidth="3" d="M67 174l4-71h3l4 71" />
            <path d="M26 138l11-8v4l12-13v9l12-19v14l10-22 13 24v-18l14 24v-16l14 22v-15l14 20v-12l11 12 11-10 11 10 12-8M13 145v10m13-17v17m11-21v21m12-25v25m12-30v30m23-28v28m14-22v22m14-16v16m14-11v11m11-11v11m11-11v11m11-11v11m12-11v11" />
          </g>
          <g id="pole" fill="currentColor">
            <path d="M-5 190L-2 0h4l4 190ZM-35 9h75v3h-75ZM-22 24h48v2h-48Z" />
            <path fill="none" stroke="currentColor" strokeWidth="2" d="M-30 3v7m13-7v7m36-7v7m13-7v7M-31 11L0 37l32-26M16 25L0 50" />
          </g>
        </defs>

        <g fill="currentColor" className="text-[#fff0d7] dark:text-[#ffc7ae]" opacity={cloud ? 0.36 : 0.2}>
          <path d="M-10 88l125 2 57 4 104 4-38 2 92 6-340-5ZM190 112l204 5 22 3 141 4-72 2-186-8Z" />
          <path d="M740 114l103-6 73-1 19-2 89-2-153 9ZM1020 97l132-9 15-3 176-7-63 6 176-5v6l-310 10Z" />
          <path d="M624 132l214-9-8 3 123-2-253 10ZM1240 114l180-13 39 13Z" />
        </g>
        {cloud && <rect width="1440" height="212" fill="#545369" opacity=".09" />}

        <g className="text-[#756878] dark:text-[#413551]" fill="currentColor">
          <path d={distant} transform="translate(0 -7)" opacity=".42" />
          <path d="M312 160v-43h5v-5h9v5h3v43m23 0v-33h17v33m443 0v-50h4v-3h6v3h6v50m13 0v-35h14v35m401 0v-40h15v40" opacity=".5" />
          <path d={near} opacity=".68" />
        </g>
        <g className="text-[#504654] dark:text-[#272137]" fill="currentColor">
          <use href="#cantilever" x="938" />
          <use href="#cantilever" transform="translate(1280 0) scale(-1 1)" />
          <path d="M0 188v-56h40v-8h10v8h19v22h56v-11h33v16h69v-18h36v29h100v-17h90v14h102v-17h41v14h45v-6h72v17h177v-27h42v12h77v6h178v-8h93v-17h40v9h102v-15h48v60Z" />
          <use href="#aerial" x="34" y="133" />
          <use href="#tank" x="233" y="141" />
          <use href="#aerial" x="244" y="141" />
          <use href="#tank" x="554" y="150" />
          <use href="#aerial" x="910" y="148" />
          <use href="#tank" x="1348" y="150" />
          <use href="#gull" x="335" y="95" />
          <use href="#gull" transform="translate(358 88) scale(.7)" />
          <use href="#gull" transform="translate(954 107) scale(.85)" />
          <use href="#gull" transform="translate(970 111) scale(.6)" />
          <use href="#gull" transform="translate(987 105) scale(.5)" />
        </g>

        <g className="text-[#302b37] dark:text-[#161421]" fill="currentColor">
          <use href="#pole" x="147" y="20" />
          <use href="#pole" x="1300" y="34" />
          <g className="wire-sway">
            <g fill="none" stroke="currentColor">
              <path d="M-20 1Q70 34 117 24Q669 101 1283 38Q1360 40 1460 27M-20 19Q70 40 130 24Q568 131 1319 38L1460 15" />
              <path d="M-20 63L147 42Q724 133 1300 57L1460 70" strokeWidth="2" />
              <path d="M-20 72L147 54Q724 145 1300 69L1460 82" strokeWidth="1.4" />
              <path d="M63 153L147 42l94 60M1222 110l78-53 92 104M147 60L-20 109M1300 71l160 45" />
              {Array.from({ length: 10 }, (_, i) => {
                const t = (i + 0.5) / 10
                const y = 42 + 182 * t - 167 * t * t
                return <path key={i} d={`M${147 + 1153 * t} ${y}v12`} />
              })}
            </g>
            <use href="#pigeon" x="274" y="60" />
            <use href="#pigeon" transform="translate(294 62) scale(-.9 .9)" />
            <use href="#pigeon" x="925" y="89" />
            <use href="#pigeon" transform="translate(942 88) scale(-.85 .85)" />
            <g className="live-dot" transform="translate(1055 82)">
              <circle r="3" fill="var(--primary)" />
              <path stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round" d="M0-7v-5M-6-5l-3-3M6-5l3-3M-7 1l-4 1M7 1l4 1" />
            </g>
          </g>

          <path fill="var(--background)" d="M0 212v-57h78v-18h34v11h54v12h36v-7h17v11h70v-6h25v12h94v-9h36v6h75v-9h19v10h141v-18h31v12h48v9h84v-9h35v-7h25v13h52v-6h28v8h89v-9h34v9h77v-3h51v-11h42v-14h66v18h42v-27h57v79Z" />
          <use href="#aerial" x="102" y="137" />
          <use href="#tank" x="24" y="155" />
          <use href="#tank" x="296" y="158" />
          <use href="#aerial" x="689" y="150" />
          <use href="#tank" x="854" y="162" />
          <use href="#tank" x="1280" y="142" />
          <use href="#aerial" x="1317" y="142" />
          <path className="hidden dark:block" stroke="#ffca96" opacity=".76" strokeWidth="3" strokeDasharray="4 3 4 14 3 6" d="M6 163h58m21-15h18m12 8h30m77 15h31m40-6h18m100 3h25m250-9h21m144 11h25m7-8h12m182 6h20m151-6h26m19-11h41m-38 9h44m64-19h38" />
        </g>
        {rain && (
          <g className="rain" stroke="#e8ebfa" strokeOpacity=".35">
            <path d={drops} />
            <path d={drops} transform="translate(0 -212)" />
          </g>
        )}
      </svg>
    </div>
  )
}
