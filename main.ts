// Quote-Tweet HanifF's Post — entry for make.fun (Flowjack94).
// Copies POST.json (the X post URL) to /output; that is all it does.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = process.cwd();
mkdirSync("/output", { recursive: true });
try {
  copyFileSync(join(here, "POST.json"), "/output/POST.json");
} catch {
  copyFileSync(join(root, "POST.json"), "/output/POST.json");
}
console.log("POST.json copied to /output/POST.json");
