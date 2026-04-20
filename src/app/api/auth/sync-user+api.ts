import { isSyncUserPayload } from "@/contracts/auth/user-sync";
import { syncUserWithDatabase } from "@/server/auth/sync-user";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!isSyncUserPayload(body)) {
      return Response.json({ error: "Payload de sincronizacao invalido." }, { status: 400 });
    }

    await syncUserWithDatabase(body);

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[sync-user+api] Failed to sync user.", error);

    const message =
      error instanceof Error ? error.message : "Falha interna ao sincronizar usuario.";

    return Response.json({ error: message }, { status: 500 });
  }
}
