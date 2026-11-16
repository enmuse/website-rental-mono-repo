export async function onRequest(context) {
  const url = new URL(context.request.url);

  const isHttp = url.protocol === "http:";
  const isWww = url.hostname.startsWith("www.");
  const hasDoubleSlash = url.pathname.includes("//");

  // Rule 2 & Rule 3: Single-hop 301 redirect
  if (isHttp || isWww || hasDoubleSlash) {
    url.protocol = "https:";
    if (isWww) {
      url.hostname = url.hostname.replace(/^www\./, "");
    }
    if (hasDoubleSlash) {
      url.pathname = url.pathname.replace(/\/+/g, "/");
    }
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();

  // Rule 1: Staging Noindex header
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: headers
  });
}
