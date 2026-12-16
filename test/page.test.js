import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { pageForQuery } from "../src/web/page.js";

function query(search) {
  return pageForQuery(new URLSearchParams(search));
}

describe("web page", () => {
  test("opens on the N = 3 sieve table", () => {
    const { status, html } = query("");

    assert.equal(status, 200);
    assert.match(html, /<th scope="col">2<\/th>/);
    assert.match(html, /<th scope="col">5<\/th>/);
    assert.match(html, /<td>4<\/td>/);
    assert.match(html, /<td>25<\/td>/);
    assert.match(html, /option value="sieve" selected/);
  });

  test("uses the algorithm from the query", () => {
    const { status, html } = query("n=3&algorithm=wheel");

    assert.equal(status, 200);
    assert.match(html, /option value="wheel" selected/);
    assert.match(html, /<td>25<\/td>/);
  });

  test("reports a bad count and does not draw a table", () => {
    const { status, html } = query("n=0");

    assert.equal(status, 400);
    assert.match(html, /whole number/);
    assert.equal(html.includes("<td>"), false);
  });

  test("keeps a very large N on the terminal", () => {
    const { status, html } = query("n=101");

    assert.equal(status, 400);
    assert.match(html, /at most 100 primes/);
    assert.match(html, /node src\/cli\/index\.js 101/);
  });

  test("escapes input that is not a number", () => {
    const { html } = query("n=<script>");

    assert.equal(html.includes("<script>"), false);
    assert.match(html, /&lt;script&gt;/);
  });
});
