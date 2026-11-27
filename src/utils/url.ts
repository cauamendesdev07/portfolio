/**
 * Monta um caminho respeitando o `base` do Astro (/portfolio).
 * Use sempre que linkar arquivos de /public ou outras páginas:
 *   url('favicon.svg')  ->  /portfolio/favicon.svg
 */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
