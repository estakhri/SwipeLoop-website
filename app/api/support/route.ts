import { z } from "zod";
import { hasValidOrigin, makeCaseId, rateLimit, requestKey, routeCase, verifyCsrf } from "@/lib/security";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  category: z.enum(["app-help", "content-feedback", "privacy", "accessibility", "other"]),
  message: z.string().trim().min(10).max(2000),
  acknowledged: z.literal("true"),
  companyWebsite: z.string().max(0),
});

export async function POST(request: Request) {
  if (!(await hasValidOrigin()) || !(await verifyCsrf(request))) return Response.json({ message: "The secure form expired. Refresh and try again." }, { status: 403 });
  if (!rateLimit(requestKey(request, "support"))) return Response.json({ message: "Too many requests. Please wait before trying again." }, { status: 429 });
  let data: unknown;
  try { data = await request.json(); } catch { return Response.json({ message: "Invalid request." }, { status: 400 }); }
  const parsed = schema.safeParse(data);
  if (!parsed.success) return Response.json({ message: "Check the form fields and try again." }, { status: 400 });

  const caseId = makeCaseId("SUP");
  try {
    await routeCase({ caseId, kind: "support", createdAt: new Date().toISOString(), ...parsed.data, companyWebsite: undefined });
  } catch (error) {
    console.error("Support routing failed", error);
    return Response.json({ message: "Support is temporarily unavailable. Please try again later." }, { status: 503 });
  }
  return Response.json({ caseId, message: "Your request has been received." }, { status: 201 });
}
