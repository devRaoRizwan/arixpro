import { useEffect, useState } from 'react';
import { fetchJobHarvesterJobs } from '../data/liveJobs';

export default function LiveListingCount({ countOnly = false }: { countOnly?: boolean }) {
  const [count, setCount] = useState<number | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let mounted = true;
    void fetchJobHarvesterJobs()
      .then((data) => { if (mounted) setCount(data.count); })
      .catch(() => { if (mounted) setUnavailable(true); });
    return () => { mounted = false; };
  }, []);

  return (
    <span className="live-listing-count" aria-live="polite" aria-atomic="true">
      {count === null
        ? countOnly ? '—' : unavailable ? 'Live count unavailable' : 'Loading live count…'
        : countOnly ? new Intl.NumberFormat('en-US').format(count) : `${new Intl.NumberFormat('en-US').format(count)} live listings`}
    </span>
  );
}
