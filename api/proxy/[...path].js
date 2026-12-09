export const config = { runtime: "edge" };

export default async function handler(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/proxy/, "");
  if (path === "/health") return new Response("ok");
  const target = "https://api.telegram.org" + path + url.search;
  const headers = new Headers(request.headers);
  headers.delete("host");
  const resp = await fetch(target, {
    method: request.method,
    headers,
    body: request.method === "GET" ? undefined : request.body,
  });
  return new Response(resp.body, { status: resp.status, headers: resp.headers });
}
