/**
 * Where the chart reads its series (#30). coinpaprika.com serves graphsv2's `currency/data` at
 * `/api/graphs/currency/data/...` to any site (CORS `*`), so graphsv2 itself can stop answering
 * the open internet.
 */
export const CHART_DATA_ORIGIN = "https://coinpaprika.com/api/graphs";

/**
 * `uri` is graphsv2's own form, `/currency/data/{id}/{range}/?quote=...`. coinpaprika.com 301s an
 * `/api/*` path that ends in a slash to the bare one, so the slash before the query is dropped.
 */
export function chartDataUrl(uri) {
  const q = uri.indexOf("?");
  const path = (q === -1 ? uri : uri.slice(0, q)).replace(/\/+$/, "");
  const query = q === -1 ? "" : uri.slice(q);
  return `${CHART_DATA_ORIGIN}${path}${query}`;
}
