type HeaderReader = Pick<Headers, "get">;

function validOrigin(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) return undefined;
    return new URL(url.origin);
  } catch {
    return undefined;
  }
}

function validHost(value: string | null) {
  const host = value?.split(",")[0]?.trim();
  if (!host || host.length > 253 || /[\s/@?#\\]/.test(host) || host.includes("..")) return undefined;
  if (!/^(?:[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?|\[[0-9a-f:]+\])(?::\d{1,5})?$/i.test(host)) return undefined;
  const port = host.match(/:(\d+)$/)?.[1];
  if (port && (Number(port) < 1 || Number(port) > 65535)) return undefined;
  return host;
}

/** Prefer the approved canonical origin, then Vercel's deployment host, then a validated request host. */
export function getPublicOrigin(requestHeaders: HeaderReader) {
  const configured = validOrigin(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured) return configured;

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const deployment = validHost(vercelHost ?? null);
  if (deployment) return new URL(`https://${deployment}`);

  const host = validHost(requestHeaders.get("x-forwarded-host") || requestHeaders.get("host"));
  if (host) {
    const forwardedProtocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
    const protocol = forwardedProtocol === "http" || forwardedProtocol === "https"
      ? forwardedProtocol
      : /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host) ? "http" : "https";
    return new URL(`${protocol}://${host}`);
  }

  return new URL("http://localhost:3000");
}
