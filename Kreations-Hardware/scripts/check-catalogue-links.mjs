import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const records = JSON.parse(await readFile(path.join(root, "data/catalogues.json"), "utf8"));
const available = records.filter((record) => record.fileId && record.linkStatus === "available");
const missing = records.filter((record) => !record.fileId || record.linkStatus !== "available");
const failures = [];
let cursor = 0;
const concurrency = 6;

async function check(record) {
  const previewUrl = `https://drive.google.com/file/d/${record.fileId}/preview`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${record.fileId}`;
  try {
    const preview = await fetch(previewUrl, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(25_000) });
    if (!preview.ok) throw new Error(`preview HTTP ${preview.status}`);

    const download = await fetch(downloadUrl, {
      headers: { Range: "bytes=0-15", "User-Agent": "Mozilla/5.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(25_000),
    });
    const reader = download.body?.getReader();
    if (!reader) throw new Error("download returned no response body");
    const { value } = await reader.read();
    await reader.cancel();
    const signature = value ? new TextDecoder().decode(value.slice(0, 5)) : "";
    if (download.status !== 206 || signature !== "%PDF-") throw new Error(`download HTTP ${download.status}, signature ${JSON.stringify(signature)}`);
    console.log(`OK  ${record.id} · preview ${preview.status} · PDF ${download.status}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    failures.push({ id: record.id, message });
    console.error(`ERR ${record.id} · ${message}`);
  }
}

async function worker() {
  while (cursor < available.length) {
    const record = available[cursor++];
    await check(record);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, available.length) }, () => worker()));
console.log(`\nChecked ${available.length} linked catalogues; ${missing.length} missing/pending entry: ${missing.map((item) => item.id).join(", ") || "none"}.`);
if (failures.length) process.exitCode = 1;
