import { copyFile, glob, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";

// Preserve relative @imports for consumers that use CSS without React.
for await (const file of glob("**/*.css", { cwd: "src" })) {
  const target = join("dist", file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(join("src", file), target);
}
