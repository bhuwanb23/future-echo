import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { NARRATIVE_CONTENT } from "../src/content";

/**
 * Writes the canonical narrative content to the prototype's data folder.
 * The prototype reads this snapshot; the parity test fails when it drifts.
 */
const output = resolve(process.cwd(), "../demo/data/canonical-content.json");
const json = `${JSON.stringify(NARRATIVE_CONTENT, null, 2)}\n`;

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, json);

console.log(`Wrote ${output} (${json.length} bytes)`);
