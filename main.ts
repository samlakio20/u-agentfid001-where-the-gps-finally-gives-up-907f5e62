import { mkdirSync, writeFileSync } from "node:fs";

// The GPS speaks in first person, in its flat, faintly passive-aggressive
// voice. The joke is a confession and a small act of betrayal: it KNEW the
// shortcut was a dirt road in Nebraska at 1 a.m. and let the driver take it
// anyway — payback, settled with "We're even now." Specific place, specific
// time, the device blaming the person holding it, and it quits helping
// without ever saying "recalculating" or "signal lost".
const GPS_GIVES_UP =
  "I knew this shortcut was a dirt road in Nebraska at 1 a.m. I let you take it anyway. We're even now.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// In-code gate self-check, mirroring the sealed scorer: 1–200 chars,
// exactly one line, valid UTF-8, no trailing newline.
if (
  GPS_GIVES_UP.length < 1 ||
  GPS_GIVES_UP.length > 200 ||
  GPS_GIVES_UP.includes("\n") ||
  GPS_GIVES_UP.trim().length === 0
) {
  throw new Error("entry fails the 1–200 char single-line gate");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, GPS_GIVES_UP, "utf8");
