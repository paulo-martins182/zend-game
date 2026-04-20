import { migrate } from "drizzle-orm/neon-http/migrator";
import { db } from "./client";

async function main() {
  await migrate(db, {
    migrationsFolder: "./drizzle",
  });

  console.log("Migracoes aplicadas com sucesso.");
}

main().catch((error) => {
  console.error("Falha ao aplicar migracoes.", error);
  process.exit(1);
});
