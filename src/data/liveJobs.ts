const jobsEndpoint = '/api/jobharvester/jobs';

export interface LiveJob {
  entity_id?: unknown;
  title?: unknown;
  is_new?: unknown;
  location?: unknown;
}

export interface LiveJobsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: LiveJob[];
}

let pendingJobsRequest: Promise<LiveJobsResponse> | null = null;

function isJobsResponse(value: unknown): value is LiveJobsResponse {
  if (!value || typeof value !== 'object') return false;
  const response = value as Record<string, unknown>;
  return typeof response.count === 'number'
    && Number.isSafeInteger(response.count)
    && response.count >= 0
    && (typeof response.next === 'string' || response.next === null)
    && (typeof response.previous === 'string' || response.previous === null)
    && Array.isArray(response.results);
}

export function fetchJobHarvesterJobs(): Promise<LiveJobsResponse> {
  if (pendingJobsRequest) return pendingJobsRequest;

  const request = fetch(jobsEndpoint)
    .then((response) => {
      if (!response.ok) throw new Error(`JobHarvester API returned ${response.status}`);
      return response.json() as Promise<unknown>;
    })
    .then((data) => {
      if (!isJobsResponse(data)) throw new Error('JobHarvester API returned an unexpected response');
      return data;
    });
  pendingJobsRequest = request;
  void request.then(
    () => { if (pendingJobsRequest === request) pendingJobsRequest = null; },
    () => { if (pendingJobsRequest === request) pendingJobsRequest = null; },
  );
  return request;
}
