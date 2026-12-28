/** True only when CRON_SECRET is set and the caller sent it. Unset means every cron route refuses. */
export function isCronAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return (
    Boolean(secret) &&
    request.headers.get("authorization") === `Bearer ${secret}`
  );
}
