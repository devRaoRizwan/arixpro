import { useEffect, useState } from 'react';
import { fetchJobHarvesterJobs, type LiveJobsResponse } from '../data/liveJobs';

function ApiKey({ children }: { children: string }) {
  return <span className="api-terminal-key">{children}</span>;
}

function ApiValue({ value }: { value: unknown }) {
  return <span className="api-terminal-value">{JSON.stringify(value)}</span>;
}

function ApiResponse({ data }: { data: LiveJobsResponse | null }) {
  const firstJob = data?.results[0];
  return (
    <>
      {'{\n'}
      {data && <><ApiKey>{'  "count"'}</ApiKey>: <ApiValue value={data.count} />,\n</>}
      {'  '}<ApiKey>{'"next"'}</ApiKey>: <ApiValue value={data?.next ?? null} />,\n
      {'  '}<ApiKey>{'"previous"'}</ApiKey>: <ApiValue value={data?.previous ?? null} />,\n
      {'  '}<ApiKey>{'"results"'}</ApiKey>: [\n
      {firstJob && <>
        {'    { '}<ApiKey>{'"entity_id"'}</ApiKey>: <ApiValue value={firstJob.entity_id} />, <ApiKey>{'"is_new"'}</ApiKey>: <ApiValue value={firstJob.is_new} />,\n
        {'      '}<ApiKey>{'"title"'}</ApiKey>: <ApiValue value={firstJob.title} />, <ApiKey>{'"location"'}</ApiKey>: <ApiValue value={firstJob.location} />{' }'}\n
      </>}
      {'  ]\n'}
      {'}'}
    </>
  );
}

export default function LiveApiTerminal() {
  const [data, setData] = useState<LiveJobsResponse | null>(null);
  const [status, setStatus] = useState<'loading' | 'live' | 'error'>('loading');

  useEffect(() => {
    let mounted = true;
    void fetchJobHarvesterJobs()
      .then((response) => {
        if (!mounted) return;
        setData(response);
        setStatus('live');
      })
      .catch(() => { if (mounted) setStatus('error'); });
    return () => { mounted = false; };
  }, []);

  return (
    <figure className="api-terminal">
      <figcaption className="api-terminal-heading">
        <span className="api-terminal-dots" aria-hidden="true"><i /><i /><i /></span>
        {status === 'live' && <span className="live-status-dot" aria-hidden="true" />}
        <span>{status === 'live' ? 'Live API, right now' : status === 'error' ? 'Live API unavailable' : 'Connecting to live API…'}</span>
      </figcaption>
      <pre aria-live="polite" aria-busy={status === 'loading'}>
        <code><ApiResponse data={status === 'live' ? data : null} /></code>
      </pre>
    </figure>
  );
}
