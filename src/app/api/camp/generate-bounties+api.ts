import { isGetCampHomePayload } from "@/contracts/camp/home";
import { generateDailyBountiesByClerkId } from "@/server/camp/get-camp-home";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!isGetCampHomePayload(body)) {
      return Response.json({ error: "Payload invalido." }, { status: 400 });
    }

    const data = await generateDailyBountiesByClerkId(body.clerkId);
    return Response.json(data);
  } catch (error) {
    console.error("[camp/generate-bounties+api] Failed to generate bounties.", error);

    const message = error instanceof Error ? error.message : "Falha ao gerar desafios.";
    return Response.json({ error: message }, { status: 500 });
  }
}
