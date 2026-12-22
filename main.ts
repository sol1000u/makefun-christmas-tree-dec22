import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I held the star, 200 lights and Grandma's glass angel all night and dropped none; at 5 a.m. you thanked Santa, photographed the kids, and watered the poinsettia.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${line.length} characters`);
