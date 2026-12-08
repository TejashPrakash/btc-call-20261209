import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const CALL =
  "BTC grinds to $49,300 tomorrow as funding resets from negative and the $47.5k short liquidations fuel a squeeze; the call is dead on any hourly close below $46,800.";

async function main(): Promise<void> {
  const dirs = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].filter(
    (d): d is string => typeof d === "string" && d.length > 0,
  );

  for (const dir of dirs) {
    try {
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, "entry.txt"), CALL + "\n", "utf8");
      break;
    } catch (err) {
      console.error(`could not write ${dir}: ${(err as Error).message}`);
    }
  }

  console.log(CALL);
}

main().catch((err) => {
  console.error(`unexpected: ${(err as Error).message}`);
  process.exit(0);
});
