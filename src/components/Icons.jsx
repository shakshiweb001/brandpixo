const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export const Arrow = ({ size = 18 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
export const ArrowUpRight = ({ size = 15 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowDown = ({ size = 18 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 4v15M6 13l6 6 6-6" />
  </svg>
);
export const Skip = ({ size = 13 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <path d="m5 5 7 7-7 7M13 5l7 7-7 7" />
  </svg>
);
export const Close = ({ size = 18 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Search = ({ size = 17 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </svg>
);
export const Check = ({ size = 16 }) => (
  <svg {...base} strokeWidth={2.2} width={size} height={size} viewBox="0 0 24 24">
    <path d="m5 13 4.5 4.5L19 7" />
  </svg>
);
export const WhatsApp = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.16-1.5A9.93 9.93 0 1 0 12.04 2Zm0 1.8a8.12 8.12 0 0 1 6.9 12.4 8.12 8.12 0 0 1-10.88 2.6l-.38-.22-2.94.86.88-2.86-.24-.4A8.12 8.12 0 0 1 12.04 3.8Zm-3.5 4.3c-.18 0-.46.06-.7.33-.24.26-.92.9-.92 2.18 0 1.29.94 2.53 1.07 2.7.13.18 1.84 2.93 4.53 3.99 2.24.88 2.7.7 3.18.66.49-.04 1.57-.64 1.8-1.26.22-.62.22-1.15.15-1.26-.06-.11-.24-.18-.5-.31-.27-.13-1.58-.78-1.82-.87-.25-.09-.42-.13-.6.13-.18.27-.69.87-.85 1.05-.15.18-.31.2-.58.07-.26-.13-1.12-.41-2.13-1.32-.79-.7-1.32-1.57-1.47-1.83-.16-.27-.02-.41.11-.54.12-.12.27-.31.4-.47.13-.15.18-.26.27-.44.09-.18.04-.33-.02-.47-.07-.13-.6-1.45-.83-1.98-.2-.5-.42-.44-.59-.45l-.5-.01Z" />
  </svg>
);
export const Instagram = ({ size = 18 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 24 24">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r=".6" fill="currentColor" />
  </svg>
);
export const Turn = ({ size = 16 }) => (
  <svg {...base} strokeWidth={2} width={size} height={size} viewBox="0 0 24 24">
    <path d="M20 12a8 8 0 1 1-2.4-5.7M20 3v5h-5" />
  </svg>
);
export const Lock = ({ size = 11 }) => (
  <svg {...base} strokeWidth={2} width={size} height={size} viewBox="0 0 24 24">
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
