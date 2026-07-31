export const dynamic = "force-dynamic";

export function GET() {
  const packageName = process.env.ANDROID_PACKAGE_NAME;
  const fingerprint = process.env.ANDROID_SHA256_CERT_FINGERPRINT;
  const body = packageName && fingerprint ? [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: packageName, sha256_cert_fingerprints: fingerprint.split(",").map((item) => item.trim()) } }] : [];
  return Response.json(body, { headers: { "cache-control": "public, max-age=3600", "content-type": "application/json" } });
}
