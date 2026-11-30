"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bell, Boxes, BriefcaseBusiness, Check, ChevronDown, ChevronRight, FileText, LayoutDashboard, LoaderCircle, LogOut, Menu, Plus, Save, Search, Settings2, Trash2, Users, X } from "lucide-react";
import type { BusinessSettings, Brand, Catalogue, Category, Enquiry, Product, SiteContent } from "@/lib/types";

type Tab = "overview" | "products" | "categories" | "brands" | "catalogues" | "enquiries" | "settings";
type Entity = "product" | "category" | "brand" | "catalogue";
const nav: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Boxes },
  { id: "categories", label: "Categories", icon: Boxes },
  { id: "brands", label: "Manufacturers", icon: BriefcaseBusiness },
  { id: "catalogues", label: "Catalogues", icon: FileText },
  { id: "enquiries", label: "Enquiries", icon: Users },
  { id: "settings", label: "Business settings", icon: Settings2 },
];
const emptyContent: SiteContent = { categories: [], brands: [], products: [], catalogues: [], settings: { legalName: "", tagline: "Create A Modern Look For Your Home.", homepageIntroduction: "A considered selection for the spaces we touch, move through and make our own.", aboutIntroduction: "We create a clear space to discover product families, explore manufacturer information and start the right conversation for a project. Specific product details, availability and documentation are shared only after verification.", email: "", phone: "", whatsappNumber: "", address: "", socialLinks: [] } };
const text = (value: unknown) => typeof value === "string" ? value : "";
const dateLabel = (value: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
function slug(value: string) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>("overview");
  const [content, setContent] = useState<SiteContent>(emptyContent);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [modal, setModal] = useState<{ entity: Entity; record?: Partial<Product & Category & Brand & Catalogue> } | null>(null);
  const [form, setForm] = useState<Record<string, string | boolean>>({});
  const [settingsForm, setSettingsForm] = useState<BusinessSettings>(emptyContent.settings);
  const [socialText, setSocialText] = useState("[]");

  const loadAll = useCallback(async () => {
    setBusy(true); setError("");
    try {
      const [contentResponse, enquiryResponse] = await Promise.all([fetch("/api/admin/content", { cache: "no-store" }), fetch("/api/admin/enquiries", { cache: "no-store" })]);
      if (contentResponse.status === 401) { window.location.href = "/admin/login"; return; }
      const nextContent = await contentResponse.json();
      if (!contentResponse.ok) throw new Error(nextContent.error || "Could not load content.");
      setContent(nextContent as SiteContent);
      setSettingsForm(nextContent.settings ?? emptyContent.settings);
      setSocialText(JSON.stringify(nextContent.settings?.socialLinks ?? [], null, 2));
      if (enquiryResponse.ok) { const data = await enquiryResponse.json(); setEnquiries(data.enquiries ?? []); }
      else setEnquiries([]);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to load dashboard."); }
    finally { setBusy(false); }
  }, []);

  useEffect(() => { void loadAll(); }, [loadAll]);
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(""), 3200); return () => window.clearTimeout(timer); }, [toast]);

  const newCount = enquiries.filter((item) => item.status === "new").length;
  const portfolioCount = content.products.filter((item) => item.published).length;
  const publishedBrands = content.brands.filter((item) => item.published).length;
  const currentList = useMemo(() => {
    const list = tab === "products" ? content.products : tab === "categories" ? content.categories : tab === "brands" ? content.brands : content.catalogues;
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
  }, [content, query, tab]);

  function startNew(entity: Entity) {
    setForm({ published: false, sortOrder: "99", categoryId: content.categories[0]?.id ?? "", images: "[]", specifications: "[]", socialLinks: "[]" });
    setModal({ entity });
  }
  function startEdit(entity: Entity, record: Product | Category | Brand | Catalogue) {
    const values: Record<string, string | boolean> = { ...(record as unknown as Record<string, string | boolean>) };
    if (entity === "product") {
      values.images = JSON.stringify((record as Product).images ?? [], null, 2);
      values.specifications = JSON.stringify((record as Product).specifications ?? [], null, 2);
    }
    setForm(values);
    setModal({ entity, record: record as Partial<Product & Category & Brand & Catalogue> });
  }
  function updateFormField(name: string, value: string) { setForm((current) => ({ ...current, [name]: value })); }

  async function saveEntity(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!modal) return;
    setBusy(true); setError("");
    const payload: Record<string, unknown> = { ...form };
    if (payload.name && !payload.slug) payload.slug = slug(String(payload.name));
    if (modal.entity === "catalogue") payload.title = payload.name;
    if (modal.entity === "product") {
      try { payload.images = JSON.parse(String(payload.images || "[]")); } catch { setBusy(false); setError("Images must be a valid JSON array."); return; }
      try { payload.specifications = JSON.parse(String(payload.specifications || "[]")); } catch { setBusy(false); setError("Specifications must be a valid JSON array, for example [{\"label\":\"Finish\",\"value\":\"To confirm\"}]."); return; }
    }
    try {
      const response = await fetch("/api/admin/content", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "upsert", entity: modal.entity, record: payload }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save this record.");
      setModal(null); setToast("Content saved."); await loadAll();
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to save content."); setBusy(false); }
  }

  async function deleteEntity(entity: Entity, id: string) {
    if (!window.confirm("Delete this content record? This cannot be undone.")) return;
    setBusy(true);
    try {
      const response = await fetch("/api/admin/content", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "delete", entity, id }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not delete the record.");
      setToast("Record deleted."); await loadAll();
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to delete this record."); setBusy(false); }
  }

  async function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    let socialLinks: BusinessSettings["socialLinks"];
    try { socialLinks = JSON.parse(socialText); if (!Array.isArray(socialLinks)) throw new Error(); }
    catch { setBusy(false); setError("Social links must be a JSON array of {label, url} objects."); return; }
    try {
      const response = await fetch("/api/admin/content", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "settings", settings: { ...settingsForm, socialLinks } }) });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || "Could not save business settings.");
      setToast("Business settings updated."); await loadAll();
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to save settings."); setBusy(false); }
  }

  async function updateStatus(id: string, status: Enquiry["status"]) {
    try {
      const response = await fetch("/api/admin/enquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || "Could not update enquiry.");
      setEnquiries((items) => items.map((item) => item.id === id ? { ...item, status } : item)); setToast("Enquiry status updated.");
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to update status."); }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  const title = nav.find((item) => item.id === tab)?.label ?? "Overview";
  const entityForTab = tab === "products" ? "product" : tab === "categories" ? "category" : tab === "brands" ? "brand" : "catalogue";
  const productName = (id?: string) => content.categories.find((item) => item.id === id)?.name ?? "Unassigned";

  return <div className="admin-shell">
    <aside className={`admin-sidebar${mobileNav ? " admin-sidebar--open" : ""}`}>
      <Link className="admin-brand" href="/"><span className="admin-brand__symbol">K</span><span><b>KREATIONS</b><small>ADMIN STUDIO</small></span></Link>
      <div className="admin-sidebar__label">WORKSPACE</div>
      <nav>{nav.map((item) => { const Icon = item.icon; return <button type="button" key={item.id} className={tab === item.id ? "is-active" : ""} onClick={() => { setTab(item.id); setQuery(""); setMobileNav(false); }}><Icon size={17} /><span>{item.label}</span>{item.id === "enquiries" && newCount > 0 && <i>{newCount}</i>}</button>; })}</nav>
      <div className="admin-sidebar__bottom"><div className="admin-status"><span className="status-dot" /><span><b>Showroom is live</b><small>No e-commerce enabled</small></span></div><button type="button" onClick={logout}><LogOut size={16} />Sign out</button></div>
    </aside>
    <div className="admin-main">
      <header className="admin-topbar"><button className="admin-mobile-menu" type="button" aria-label="Open admin navigation" onClick={() => setMobileNav((value) => !value)}><Menu size={19} /></button><div className="admin-breadcrumb"><span>Admin</span><ChevronRight size={14} /><b>{title}</b></div><div className="admin-topbar__actions"><Link href="/" target="_blank">View showroom <ArrowUpRight size={14} /></Link><span className="admin-user"><i>KH</i> Kreations team</span></div></header>
      <main className="admin-content">
        <div className="admin-pagehead"><div><span className="admin-overline">KREATIONS HARDWARE / ADMINISTRATION</span><h1>{tab === "overview" ? "Good morning." : title}</h1><p>{tab === "overview" ? "A clear view of your digital showroom and incoming business enquiries." : tab === "enquiries" ? "Review and manage product, wholesale and quotation enquiries." : tab === "settings" ? "Maintain verified business information and contact channels." : `Manage verified ${title.toLowerCase()} for the public showroom.`}</p></div>{["products","categories","brands","catalogues"].includes(tab) && <button className="admin-add-button" type="button" onClick={() => startNew(entityForTab)}><Plus size={16} /> Add {tab === "brands" ? "manufacturer" : tab === "catalogues" ? "catalogue" : tab === "categories" ? "category" : "product"}</button>}</div>
        {error && <div className="admin-alert" role="alert">{error}<button type="button" onClick={() => setError("")}><X size={14} /></button></div>}
        {busy && <div className="admin-loading"><LoaderCircle size={18} className="spin" /> Updating dashboard…</div>}

        {tab === "overview" && <section className="admin-overview">
          <div className="admin-stats"><article><span className="admin-stat__icon"><Bell size={17} /></span><small>NEW ENQUIRIES</small><strong>{newCount.toString().padStart(2, "0")}</strong><span>{enquiries.length} total submissions</span></article><article><span className="admin-stat__icon"><Boxes size={17} /></span><small>PUBLISHED PRODUCTS</small><strong>{portfolioCount.toString().padStart(2, "0")}</strong><span>{content.categories.length} verified categories</span></article><article><span className="admin-stat__icon"><BriefcaseBusiness size={17} /></span><small>MANUFACTURERS</small><strong>{publishedBrands.toString().padStart(2, "0")}</strong><span>{content.catalogues.length} catalogue records</span></article></div>
          <div className="admin-overview-grid"><section className="admin-panel-card admin-leads-preview"><div className="admin-panel-card__head"><div><span className="admin-overline">LATEST ACTIVITY</span><h2>Recent enquiries</h2></div><button type="button" onClick={() => setTab("enquiries")}>View all <ArrowUpRight size={14} /></button></div>{enquiries.length ? enquiries.slice(0, 5).map((item) => <article className="admin-lead-row" key={item.id}><span className="admin-lead-avatar">{item.name.slice(0,1).toUpperCase()}</span><div><b>{item.name}</b><small>{item.company || item.type} · {item.product || "General enquiry"}</small></div><span className={`admin-badge admin-badge--${item.status}`}>{item.status}</span></article>) : <div className="admin-empty-small"><span><Users size={20} /></span><b>No enquiries just yet</b><p>When a customer submits the contact or wholesale form, it will appear here.</p></div>}</section>
            <section className="admin-panel-card admin-quick-links"><div className="admin-panel-card__head"><div><span className="admin-overline">QUICK ACTIONS</span><h2>Keep things current</h2></div></div><button type="button" onClick={() => { setTab("products"); startNew("product"); }}><span><Boxes size={16} /> Add a product listing</span><ArrowUpRight size={15} /></button><button type="button" onClick={() => { setTab("catalogues"); startNew("catalogue"); }}><span><FileText size={16} /> Add a verified catalogue</span><ArrowUpRight size={15} /></button><button type="button" onClick={() => setTab("settings")}><span><Settings2 size={16} /> Update contact details</span><ArrowUpRight size={15} /></button><div className="admin-no-commerce"><span className="status-dot" />B2B SHOWROOM · NO CART OR CHECKOUT</div></section></div>
          <section className="admin-panel-card admin-compliance"><div className="admin-compliance__icon"><Check size={19} /></div><div><b>Content is published only when it is verified.</b><p>Upload authentic product images, approved manufacturer information and real catalogue resources. Do not add unconfirmed prices or specifications.</p></div><span className="admin-compliance__docs">See the asset inventory in the project handover docs.</span></section>
        </section>}

        {["products","categories","brands","catalogues"].includes(tab) && <section className="admin-content-table admin-panel-card"><div className="admin-table-toolbar"><label><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}…`} /></label><span>{currentList.length} records <ChevronDown size={14} /></span></div>{currentList.length ? <div className="admin-table-wrap"><table><thead><tr><th>NAME</th><th>{tab === "products" ? "CATEGORY" : tab === "catalogues" ? "MANUFACTURER" : "DETAIL"}</th><th>STATUS</th><th>PUBLIC VISIBILITY</th><th /></tr></thead><tbody>{currentList.map((item) => {
          const entity = entityForTab;
          const record = item as Product & Category & Brand & Catalogue;
          const name = record.name || record.title;
          const detail = tab === "products" ? productName(record.categoryId) : tab === "brands" ? (record.websiteUrl || "Manufacturer record") : tab === "catalogues" ? (content.brands.find((brand) => brand.id === record.brandId)?.name ?? "Unassigned") : record.slug;
          const publicPath = tab === "products" ? `/products/${record.slug}` : tab === "brands" ? `/brands/${record.slug}` : tab === "categories" ? `/products/${record.slug}` : "";
          return <tr key={record.id}><td><span className="admin-item-avatar">{name?.slice(0,1).toUpperCase()}</span><div><b>{name}</b><small>{record.slug || record.id}</small></div></td><td>{detail || "—"}</td><td><span className={`admin-badge ${record.published ? "admin-badge--published" : "admin-badge--draft"}`}>{record.published ? "Published" : "Draft"}</span></td><td>{record.published && publicPath ? <Link href={publicPath} target="_blank">View live <ArrowUpRight size={13} /></Link> : <span>Not public</span>}</td><td className="admin-row-actions"><button aria-label={`Edit ${name}`} type="button" onClick={() => startEdit(entity, item as Product | Category | Brand | Catalogue)}>Edit</button><button aria-label={`Delete ${name}`} type="button" onClick={() => deleteEntity(entity, record.id)}><Trash2 size={14} /></button></td></tr>;
        })}</tbody></table></div> : <div className="admin-empty-small"><span><FileText size={20} /></span><b>No {title.toLowerCase()} added</b><p>Keep the public showroom accurate by adding approved business information.</p><button className="admin-add-button admin-add-button--small" type="button" onClick={() => startNew(entityForTab)}><Plus size={15} /> Add first record</button></div>}</section>}

        {tab === "enquiries" && <section className="admin-enquiries-list">{enquiries.length ? enquiries.map((item) => <article className="admin-enquiry-card" key={item.id}><div className="admin-enquiry-card__top"><div><span className="admin-badge admin-badge--new">{item.type.replace("-", " ")}</span><h2>{item.name}</h2><small>{item.company || "Individual enquiry"} · {dateLabel(item.createdAt)}</small></div><label className="admin-status-select"><span>STATUS</span><select value={item.status} onChange={(event) => void updateStatus(item.id, event.target.value as Enquiry["status"])}><option value="new">New</option><option value="in-progress">In progress</option><option value="responded">Responded</option><option value="closed">Closed</option></select></label></div><div className="admin-enquiry-card__details"><a href={`mailto:${item.email}`}>{item.email}</a><a href={`tel:${item.phone}`}>{item.phone}</a>{item.product && <span>Interest: {item.product}</span>}{item.quantity && <span>Quantity: {item.quantity}</span>}</div><p>{item.message}</p></article>) : <div className="admin-panel-card admin-empty-small"><span><Users size={20} /></span><b>No enquiries received</b><p>Public product and wholesale enquiry forms will be listed here once submitted.</p></div>}</section>}

        {tab === "settings" && <form className="admin-settings-form admin-panel-card" onSubmit={saveSettings}><div className="admin-settings-form__head"><span className="admin-overline">VERIFIED BUSINESS INFORMATION</span><p>Only add details approved for public display. These values power the contact page and footer.</p></div><div className="admin-settings-grid"><label>Brand tagline<input value={settingsForm.tagline} onChange={(event) => setSettingsForm((settings) => ({ ...settings, tagline: event.target.value }))} placeholder="Verified business tagline" /></label><label className="admin-field-full">Homepage introduction<textarea value={settingsForm.homepageIntroduction} onChange={(event) => setSettingsForm((settings) => ({ ...settings, homepageIntroduction: event.target.value }))} rows={2} /></label><label className="admin-field-full">About page introduction<textarea value={settingsForm.aboutIntroduction} onChange={(event) => setSettingsForm((settings) => ({ ...settings, aboutIntroduction: event.target.value }))} rows={3} /></label><label>Legal registered company name<input value={settingsForm.legalName} onChange={(event) => setSettingsForm((settings) => ({ ...settings, legalName: event.target.value }))} placeholder="To be confirmed" /></label><label>Public email<input type="email" value={settingsForm.email} onChange={(event) => setSettingsForm((settings) => ({ ...settings, email: event.target.value }))} placeholder="name@company.com" /></label><label>Business phone<input value={settingsForm.phone} onChange={(event) => setSettingsForm((settings) => ({ ...settings, phone: event.target.value }))} placeholder="Include country code" /></label><label>WhatsApp number<input value={settingsForm.whatsappNumber} onChange={(event) => setSettingsForm((settings) => ({ ...settings, whatsappNumber: event.target.value.replace(/\D/g, "") }))} placeholder="Digits only, with country code" /></label><label className="admin-field-full">Business address<textarea value={settingsForm.address} onChange={(event) => setSettingsForm((settings) => ({ ...settings, address: event.target.value }))} rows={3} placeholder="Verified postal address" /></label><label className="admin-field-full">Social links — JSON array<textarea className="admin-code-input" value={socialText} onChange={(event) => setSocialText(event.target.value)} rows={5} spellCheck={false} /><small>Example: <code>{'[{"label":"Instagram","url":"https://instagram.com/your-account"}]'}</code> — only verified URLs are published.</small></label></div><button type="submit" className="admin-add-button" disabled={busy}><Save size={15} /> Save business settings</button></form>}
      </main>
      <footer className="admin-footer"><span>KREATIONS HARDWARE / PRIVATE ADMINISTRATION</span><span>CONTENT GOVERNANCE · NO E-COMMERCE</span></footer>
    </div>

    {mobileNav && <button className="admin-mobile-scrim" aria-label="Close navigation" type="button" onClick={() => setMobileNav(false)} />}
    {toast && <div className="admin-toast" role="status"><Check size={16} />{toast}<button type="button" onClick={() => setToast("")}><X size={14} /></button></div>}

    {modal && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(null); }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-modal-title"><header><div><span className="admin-overline">CONTENT EDITOR / {modal.entity.toUpperCase()}</span><h2 id="admin-modal-title">{modal.record?.id ? "Edit record" : "Add a record"}</h2></div><button type="button" aria-label="Close editor" onClick={() => setModal(null)}><X size={19} /></button></header><form onSubmit={saveEntity}><div className="admin-modal__fields">{modal.entity === "category" && <>
      <AdminField label="Category name" name="name" value={form.name} onChange={updateFormField} required /><AdminField label="URL slug" name="slug" value={form.slug} onChange={updateFormField} placeholder="generated-from-name" /><AdminField label="Image URL or site path" name="image" value={form.image} onChange={updateFormField} placeholder="/images/category.jpg" /><AdminField label="Sort order" name="sortOrder" value={form.sortOrder} onChange={updateFormField} type="number" /><AdminField label="Category description" name="description" value={form.description} onChange={updateFormField} multiline /><label className="admin-checkbox"><input type="checkbox" checked={Boolean(form.published)} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} /> Publish this verified category</label>
    </>}{modal.entity === "brand" && <>
      <AdminField label="Manufacturer name" name="name" value={form.name} onChange={updateFormField} required /><AdminField label="URL slug" name="slug" value={form.slug} onChange={updateFormField} /><AdminField label="Official website (HTTPS)" name="websiteUrl" value={form.websiteUrl} onChange={updateFormField} placeholder="https://" /><AdminField label="Logo URL (approved asset only)" name="logoUrl" value={form.logoUrl} onChange={updateFormField} placeholder="/images/manufacturers/logo.svg" /><AdminField label="Manufacturer description" name="description" value={form.description} onChange={updateFormField} multiline /><label className="admin-checkbox"><input type="checkbox" checked={Boolean(form.published)} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} /> Publish verified manufacturer listing</label>
    </>}{modal.entity === "product" && <>
      <AdminField label="Product name" name="name" value={form.name} onChange={updateFormField} required /><AdminField label="URL slug" name="slug" value={form.slug} onChange={updateFormField} /><label className="admin-modal-field"><span>Category</span><select name="categoryId" value={text(form.categoryId)} onChange={(event) => setForm((current) => ({ ...current, categoryId: event.target.value }))} required><option value="">Select category</option>{content.categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label className="admin-modal-field"><span>Manufacturer</span><select name="brandId" value={text(form.brandId)} onChange={(event) => setForm((current) => ({ ...current, brandId: event.target.value }))}><option value="">Not specified</option>{content.brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><AdminField label="Short summary" name="summary" value={form.summary} onChange={updateFormField} multiline /><AdminField label="Product description" name="description" value={form.description} onChange={updateFormField} multiline /><AdminField label="Primary image URL or site path" name="image" value={form.image} onChange={updateFormField} placeholder="/images/products/item.jpg" /><AdminField label="Gallery images — JSON array" name="images" value={form.images} onChange={updateFormField} multiline /><AdminField label="Specifications — JSON array" name="specifications" value={form.specifications} onChange={updateFormField} multiline /><label className="admin-checkbox"><input type="checkbox" checked={Boolean(form.published)} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} /> Publish this verified product listing</label>
    </>}{modal.entity === "catalogue" && <>
      <AdminField label="Catalogue title" name="name" value={form.title ?? form.name} onChange={(valueName, value) => setForm((current) => ({ ...current, name: value, title: value }))} required /><AdminField label="PDF URL or site path" name="pdfUrl" value={form.pdfUrl} onChange={updateFormField} placeholder="/assets/catalogues/file.pdf" required /><label className="admin-modal-field"><span>Manufacturer</span><select value={text(form.brandId)} onChange={(event) => setForm((current) => ({ ...current, brandId: event.target.value }))}><option value="">Not specified</option>{content.brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label className="admin-modal-field"><span>Category</span><select value={text(form.categoryId)} onChange={(event) => setForm((current) => ({ ...current, categoryId: event.target.value }))}><option value="">Not specified</option>{content.categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><AdminField label="Revision / publication note" name="revision" value={form.revision} onChange={updateFormField} /><AdminField label="Cover image URL" name="coverUrl" value={form.coverUrl} onChange={updateFormField} /><AdminField label="Verified QR destination (HTTPS)" name="qrDestinationUrl" value={form.qrDestinationUrl} onChange={updateFormField} placeholder="Optional · source must be confirmed" /><AdminField label="Description" name="description" value={form.description} onChange={updateFormField} multiline /><label className="admin-checkbox"><input type="checkbox" checked={Boolean(form.published)} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} /> Publish this verified document</label>
    </>}</div><footer><span>Only publish verified information.</span><button type="button" className="admin-cancel" onClick={() => setModal(null)}>Cancel</button><button type="submit" className="admin-add-button" disabled={busy}><Save size={15} /> Save record</button></footer></form></section></div>}
  </div>;
}

function AdminField({ label, name, value, onChange, placeholder, type = "text", multiline = false, required = false }: { label: string; name: string; value: unknown; onChange: (name: string, value: string) => void; placeholder?: string; type?: string; multiline?: boolean; required?: boolean }) {
  const valueString = typeof value === "string" || typeof value === "number" ? String(value) : "";
  return <label className={`admin-modal-field${multiline ? " admin-modal-field--full" : ""}`}><span>{label}{required && <b> *</b>}</span>{multiline ? <textarea name={name} value={valueString} onChange={(event) => onChange(name, event.target.value)} placeholder={placeholder} rows={3} /> : <input name={name} type={type} value={valueString} onChange={(event) => onChange(name, event.target.value)} placeholder={placeholder} required={required} />}</label>;
}
