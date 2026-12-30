import { LETTERS, ARCS, LOGO_BOX, O, STROKE } from '../lib/logoPaths';

// The wordmark. Letters use currentColor so it works on light and dark backgrounds.
export default function Logo({ className = '', title = 'BrandPixo' }) {
  return (
    <svg
      className={`logo ${className}`}
      viewBox={`${LOGO_BOX.x} ${LOGO_BOX.y} ${LOGO_BOX.w} ${LOGO_BOX.h}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      role="img"
      aria-label={title}
    >
      <g className="logo-letters">
        {LETTERS.map(({ id, s, f }) => (
          <g key={id}>
            {s && <path d={s} />}
            {f && <path d={f} fill="currentColor" stroke="none" />}
          </g>
        ))}
      </g>
      <circle className="logo-o" cx={O.x} cy={O.y} r={O.r} />
      <g className="logo-arcs" strokeLinecap="round">
        {ARCS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

// The "o" with its two arcs, used as the small brand mark across the site.
export function Mark({ className = '' }) {
  return (
    <svg
      className={`mark ${className}`}
      viewBox="1625 700 291 370"
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE + 5}
      aria-hidden="true"
      focusable="false"
    >
      <circle className="mark-o" cx={O.x} cy={O.y} r={O.r} />
      <g className="mark-arcs" strokeLinecap="round">
        {ARCS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
