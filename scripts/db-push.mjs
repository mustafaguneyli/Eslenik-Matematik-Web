import { existsSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

function readEnvFile() {
  const envPath = path.join(process.cwd(), ".env");
  const values = {};

  if (!existsSync(envPath)) return values;

  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    values[key] = rest.join("=").replace(/^"/, "").replace(/"$/, "");
  }

  return values;
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    stdio: "pipe",
    shell: process.platform === "win32",
    encoding: "utf8",
    ...options,
  });

  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `Command failed: ${command} ${args.join(" ")}`);
  }

  return result.stdout;
}

const argv = process.argv.slice(2);
const isReset = argv.includes("--reset");
const env = { ...readEnvFile(), ...process.env };
const rawUrl = env.DATABASE_URL ?? "file:./dev.db";

if (!rawUrl.startsWith("file:")) {
  throw new Error("Bu yardımcı script şu anda yalnızca SQLite DATABASE_URL değerleri için tasarlandı.");
}

const relativeDbPath = rawUrl.replace(/^file:\.?\//, "");
const absoluteDbPath = path.resolve(process.cwd(), "prisma", relativeDbPath);
const prismaUrl = `file:${absoluteDbPath.replace(/\\/g, "/")}`;

if (isReset && existsSync(absoluteDbPath)) {
  rmSync(absoluteDbPath, { force: true });
}

const diffArgs = existsSync(absoluteDbPath)
  ? ["prisma", "migrate", "diff", "--from-url", prismaUrl, "--to-schema-datamodel", "prisma/schema.prisma", "--script"]
  : ["prisma", "migrate", "diff", "--from-empty", "--to-schema-datamodel", "prisma/schema.prisma", "--script"];

const sql = run("npx", diffArgs);

if (!sql.trim()) {
  console.log("Database schema is already up to date.");
} else {
  run("npx", ["prisma", "db", "execute", "--stdin", "--url", prismaUrl], { input: sql });
  console.log(`Database schema synced: ${absoluteDbPath}`);
}

run("npx", ["prisma", "generate"]);
