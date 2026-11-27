import { useEffect, useState } from 'react';

const fallbackCount = '1,600+ live listings';
const jobsEndpoint = '/api/jobharvester/jobs';

export default function LiveListingCount() {
  const [count, setCount] = useState<number | null>(null);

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
        if (typeof data.count === 'number' && Number.isSafeInteger(data.count) && data.count >= 0) {
          setCount(data.count);
        }
      })
      .catch(() => {
        // Keep the requested fallback when the API is unavailable.
      });

    return () => controller.abort();
  }, []);

  return (
    <span className="live-listing-count" aria-live="polite" aria-atomic="true">
      {count === null ? fallbackCount : `${new Intl.NumberFormat('en-US').format(count)} live listings`}
    </span>
  );
}
