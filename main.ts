import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
const line = "February 2027: the factory gate posts 400 layoffs on a cardboard sign, and the foreman shrugs, 'Come back when the country can afford you.'";
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
