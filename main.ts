// The driveway toll was non-negotiable.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — a moose blocked my driveway at 8:10 and only moved when I paid the toll in sandwiches.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
