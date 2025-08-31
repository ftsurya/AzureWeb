// Simple authenticated API endpoint
export default async function (context, req) {
  const principal = req.headers["x-ms-client-principal"]
    ? JSON.parse(Buffer.from(req.headers["x-ms-client-principal"], "base64").toString("utf8"))
    : null;

  if (!principal) {
    context.res = { status: 401, body: "Unauthorized" };
    return;
  }

  const name = principal.userDetails || "user";
  context.res = { status: 200, body: `Hello ${name}! This is a protected API.` };
}
