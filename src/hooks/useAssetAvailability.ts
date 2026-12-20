import { useEffect, useState } from 'react';
import { resolveAssetUrl } from '../utils/assets';

export type AssetStatus = 'checking' | 'available' | 'missing';

/**
 * Checks whether a local PDF asset exists in `public/` without being fooled
 * by SPA HTML fallback responses (verifies Content-Type includes `pdf`).
 */
export function usePdfAvailability(relativePath: string): AssetStatus {
  const [status, setStatus] = useState<AssetStatus>('checking');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function check() {
      try {
        const url = resolveAssetUrl(relativePath);
        const res = await fetch(url, {
          method: 'HEAD',
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!active) return;
        if (!res.ok) {
          setStatus('missing');
          return;
        }
        const contentType = res.headers.get('content-type') || '';
        setStatus(contentType.toLowerCase().includes('pdf') ? 'available' : 'missing');
      } catch {
        if (!active) return;
        setStatus('missing');
      }
    }

    check();
    return () => {
      active = false;
      controller.abort();
    };
  }, [relativePath]);

  return status;
}
