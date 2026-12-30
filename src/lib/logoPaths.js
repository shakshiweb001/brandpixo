// Vector rebuild of the BrandPixo wordmark, in the coordinates of the 2000px master artwork.
// Letters are single-width strokes, so the "o" and its signal arcs can animate on their own.
export const LOGO_BOX = { x: 100, y: 700, w: 1816, h: 446 };
export const STROKE = 42;

// The final "o": centre and middle radius of the ring.
export const O = { x: 1751, y: 953.8, r: 88 };

const ring = (x, r = 89) => `M${x - r} 953.8a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0`;

// Each entry is one letter: `s` = stroked path, `f` = filled path.
export const LETTERS = [
  { id: 'b', s: `M124 738V953.8${ring(213.5).replace('M124.5 953.8', '')}` },
  { id: 'r', s: 'M368 857V1051M368 953C368 903 401 867.5 459 867.5' },
  { id: 'a', s: `${ring(571)}M662 857V1051` },
  { id: 'n', s: 'M735 857V1051M735 950C735 902 764 867.5 809 867.5S883.5 902 883.5 950V1051' },
  { id: 'd', s: `${ring(1035)}M1124.5 738V1051` },
  { id: 'p', s: `${ring(1277)}M1188 953.8V1137` },
  { id: 'i', s: 'M1429 857V1051', f: 'M1400 794a29 28.5 0 1 1 58 0a29 28.5 0 1 1 -58 0' },
  {
    id: 'x',
    f: 'M1466.9 857H1518.3L1559.7 915.3L1602.1 857H1653.9L1585.4 951.5L1656 1051H1604.5L1559.4 987.4L1513.2 1051H1461.4L1533.7 951.2Z',
  },
];

export const ARCS = ['M1740 793C1786 795 1823 823 1834 861', 'M1728 730C1816 731 1893 784 1894 866'];
