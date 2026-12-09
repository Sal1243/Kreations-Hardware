"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { ArrowUpRight, Download, QrCode, X } from "lucide-react";

export function QrCodeButton({ destination, title }: { destination: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(destination, { width: 280, margin: 1, errorCorrectionLevel: "Q", color: { dark: "#191916", light: "#f6f4ef" } })
      .then((value) => { if (active) setImage(value); })
      .catch(() => { if (active) setError("Could not generate a QR code for this resource."); });
    return () => { active = false; };
  }, [destination, open]);
  return <>
    <button className="qr-resource-button" type="button" onClick={() => { setError(""); setOpen(true); }}><QrCode size={14} /> QR resource</button>
    {open && <div className="qr-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><section className="qr-modal" role="dialog" aria-modal="true" aria-labelledby="qr-modal-title"><button className="qr-modal__close" type="button" aria-label="Close QR code" onClick={() => setOpen(false)}><X size={18} /></button><span className="eyebrow">Verified public resource</span><h2 id="qr-modal-title">{title}</h2><p>Scan to open the validated resource destination.</p>{error ? <p role="alert" className="form-error">{error}</p> : image ? <Image className="qr-modal__image" src={image} alt={`QR code for ${title}`} width={280} height={280} unoptimized /> : <span className="qr-modal__loading">Preparing QR code…</span>}<a className="qr-modal__link" href={destination} target="_blank" rel="noreferrer">Open destination <ArrowUpRight size={14} /></a>{image && <a className="qr-modal__download" href={image} download={`${title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-qr.png`}><Download size={13} /> Download QR image</a>}</section></div>}
  </>;
}
