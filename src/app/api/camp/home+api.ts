import { isGetCampHomePayload } from "@/contracts/camp/home";
import { getCampHomeByClerkId } from "@/server/camp/get-camp-home";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!isGetCampHomePayload(body)) {
      return Response.json({ error: "Payload da home invalido." }, { status: 400 });
    }

    const data = await getCampHomeByClerkId(body.clerkId);
    return Response.json(data);
  } catch (error) {
    console.error("[camp/home+api] Failed to load home.", error);

    const message = error instanceof Error ? error.message : "Falha interna ao carregar home.";
    return Response.json({ error: message }, { status: 500 });
  }
}
