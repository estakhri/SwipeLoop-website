import { z } from "zod";
import { rateLimit, requestKey, routeCase } from "@/lib/security";

const schema = z.object({
  message: z.string().trim().min(1).max(300),
  digest: z.string().max(100).optional(),
  path: z.string().startsWith("/").max(300),
});

export async function POST(request: Request) {
  if (!rateLimit(requestKey(request, "client-error"), 10, 60_000)) return new Response(null, { status: 202 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  try {
    await routeCase({ kind: "client-error", createdAt: new Date().toISOString(), ...parsed.data });
  } catch (error) {
    console.error("Client error routing failed", error);
  }
  return new Response(null, { status: 202 });
}
