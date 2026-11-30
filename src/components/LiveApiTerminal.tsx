import { useEffect, useState } from 'react';

const jobsEndpoint = '/api/jobharvester/jobs';

interface LiveJob {
  entity_id?: unknown;
  title?: unknown;
  is_new?: unknown;
  location?: unknown;
}

interface JobsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: LiveJob[];
}

function isJobsResponse(value: unknown): value is JobsResponse {
  if (!value || typeof value !== 'object') return false;
  const response = value as Record<string, unknown>;
  return typeof response.count === 'number'
    && (typeof response.next === 'string' || response.next === null)
    && (typeof response.previous === 'string' || response.previous === null)
    && Array.isArray(response.results);
}

function formatPreview(response: JobsResponse) {
  const firstJob = response.results[0];
  const compactResults = firstJob
    ? [JSON.stringify({
        entity_id: firstJob.entity_id,
        is_new: firstJob.is_new,
        title: firstJob.title,
        location: firstJob.location,
      })]
    : [];

  return [
    '{',
    `  "count": ${JSON.stringify(response.count)},`,
    `  "next": ${JSON.stringify(response.next)},`,
    `  "previous": ${JSON.stringify(response.previous)},`,
    '  "results": [',
    ...(compactResults.length ? [`    ${compactResults[0]}`] : []),
    '  ]',
    '}',
  ].join('\n');
}

export default function LiveApiTerminal() {
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState<'loading' | 'live' | 'error'>('loading');

  useEffect(() => {
    const controller = new AbortController();

    void fetch(jobsEndpoint, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`JobHarvester API returned ${response.status}`);
        return response.json() as Promise<unknown>;
      })
      .then((data) => {
        if (!isJobsResponse(data)) throw new Error('JobHarvester API returned an unexpected response');
        setPreview(formatPreview(data));
        setStatus('live');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  return (
    <figure className="api-terminal interactive-card">
      <figcaption className="api-terminal-heading">
        {status === 'live' && <span className="live-status-dot" aria-hidden="true" />}
        <span>{status === 'live' ? 'Live API, right now' : status === 'error' ? 'Live API unavailable' : 'Connecting to live API…'}</span>
      </figcaption>
      <pre aria-live="polite" aria-busy={status === 'loading'}>
        <code>{preview || (status === 'error' ? 'The public API response could not be loaded.' : 'Loading the current response…')}</code>
      </pre>
    </figure>
  );
}
