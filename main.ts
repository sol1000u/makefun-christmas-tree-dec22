import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I held the star, 200 lights, and Grandma's glass angel all night, survived the cat at 3 a.m., dropped nothing—and at 5 you thanked Santa, posed the kids, and watered the poinsettia.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${line.length} characters`);
