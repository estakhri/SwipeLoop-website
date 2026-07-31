import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";

const schema = z.object({
  paths: z.array(z.string().regex(/^\/(topics|campaign)(\/[a-z0-9-]+)?$/)).max(25),
  tag: z.literal("articles").optional(),
});

export async function POST(request: Request) {
  const configured = process.env.REVALIDATION_SECRET;
  const authorization = request.headers.get("authorization");
  if (!configured || authorization !== `Bearer ${configured}`) return Response.json({ message: "Unauthorized" }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ message: "Invalid revalidation request" }, { status: 400 });
  for (const path of parsed.data.paths) revalidatePath(path);
  if (parsed.data.tag) revalidateTag(parsed.data.tag, "max");
  return Response.json({ revalidated: true, paths: parsed.data.paths, at: new Date().toISOString() });
}
