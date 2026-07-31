import { z } from "zod";
import { hasValidOrigin, makeCaseId, rateLimit, requestKey, routeCase, verifyCsrf } from "@/lib/security";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  requestType: z.enum(["delete", "access", "correct"]),
  message: z.string().trim().max(1000).optional().default(""),
  acknowledged: z.literal("true"),
  companyWebsite: z.string().max(0),
});

export async function POST(request: Request) {
  if (!(await hasValidOrigin()) || !(await verifyCsrf(request))) return Response.json({ message: "The secure form expired. Refresh and try again." }, { status: 403 });
  if (!rateLimit(requestKey(request, "deletion"), 3, 30 * 60_000)) return Response.json({ message: "Too many requests. Please wait before trying again." }, { status: 429 });
  let data: unknown;
  try { data = await request.json(); } catch { return Response.json({ message: "Invalid request." }, { status: 400 }); }
  const parsed = schema.safeParse(data);
  if (!parsed.success) return Response.json({ message: "Check the form fields and try again." }, { status: 400 });

  const caseId = makeCaseId("DEL");
  try {
    await routeCase({ caseId, kind: "privacy-request", createdAt: new Date().toISOString(), ...parsed.data, companyWebsite: undefined });
  } catch (error) {
    console.error("Privacy request routing failed", error);
    return Response.json({ message: "The request service is temporarily unavailable. Please try again later." }, { status: 503 });
  }
  return Response.json({ caseId, message: "Your request has been received. We will send the same private verification response whether or not an account is found." }, { status: 201 });
}
