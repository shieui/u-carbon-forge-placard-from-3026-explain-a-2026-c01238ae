import { mkdirSync, writeFileSync } from "node:fs";

// One sentence of year-3026 museum copy for a 2026 rice cooker.
const SENTENCE =
  "This rice cooker, a lidded pot with a single button, a measuring cup, and a small light that stayed on for hours after the rice was done, boiled rice until a thermostat surrendered and then kept it warm indefinitely, because nobody in 2026 trusted rice to stay warm by itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
