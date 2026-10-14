type LogLevel = 'info' | 'warn' | 'error';

type SubmissionLogMetadata = Record<
  string,
  string | number | boolean | null | undefined | string[]
>;

/** Emit one-line JSON logs without request bodies, credentials, tokens, or customer PII. */
export function logSubmissionEvent(
  level: LogLevel,
  event: string,
  metadata: SubmissionLogMetadata = {}
): void {
  const entry = JSON.stringify({
    event,
    ...Object.fromEntries(Object.entries(metadata).filter(([, value]) => value !== undefined))
  });
  if (level === 'error') console.error(entry);
  else if (level === 'warn') console.warn(entry);
  else console.info(entry);
}

export function errorCategory(error: unknown): string {
  if (error instanceof Error) return error.name || 'Error';
  return 'unknown_error';
}
