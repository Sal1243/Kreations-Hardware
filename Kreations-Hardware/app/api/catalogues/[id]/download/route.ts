import { catalogueLibrary } from "@/lib/catalogue-library";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function unavailablePage(title: string, status: number) {
  const safeTitle = title.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Catalogue unavailable · Kreations Hardware</title><style>body{margin:0;padding:32px;background:#f3f1eb;color:#292820;font:15px/1.65 system-ui,sans-serif}.card{max-width:650px;margin:10vh auto;padding:clamp(24px,5vw,48px);border:1px solid #ddd8cc;background:#fff}.eyebrow{font:10px monospace;letter-spacing:.13em;color:#937850;text-transform:uppercase}h1{font:400 clamp(32px,7vw,52px)/1.05 Georgia,serif}p{color:#68665e}.links{display:flex;gap:12px;flex-wrap:wrap;margin-top:25px}a{display:inline-block;padding:11px 15px;color:#fff;background:#292820;text-decoration:none;font:11px monospace;text-transform:uppercase}a.secondary{color:#292820;background:#eeeae2}.status{margin-top:20px;color:#928e84;font:10px monospace}</style></head><body><main class="card"><span class="eyebrow">PDF catalogue library</span><h1>This catalogue is temporarily unavailable.</h1><p><strong>${safeTitle}</strong> could not be downloaded from Google Drive. The source file may have changed its sharing permissions or moved.</p><div class="links"><a href="/catalogues">Return to catalogues</a><a class="secondary" href="/contact?interest=${encodeURIComponent(title)}">Ask the team for help</a></div><p class="status">HTTP ${status} · Google Drive source could not be streamed</p></main></body></html>`, {
    status: status === 404 ? 404 : 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const catalogue = catalogueLibrary.find((item) => item.id === id);
  if (!catalogue || !catalogue.downloadUrl || catalogue.linkStatus !== "available") {
    return unavailablePage(catalogue?.title ?? "Requested catalogue", 404);
  }

  try {
    const range = request.headers.get("range");
    const upstream = await fetch(catalogue.downloadUrl, {
      cache: "no-store",
      redirect: "follow",
      headers: range ? { Range: range } : undefined,
    });
    const contentType = upstream.headers.get("content-type") ?? "";
    if ((!upstream.ok && upstream.status !== 206) || !upstream.body || !/application\/(pdf|octet-stream)/i.test(contentType)) {
      await upstream.body?.cancel();
      return unavailablePage(catalogue.title, upstream.status || 502);
    }

    const headers = new Headers({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${catalogue.downloadFileName}"; filename*=UTF-8''${encodeURIComponent(catalogue.downloadFileName)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": upstream.headers.get("accept-ranges") ?? "bytes",
    });
    for (const key of ["content-length", "content-range"]) {
      const value = upstream.headers.get(key);
      if (value) headers.set(key, value);
    }
    return new Response(upstream.body, { status: upstream.status === 206 ? 206 : 200, headers });
  } catch {
    return unavailablePage(catalogue.title, 502);
  }
}
