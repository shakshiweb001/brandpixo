// Headings use a little markup: *stars* mark the serif accent and | starts a new line.
//   markup('Five skills.|*One* studio.')  ->  one list per line, each word as { word, accent }
export function markup(text) {
  let accent = false;
  return text.split('|').map((line) =>
    line
      .trim()
      .split(/\s+/)
      .map((raw) => {
        const opens = raw.startsWith('*');
        if (opens) accent = true;
        const item = { word: raw.replace(/\*/g, ''), accent };
        if (/\*[.,?!’']*$/.test(raw) && (raw.length > 1 || !opens)) accent = false;
        return item;
      }),
  );
}

// The same text without the markup, for labels.
export const plain = (text) => text.replace(/\*/g, '').replace(/\|/g, ' ');

// Puts the accent on the last word: "What our SEO service covers" -> "What our SEO service *covers.*"
export const accentLast = (text) =>
  text.replace(/\s*(\S+?)([.?!]?)$/, (_, word, mark) => ` *${word}${mark || '.'}*`).trim();
