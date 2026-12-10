import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const posts = readFileSync(join(dir, "POSTS.json"), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", posts);
