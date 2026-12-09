const requests = new Map<string, { count: number; resetAt: number }>();

/** Small process-local guard. For multi-instance production deployments, add an edge/shared rate-limit store. */
export function allowRequest(key: string, limit = 5, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const current = requests.get(key);
  if (!current || current.resetAt <= now) {
    requests.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}
