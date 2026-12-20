/**
 * Resolves paths inside `public/` cleanly for both root domains
 * and GitHub Pages subpaths (vite `base: './'`).
 */
export function resolveAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base}${clean}`;
}
