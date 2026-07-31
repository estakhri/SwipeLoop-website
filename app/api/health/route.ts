export function GET() {
  return Response.json({ status: "ok", environment: process.env.DEPLOY_ENV ?? "local" }, { headers: { "cache-control": "no-store" } });
}
