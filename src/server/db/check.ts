import { sql } from "drizzle-orm";
import { db } from "./client";

async function main() {
  const result = await db.execute(sql`select 1 as status`);
  console.log("Conexao Neon OK.", result.rows);
}

main().catch((error) => {
  console.error("Falha ao validar conexao com o Neon.", error);
  process.exit(1);
});
