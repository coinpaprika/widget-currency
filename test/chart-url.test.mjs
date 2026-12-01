import { test } from "node:test";
import assert from "node:assert/strict";
import { chartDataUrl, CHART_DATA_ORIGIN } from "../src/chart-url.js";

// #30: the chart reads coinpaprika.com's copy of graphsv2's currency/data, not graphsv2.
test("asks coinpaprika.com's /api/graphs, not graphsv2", () => {
  assert.equal(CHART_DATA_ORIGIN, "https://coinpaprika.com/api/graphs");
  assert.equal(
    chartDataUrl("/currency/data/btc-bitcoin/1q/?quote=EUR&fields=price,volume"),
    "https://coinpaprika.com/api/graphs/currency/data/btc-bitcoin/1q?quote=EUR&fields=price,volume"
  );
});

// coinpaprika.com 301s `/api/*/` to the bare path; a cross-origin redirect costs a round trip.
test("drops the slash before the query, for ranges and navigator windows", () => {
  for (const uri of [
    "/currency/data/btc-bitcoin/24h/?quote=USD&fields=price,volume",
    "/currency/data/eth-ethereum/dates/1420070400/1420675200/?quote=PLN&fields=price,volume",
  ]) {
    const url = chartDataUrl(uri);
    assert.ok(url.startsWith("https://coinpaprika.com/api/graphs/currency/data/"), url);
    assert.ok(!new URL(url).pathname.endsWith("/"), url);
    assert.equal(new URL(url).search, new URL(uri, "https://x").search);
  }
});

test("keeps a path without a query as it is, minus the trailing slash", () => {
  assert.equal(
    chartDataUrl("/currency/data/btc-bitcoin/7d/"),
    "https://coinpaprika.com/api/graphs/currency/data/btc-bitcoin/7d"
  );
});
