/**
 * Append a trailing slash to the path part of a link unless:
 * - it's the root "/"
 * - it already ends with "/"
 * - it's an external URL (http://, https://, mailto:, tel:)
 * - it has no path part (a bare "#anchor" or "?query")
 *
 * A "#hash" or "?query" is kept after the slash:
 * "/kontakt#mapa" → "/kontakt/#mapa". Without the slash GitHub Pages
 * answers with a 301 to the slashed URL first.
 */
export function withTrailingSlash(path: string): string {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("mailto:") || path.startsWith("tel:")) return path;
  const cut = path.search(/[?#]/);
  const pathname = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  if (!pathname || pathname === "/" || pathname.endsWith("/")) return path;
  return pathname + "/" + rest;
}
