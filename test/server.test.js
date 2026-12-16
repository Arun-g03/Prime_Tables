import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { handleRequest } from "../src/web/server.js";

function request(url) {
  let status = 0;
  let body = "";
  const response = {
    writeHead(code) {
      status = code;
    },
    end(chunk) {
      body = chunk;
    },
  };

  handleRequest({ url, headers: { host: "localhost" } }, response);
  return { status, body };
}

describe("handleRequest", () => {
  test("serves the prime table", () => {
    const { status, body } = request("/?n=3&algorithm=sieve");

    assert.equal(status, 200);
    assert.match(body, /<td>25<\/td>/);
  });

  test("answers unknown paths with 404", () => {
    const { status, body } = request("/missing");

    assert.equal(status, 404);
    assert.equal(body, "Not found");
  });
});
