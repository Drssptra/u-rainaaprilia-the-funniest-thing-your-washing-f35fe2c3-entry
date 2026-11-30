import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "One sock per load disappears inside me and you still interrogate the dryer — I ate it, baby, and I'm not even sorry.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
