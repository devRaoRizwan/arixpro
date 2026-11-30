import { useEffect, useState } from 'react';

const jobsEndpoint = '/api/jobharvester/jobs';

export default function LiveListingCount({ countOnly = false }: { countOnly?: boolean }) {
  const [count, setCount] = useState<number | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    void fetch(jobsEndpoint, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`JobHarvester API returned ${response.status}`);
        }
        return response.json() as Promise<{ count?: unknown }>;
      })
      .then((data) => {
        if (typeof data.count !== 'number' || !Number.isSafeInteger(data.count) || data.count < 0) {
          throw new Error('JobHarvester API returned an invalid count');
        }
        setCount(data.count);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setUnavailable(true);
      });

    return () => controller.abort();
  }, []);

  return (
    <span className="live-listing-count" aria-live="polite" aria-atomic="true">
      {count === null
        ? countOnly ? '—' : unavailable ? 'Live count unavailable' : 'Loading live count…'
        : countOnly ? new Intl.NumberFormat('en-US').format(count) : `${new Intl.NumberFormat('en-US').format(count)} live listings`}
    </span>
  );
}
