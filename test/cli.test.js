import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { runCli } from "../src/cli/index.js";

function capture() {
  let text = "";
  return {
    text: () => text,
    write(chunk) {
      text += chunk;
    },
  };
}

describe("runCli", () => {
  test("prints the time and the N = 3 table one row at a time", async () => {
    const output = capture();
    const code = await runCli(["node", "cli", "3"], output, () => {});

    assert.equal(code, 0);
    assert.match(output.text(), /^sieve took \d+\.\d{3} ms\n/);
    assert.match(output.text(), /\|  5 \| 10 \| 15 \| 25 \|\n$/);
  });

  test("explains an N that is far too large", async () => {
    const output = capture();
    let error = "";
    const code = await runCli(["node", "cli", "99999999999999999999"], output, (message) => {
      error = message;
    });

    assert.equal(code, 1);
    assert.match(error, /from 1 to 1000000/);
    assert.equal(output.text(), "");
  });
});
