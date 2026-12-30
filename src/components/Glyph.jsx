// Line icons for the feature grids, 24 x 24.
const paths = {
  map: <path d="M9 4 3.5 6.5v13L9 17l6 2.5 5.5-2.500v-13L15 6.500 9 4ZM9 4v13M15 6.500v13" />,
  pen: (
    <path d="m4 20 1-4.500L16.300 4.200a2 2 0 0 1 2.900 0l.6.600a2 2 0 0 1 0 2.900L8.500 19 4 20ZM14.300 6.200l3.500 3.500" />
  ),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14" />,
  phone: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.500" />
      <path d="M11 18h2" />
    </>
  ),
  search: (
    <>
      <circle cx="10.500" cy="10.500" r="6" />
      <path d="m15 15 5.500 5.500" />
    </>
  ),
  chart: <path d="M4 4v16h16M8.500 16v-4M13 16V8M17.500 16v-6" />,
  layout: (
    <>
      <rect x="3.500" y="4" width="17" height="16" rx="2.500" />
      <path d="M3.500 9h17M9.500 9v11" />
    </>
  ),
  blocks: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.500" />
      <rect x="13" y="4" width="7" height="7" rx="1.500" />
      <rect x="4" y="13" width="7" height="7" rx="1.500" />
      <path d="M16.500 13.500v6M13.500 16.500h6" />
    </>
  ),
  gauge: (
    <>
      <path d="M4.600 17.500a8.500 8.500 0 1 1 14.800 0M12.900 13.200l3.300-3.900" />
      <circle cx="12" cy="14.300" r="1.400" />
    </>
  ),
  shield: <path d="M12 3.500 5 6v5.500c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6l-7-2.500ZM9 12l2.200 2.200 4-4.200" />,
  cart: (
    <>
      <path d="M3 4.500h2.500l2 10.500h10l2-7.500H6.200" />
      <circle cx="9" cy="19" r="1.400" />
      <circle cx="16" cy="19" r="1.400" />
    </>
  ),
  text: <path d="M5 7V5h14v2M12 5v14M9.500 19h5" />,
  target: (
    <>
      <circle cx="12" cy="12" r="7.500" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </>
  ),
  bolt: <path d="M13 3 5.500 13.500H11L10 21l7.500-10.500H12L13 3Z" />,
  inbox: <path d="M4 13.500 6.500 5h11L20 13.500V19H4v-5.500ZM4 13.500h4.500l1.200 2.500h4.600l1.200-2.500H20" />,
  tag: (
    <>
      <path d="M4 4.500h7.500L20 13l-7 7-8.500-8.500L4 4.500Z" />
      <circle cx="8.300" cy="8.700" r="1.200" />
    </>
  ),
  split: (
    <>
      <rect x="3.500" y="5" width="7" height="14" rx="1.500" />
      <rect x="13.500" y="5" width="7" height="14" rx="1.500" />
      <path d="M5.800 9h2.400M15.800 9h2.400M15.800 12h2.400" />
    </>
  ),
  store: (
    <path d="M4 9.500 5.500 4h13L20 9.500M4 9.500a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0 2.700 2.700 0 0 0 5.300 0M5.500 13v7h13v-7M10 20v-5h4v5" />
  ),
  plug: <path d="M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 0 1-11 0V8ZM12 17v4" />,
  users: (
    <>
      <circle cx="9" cy="8.500" r="3" />
      <path d="M3.500 19c.3-3.500 2.500-5.500 5.500-5.500s5.200 2 5.500 5.500M15.500 5.800a3 3 0 0 1 0 5.500M17 13.800c2 .6 3.300 2.400 3.500 5.200" />
    </>
  ),
  tree: (
    <>
      <rect x="9" y="3.500" width="6" height="4.500" rx="1" />
      <rect x="3" y="16" width="6" height="4.500" rx="1" />
      <rect x="15" y="16" width="6" height="4.500" rx="1" />
      <path d="M12 8v4M6 16v-4h12v4" />
    </>
  ),
  wire: (
    <>
      <rect x="3.500" y="4" width="17" height="16" rx="2" strokeDasharray="3 2.600" />
      <path d="M7 9h10M7 13h6" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4.500" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16.500V20" />
    </>
  ),
  play: (
    <>
      <rect x="3.500" y="5" width="17" height="14" rx="3" />
      <path d="m10.500 9 4.500 3-4.500 3V9Z" />
    </>
  ),
  layers: <path d="m12 3.500 8.500 4.500-8.500 4.500L3.500 8 12 3.500ZM4 12l8 4.300 8-4.300M4 16l8 4.300 8-4.300" />,
  grid: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.500" />
      <circle cx="12" cy="12" r="3.500" />
      <path d="M16.500 7.500h.01" />
    </>
  ),
  megaphone: (
    <path d="M4 10v4l11 4.500v-13L4 10ZM15 9.500c2 0 3.500 1 3.500 2.500S17 14.500 15 14.500M7 15.300V19h3v-2.500" />
  ),
  print: (
    <path d="M7 8V3.500h10V8M7 17H4.500V9.500A1.500 1.500 0 0 1 6 8h12a1.500 1.500 0 0 1 1.500 1.500V17H17M7 14h10v6.500H7z" />
  ),
  deck: (
    <>
      <rect x="3.500" y="4" width="17" height="11.500" rx="1.500" />
      <path d="M12 15.500V20M8.500 20h7M8 11.500l2.500-3 2.500 2 3-3.500" />
    </>
  ),
  box: <path d="m12 3.500 8 4.200v8.600l-8 4.200-8-4.200V7.700l8-4.200ZM4.200 7.800 12 12l7.800-4.200M12 12v8.300" />,
  template: (
    <>
      <rect x="3.500" y="3.500" width="11" height="11" rx="2" />
      <path d="M9 20.500h9.500a2 2 0 0 0 2-2V9M7 7.500h4M7 10.500h3" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="m15.500 8.500-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  mark: (
    <>
      <circle cx="10.500" cy="14" r="6" />
      <path d="M12.500 3.500a8.500 8.500 0 0 1 8 7.500M12.500 6.500" />
    </>
  ),
  palette: (
    <path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.500-2-.7-1.400.2-2.700 1.800-2.700H18a2.500 2.500 0 0 0 2.500-2.500c0-5.400-3.800-9.800-8.500-9.800ZM8 10h.01M12 7.500h.01M16 10h.01M7.500 14h.01" />
  ),
  voice: <path d="M4 5h16v11H10l-4.500 4v-4H4V5ZM8 9h8M8 12h5" />,
  book: (
    <path d="M4 5.500c2.500-1 5.500-1 8 .8 2.500-1.800 5.500-1.800 8-.8v13c-2.500-1-5.500-1-8 .8-2.500-1.800-5.500-1.800-8-.8v-13ZM12 6.300v13" />
  ),
  audit: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 2.800h6v2.800H9zM8.500 11l1.500 1.500 2.500-3M8.500 16.500h7M14.500 11h1.500" />
    </>
  ),
  page: <path d="M6 3.500h9l4 4v13H6v-17ZM15 3.500v4h4M9 12h7M9 15.500h5" />,
  key: (
    <>
      <circle cx="8" cy="15.500" r="4" />
      <path d="m11 12.500 8.500-8.500M16 7.500l2.500 2.500M13.500 10l2 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c-4.500-5-7-8-7-11.300a7 7 0 0 1 14 0C19 13 16.500 16 12 21Z" />
      <circle cx="12" cy="9.800" r="2.500" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.500" y="5" width="17" height="15.500" rx="2.500" />
      <path d="M3.500 10h17M8 3v4M16 3v4M8 14h2M14 14h2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M12 7v5l3.500 2" />
    </>
  ),
  report: <path d="M6 3.500h9l4 4v13H6v-17ZM15 3.500v4h4M9.500 17v-3M12.500 17v-5.500M15.500 17v-2" />,
  coin: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <path d="M9 8h6M9 11h6M9.500 8c4.500 0 4.500 5.500 0 5.500L14 17" />
    </>
  ),
  image: (
    <>
      <rect x="3.500" y="4.500" width="17" height="15" rx="2.500" />
      <circle cx="9" cy="10" r="1.600" />
      <path d="m4 17 5-4 3.500 2.500L16 12l4.500 4" />
    </>
  ),
};

export default function Glyph({ name, size = 28 }) {
  return (
    <svg
      className="glyph"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
