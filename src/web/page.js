import { activeAlgorithm, algorithmTypes } from "../primes/algorithms.js";
import { parseCount } from "../input/input.js";
import { firstNPrimes } from "../primes/primes.js";
import { multiplicationTable } from "../table/table.js";

/** A 100 by 100 grid is still usable in a browser. Larger N stays on the terminal. */
export const maxWebCount = 100;

function formatMilliseconds(ms) {
  return `${ms.toFixed(3)} ms`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderTable(primes) {
  const products = multiplicationTable(primes);
  const columnHeaders = primes.map((prime) => `<th scope="col">${prime}</th>`).join("");
  const rows = products
    .map((row, index) => {
      const cells = row.map((value) => `<td>${value}</td>`).join("");
      return `<tr><th scope="row">${primes[index]}</th>${cells}</tr>`;
    })
    .join("");

  return `<div class="grid">
    <table>
      <thead><tr><th scope="col"></th>${columnHeaders}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}

/**
 * The page shell. `primes` is null when there is nothing to draw yet.
 * Row and column labels are the primes. Every other cell is their product.
 */
export function renderPage({
  n = "3",
  algorithm = activeAlgorithm,
  error = "",
  primes = null,
  elapsedMs = null,
} = {}) {
  const options = Object.keys(algorithmTypes)
    .map((name) => {
      const selected = name === algorithm ? " selected" : "";
      return `<option value="${escapeHtml(name)}"${selected}>${escapeHtml(name)}</option>`;
    })
    .join("");

  const alert = error ? `<p class="error" role="alert">${escapeHtml(error)}</p>` : "";
  const timingLine =
    typeof elapsedMs === "number"
      ? `<p class="timing" data-count="${escapeHtml(n)}" data-algorithm="${escapeHtml(algorithm)}" data-ms="${elapsedMs.toFixed(3)}">${escapeHtml(algorithm)} took ${formatMilliseconds(elapsedMs)}.</p>`
      : "";
  const table = primes
    ? `<div id="results"><p class="summary">Products of the first ${primes.length} primes, using ${escapeHtml(algorithm)}.</p>${timingLine}<ul id="times" class="times"></ul>${renderTable(primes)}</div>`
    : `<div id="results"><ul id="times" class="times"></ul></div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Prime tables</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #fff;
      --paper: #fff;
      --ink: #1f2933;
      --muted: #52606d;
      --line: #d9d0c1;
      --header: #e7efe9;
      --accent: #0f6e56;
      --error: #8a2b2b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: "Segoe UI", system-ui, sans-serif;
    }
    main {
      max-width: 960px;
      margin: 0 auto;
      padding: 2rem 1.25rem 3rem;
    }
    h1 { margin: 0 0 0.4rem; font-size: 1.75rem; }
    p { line-height: 1.5; }
    .lede, .hint { color: var(--muted); }
    form {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1rem;
      align-items: end;
      margin: 1.25rem 0;
      padding: 1rem;
      background: var(--paper);
      border: 1px solid var(--line);
    }
    label { display: grid; gap: 0.3rem; font-size: 0.9rem; }
    input, select, button { font: inherit; }
    input, select {
      min-width: 8rem;
      padding: 0.4rem 0.5rem;
      border: 1px solid var(--line);
      background: white;
    }
    button {
      padding: 0.45rem 0.9rem;
      border: 0;
      background: var(--accent);
      color: white;
      cursor: pointer;
    }
    .error { color: var(--error); font-weight: 600; }
    .summary { margin: 0 0 0.25rem; }
    .timing { margin: 0 0 0.5rem; }
    .times { list-style: none; padding: 0; margin: 0 0 0.75rem; color: var(--muted); }
    .times li { display: inline; margin-right: 1rem; }
    .times .quickest { color: var(--ink); font-weight: 600; }
    .grid {
      width: max-content;
      max-width: 100%;
      overflow: auto;
      max-height: 70vh;
      background: var(--paper);
      border: 1px solid var(--line);
    }
    table { border-collapse: collapse; font-variant-numeric: tabular-nums; }
    th, td {
      border: 1px solid var(--line);
      padding: 0.4rem 0.75rem;
      text-align: right;
      white-space: nowrap;
    }
    th { background: var(--header); }
    thead th { position: sticky; top: 0; }
    tbody th { position: sticky; left: 0; }
    thead th:first-child { left: 0; z-index: 1; }
  </style>
</head>
<body>
  <main>
    <h1>Prime tables</h1>
    <p class="lede">N is how many primes to use. They label the first row and the first column. Every other cell is the product of its row and its column, so 2 × 5 is 10. The time is only for the generator you picked. Leave N the same and switch generators to compare them. The fastest time is bold.</p>
    <form method="get" action="/">
      <label for="n">How many primes
        <input id="n" name="n" type="number" min="1" max="${maxWebCount}" step="1" value="${escapeHtml(n)}" required>
      </label>
      <label for="algorithm">Algorithm
        <select id="algorithm" name="algorithm">${options}</select>
      </label>
      <button type="submit">Show table</button>
    </form>
    ${alert}
    ${table}
    <script>
      const form = document.querySelector("form");
      const runs = [];

      function readingFrom(root) {
        const line = root.querySelector(".timing");
        if (!line) return null;
        return {
          count: line.dataset.count,
          name: line.dataset.algorithm,
          ms: line.dataset.ms,
        };
      }

      function showRuns() {
        const times = document.querySelector("#times");
        if (!times) return;
        times.replaceChildren();
        if (runs.length < 2) return;
        const ordered = runs.slice().sort((a, b) => Number(a.ms) - Number(b.ms));
        const quickest = Number(ordered[0].ms);
        for (const run of ordered) {
          const item = document.createElement("li");
          if (Number(run.ms) === quickest) item.className = "quickest";
          item.textContent = run.name + ": " + run.ms + " ms";
          times.append(item);
        }
      }

      function note(root) {
        const reading = readingFrom(root);
        if (!reading) {
          runs.length = 0;
          showRuns();
          return;
        }
        if (runs.length > 0 && runs[0].count !== reading.count) runs.length = 0;
        const existing = runs.findIndex((run) => run.name === reading.name);
        if (existing >= 0) runs[existing] = reading;
        else runs.push(reading);
        showRuns();
      }

      note(document);

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const params = new URLSearchParams(new FormData(form));
        try {
          const response = await fetch("/?" + params.toString());
          const html = await response.text();
          const doc = new DOMParser().parseFromString(html, "text/html");
          const nextResults = doc.querySelector("#results");
          const nextError = doc.querySelector(".error");
          const currentResults = document.querySelector("#results");
          const currentError = document.querySelector(".error");
          if (currentError) currentError.remove();
          if (nextError) currentResults.before(nextError);
          if (nextResults) currentResults.replaceWith(nextResults);
          const nextHint = doc.querySelector(".hint");
          const hint = document.querySelector(".hint");
          if (nextHint && hint) hint.replaceWith(nextHint);
          history.replaceState(null, "", "/?" + params.toString());
          note(document);
        } catch {
          form.submit();
        }
      });
    </script>
    <p class="hint">The same table still prints in the terminal: <code>node src/cli/index.js ${escapeHtml(n)}</code></p>
  </main>
</body>
</html>`;
}

/** Turn a query string into a status code and a full HTML page. */
export function pageForQuery(searchParams) {
  const hasCount = searchParams.has("n");
  const rawCount = hasCount ? searchParams.get("n") : "3";
  const algorithm = searchParams.get("algorithm") ?? activeAlgorithm;

  try {
    const count = parseCount(rawCount ?? "");
    if (!Object.hasOwn(algorithmTypes, algorithm)) {
      const names = Object.keys(algorithmTypes).join(", ");
      throw new TypeError(`Unknown prime algorithm "${algorithm}". Choose one of: ${names}`);
    }
    if (count > maxWebCount) {
      throw new RangeError(
        `This page draws at most ${maxWebCount} primes. For a larger table, run: node src/cli/index.js ${count}`,
      );
    }

    const started = performance.now();
    const primes = firstNPrimes(count, algorithm);
    const elapsedMs = performance.now() - started;

    return {
      status: 200,
      html: renderPage({
        n: String(count),
        algorithm,
        primes,
        elapsedMs,
      }),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const status = hasCount || searchParams.has("algorithm") ? 400 : 500;
    return { status, html: renderPage({ n: rawCount ?? "", algorithm, error: message }) };
  }
}
