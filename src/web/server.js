import http from "node:http";
import { pathToFileURL } from "node:url";
import { pageForQuery } from "./page.js";

const port = Number(process.env.PORT) || 3000;

export function handleRequest(request, response) {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

  if (url.pathname !== "/") {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const { status, html } = pageForQuery(url.searchParams);
  response.writeHead(status, { "content-type": "text/html; charset=utf-8" });
  response.end(html);
}

const server = http.createServer(handleRequest);

const entry = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
if (import.meta.url === entry) {
  server.listen(port, () => {
    console.log(`Prime tables page at http://localhost:${port}`);
  });
}
