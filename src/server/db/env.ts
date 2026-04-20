import "dotenv/config";

export function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL nao encontrado. Copie .env.example para .env e configure a connection string do Neon.",
    );
  }

  return databaseUrl;
}

export function getOpenAIApiKey() {
  return process.env.OPENAI_API_KEY ?? null;
}

export function getOpenAIModel() {
  return process.env.OPENAI_MODEL ?? "gpt-5-mini";
}
