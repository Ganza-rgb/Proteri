import { Petals } from "@/components/ui";

export type UnitFx = { sound?: boolean; light?: boolean; motion?: boolean };

/**
 * Product render of the Proteri field unit.
 * `id` keeps gradient ids unique when the unit appears more than once.
 * Effects are driven by data attributes and styled in styles/sections.css.
 */
export function Unit({ id, fx = {}, viewBox = "-260 -280 520 820", className = "" }: { id: string; fx?: UnitFx; viewBox?: string; className?: string }) {
  const u = (n: string) => `${id}-${n}`;
  const url = (n: string) => `url(#${u(n)})`;

  return (
    <svg
      className={`unit ${className}`}
      viewBox={viewBox}
      data-sound={fx.sound || undefined}
      data-light={fx.light || undefined}
      data-motion={fx.motion || undefined}
      role="img"
      aria-label="Proteri unit: a white sensor head with an orange light band, speaker and solar panel on a slim pole"
    >
      <defs>
        <linearGradient id={u("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a3140" />
          <stop offset=".55" stopColor="#11151c" />
          <stop offset="1" stopColor="#07090c" />
        </linearGradient>
        <linearGradient id={u("metal")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9a9aa0" />
          <stop offset=".35" stopColor="#f4f4f6" />
          <stop offset=".7" stopColor="#c7c7cc" />
          <stop offset="1" stopColor="#8e8e93" />
        </linearGradient>
        <linearGradient id={u("body")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9e9ee" />
          <stop offset=".3" stopColor="#ffffff" />
          <stop offset=".75" stopColor="#f3f3f6" />
          <stop offset="1" stopColor="#d6d6dc" />
        </linearGradient>
        <radialGradient id={u("sheen")} cx=".3" cy=".18" r=".7">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u("band")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff5a00" />
          <stop offset=".5" stopColor="#ff9a1a" />
          <stop offset="1" stopColor="#ff5a00" />
        </linearGradient>
        <radialGradient id={u("glow")}>
          <stop offset="0" stopColor="#ff8a00" stopOpacity=".75" />
          <stop offset=".45" stopColor="#ffb800" stopOpacity=".25" />
          <stop offset="1" stopColor="#ffb800" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u("dark")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2c30" />
          <stop offset="1" stopColor="#0b0b0d" />
        </linearGradient>
        <linearGradient id={u("ribbonA")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff6b00" />
          <stop offset="1" stopColor="#ffb800" />
        </linearGradient>
        <linearGradient id={u("ribbonB")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb800" />
          <stop offset="1" stopColor="#ff6b00" />
        </linearGradient>
        <linearGradient id={u("fadeG")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".55" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={u("fade")} maskUnits="userSpaceOnUse" x="-40" y="120" width="80" height="440">
          <rect x="-40" y="120" width="80" height="440" fill={url("fadeG")} />
        </mask>
        <pattern id={u("dots")} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.9" fill="#b9b9c0" />
        </pattern>
        <clipPath id={u("clip")}>
          <rect x="-84" y="-150" width="168" height="270" rx="78" />
        </clipPath>
      </defs>

      {/* glow behind the head */}
      <ellipse className="u-glow" cx="0" cy="-100" rx="230" ry="170" fill={url("glow")} />

      {/* sound rings */}
      <g className="u-rings" fill="none" stroke="#ff7a00" strokeWidth="2">
        <circle className="u-ring" cx="0" cy="22" r="90" />
        <circle className="u-ring" cx="0" cy="22" r="90" />
        <circle className="u-ring" cx="0" cy="22" r="90" />
      </g>

      {/* pole, fading out */}
      <g mask={url("fade")}>
        <rect x="-9" y="130" width="18" height="430" fill={url("metal")} />
      </g>

      {/* ribbons */}
      <path className="u-str u-str-l" d="M-14 128 C-38 186 -14 246 -52 318 L-40 322 C-4 250 -26 188 -4 132Z" fill={url("ribbonA")} />
      <path className="u-str u-str-r" d="M14 128 C38 186 14 246 52 318 L40 322 C4 250 26 188 4 132Z" fill={url("ribbonB")} />

      {/* collar */}
      <rect x="-17" y="114" width="34" height="24" rx="5" fill={url("metal")} />

      {/* solar panel */}
      <rect x="-12" y="-188" width="24" height="44" fill={url("metal")} />
      <polygon points="-170,-252 170,-252 198,-198 -198,-198" fill={url("glass")} />
      <g stroke="#3b4456" strokeWidth="1.2">
        <path d="M-85 -252 L-99 -198 M0 -252 L0 -198 M85 -252 L99 -198 M-184 -225 L184 -225" />
      </g>
      <polygon points="-126,-252 -66,-252 -128,-198 -196,-198" fill="#fff" opacity=".07" />
      <polygon points="-198,-198 198,-198 198,-188 -198,-188" fill="#1c1c1f" />

      {/* head */}
      <rect x="-84" y="-150" width="168" height="270" rx="78" fill={url("body")} stroke="#d4d4da" />
      <rect x="-84" y="-150" width="168" height="270" rx="78" fill={url("sheen")} />
      <g clipPath={url("clip")}>
        <rect x="-90" y="-112" width="180" height="12" fill={url("band")} />
        <rect className="u-flash" x="-90" y="-114" width="180" height="16" fill="#fff6d6" />
      </g>

      {/* sensor */}
      <rect x="-46" y="-80" width="92" height="34" rx="17" fill={url("dark")} />
      <circle cx="0" cy="-63" r="8.5" fill="#000" stroke="#3a3a3f" strokeWidth="2" />
      <circle cx="-2.5" cy="-65.5" r="2.4" fill="#fff" opacity=".85" />
      <circle className="u-led" cx="30" cy="-63" r="2.6" fill="#ff7a00" />

      {/* speaker */}
      <circle cx="0" cy="22" r="56" fill="#ececf0" />
      <circle cx="0" cy="22" r="52" fill={url("dots")} />
      <circle cx="0" cy="22" r="56" fill="none" stroke="#d9d9df" strokeWidth="1.5" />

      {/* badge */}
      <g transform="translate(0 94) scale(.085)">
        <Petals />
      </g>
    </svg>
  );
}
