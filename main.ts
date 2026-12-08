import * as fs from "node:fs";
import * as path from "node:path";
const sentence = "You have the kind of smile that makes a stranger's bad day quietly give up and go home.";
const outDir = path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), sentence, "utf8");
console.log(sentence);
