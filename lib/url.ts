/**
 * Appends a query string to an href, inserting it before any hash fragment
 * so links like "/#audit" become "/?service=mvp#audit" instead of the
 * invalid "/#audit?service=mvp" (query params after a fragment are ignored
 * by the browser and never reach the destination page).
 */
export function withQuery(href: string, query: string) {
  if (!query) return href;
  const [path, hash] = href.split("#");
  return hash ? `${path}?${query}#${hash}` : `${path}?${query}`;
}
