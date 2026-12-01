import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "fix: revert Greg's Monday 7:12am train deploy \u2014 his hotspot died mid-migration and prod has been serving yesterday's data ever since";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
