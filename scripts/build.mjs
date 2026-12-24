import { cp, mkdir, rm, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { notices } from "../site/assets/animal-defense-notices/notice-data.js";

let previousId = Infinity;
for (const { id } of notices) {
  if (!Number.isSafeInteger(id) || id < 1 || id >= previousId) {
    throw new Error(`Invalid notice ID ${id}. Use positive integers in strictly descending order.`);
  }
  previousId = id;
}

const source = fileURLToPath(new URL("../site/", import.meta.url));
const output = fileURLToPath(new URL("../dist/", import.meta.url));
await stat(`${source}/index.html`);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
console.log("Built enuf website → dist/");
