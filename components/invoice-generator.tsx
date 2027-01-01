"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  CircleHelp,
  FileText,
  Landmark,
  Plus,
  Printer,
  Trash2,
} from "lucide-react";

type InvoiceItem = { id: number; description: string; quantity: number; unitPrice: number };
type InvoiceData = {
  senderName: string;
  senderAddress: string;
  clientName: string;
  clientAddress: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  taxId: string;
  taxRate: number;
  bankDetails: string;
  items: InvoiceItem[];
};

const initialItems: InvoiceItem[] = [
  { id: 1, description: "Python Backend & SQLite Integration (8 Std.)", quantity: 8, unitPrice: 45 },
  { id: 2, description: "Dashboard deployment & testing", quantity: 1, unitPrice: 180 },
];

const inputDate = (daysFromToday = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const initialData: InvoiceData = {
  senderName: "Yassine IT Solutions",
  senderAddress: "Musterstraße 12\n10115 Berlin, Deutschland",
  clientName: "NordCloud Systems GmbH",
  clientAddress: "Hafenstraße 44\n20457 Hamburg, Deutschland",
  invoiceNumber: "RE-2027-001",
  invoiceDate: inputDate(),
  dueDate: inputDate(14),
  taxId: "DE123456789",
  taxRate: 19,
  bankDetails: "DE89 3704 0044 0532 0130 00 | BIC: COBADEFFXXX",
  items: initialItems,
};

const currency = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
const dateFormat = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
const toGermanDate = (value: string) => value ? dateFormat.format(new Date(`${value}T00:00:00Z`)) : "—";
const htmlEscapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => htmlEscapes[character]);

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  placeholder?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <label className="field" htmlFor={id}>
      <span className="field-label">{label}</span>
      {multiline ? (
        <textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} rows={2} />
      ) : (
        <input id={id} type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function EditorSection({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="editor-section">
      <div className="section-heading">
        <span className="section-number font-mono">{number}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function InvoiceEditor({ data, onChange }: { data: InvoiceData; onChange: (data: InvoiceData) => void }) {
  const update = (key: keyof Omit<InvoiceData, "items">, value: string | number) => onChange({ ...data, [key]: value });
  const updateItem = (id: number, key: keyof Omit<InvoiceItem, "id">, value: string | number) =>
    onChange({ ...data, items: data.items.map((item) => item.id === id ? { ...item, [key]: value } : item) });
  const addItem = () => onChange({ ...data, items: [...data.items, { id: Date.now(), description: "", quantity: 1, unitPrice: 0 }] });
  const removeItem = (id: number) => onChange({ ...data, items: data.items.filter((item) => item.id !== id) });

  return (
    <div className="editor">
      <EditorSection number="01" title="People & addresses">
        <div className="form-grid">
          <Field label="Your business" value={data.senderName} onChange={(value) => update("senderName", value)} />
          <Field label="Sender address" value={data.senderAddress} onChange={(value) => update("senderAddress", value)} multiline />
          <Field label="Client / recipient" value={data.clientName} onChange={(value) => update("clientName", value)} />
          <Field label="Client address" value={data.clientAddress} onChange={(value) => update("clientAddress", value)} multiline />
        </div>
      </EditorSection>

      <EditorSection number="02" title="Invoice details">
        <div className="form-grid form-grid-two">
          <Field label="Invoice number" value={data.invoiceNumber} onChange={(value) => update("invoiceNumber", value)} />
          <Field label="Tax ID / VAT ID" value={data.taxId} onChange={(value) => update("taxId", value)} />
          <Field label="Invoice date" value={data.invoiceDate} onChange={(value) => update("invoiceDate", value)} type="date" />
          <Field label="Payment due" value={data.dueDate} onChange={(value) => update("dueDate", value)} type="date" />
        </div>
        <label className="field tax-select" htmlFor="tax-rate">
          <span className="field-label">German VAT rate (MwSt.)</span>
          <select id="tax-rate" value={data.taxRate} onChange={(event) => update("taxRate", Number(event.target.value))}>
            <option value={19}>19% — Standard rate</option>
            <option value={7}>7% — Reduced rate</option>
            <option value={0}>0% — Kleinunternehmer (§ 19 UStG)</option>
          </select>
        </label>
      </EditorSection>

      <EditorSection number="03" title="Services & items">
        <div className="items-editor">
          <div className="item-head"><span>Description</span><span>Qty</span><span>Unit price</span><span /></div>
          {data.items.map((item, index) => (
            <div className="item-row" key={item.id}>
              <label className="sr-only" htmlFor={`item-description-${item.id}`}>Item {index + 1} description</label>
              <input id={`item-description-${item.id}`} value={item.description} onChange={(event) => updateItem(item.id, "description", event.target.value)} placeholder="Service or item" />
              <label className="sr-only" htmlFor={`item-quantity-${item.id}`}>Item {index + 1} quantity</label>
              <input id={`item-quantity-${item.id}`} aria-label={`Item ${index + 1} quantity`} type="number" min="1" step="1" value={item.quantity} onChange={(event) => updateItem(item.id, "quantity", Math.max(1, Number(event.target.value) || 1))} />
              <label className="sr-only" htmlFor={`item-price-${item.id}`}>Item {index + 1} unit price in euros</label>
              <div className="price-input"><span>€</span><input id={`item-price-${item.id}`} aria-label={`Item ${index + 1} unit price in euros`} type="number" min="0" step="0.01" value={item.unitPrice} onChange={(event) => updateItem(item.id, "unitPrice", Math.max(0, Number(event.target.value) || 0))} /></div>
              <button className="icon-button remove-item" type="button" aria-label={`Remove ${item.description || `item ${index + 1}`}`} onClick={() => removeItem(item.id)}><Trash2 aria-hidden="true" /></button>
            </div>
          ))}
          <button className="add-item" type="button" onClick={addItem}><Plus aria-hidden="true" /> Add a line item</button>
        </div>
      </EditorSection>

      <EditorSection number="04" title="Payment details">
        <Field label="Bank / IBAN details" value={data.bankDetails} onChange={(value) => update("bankDetails", value)} />
      </EditorSection>
    </div>
  );
}

function InvoicePreview({ data }: { data: InvoiceData }) {
  const totals = useMemo(() => {
    const net = Math.round(data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 100) / 100;
    const tax = Math.round(net * data.taxRate) / 100;
    return { net, tax, gross: net + tax };
  }, [data.items, data.taxRate]);

  return (
    <article className="invoice-paper" aria-label="Live invoice preview">
      <div className="invoice-topline"><span>RECHNUNG</span><span>{data.invoiceNumber || "—"}</span></div>
      <div className="paper-parties">
        <div><span className="paper-label">VON</span><strong>{data.senderName || "Your business"}</strong><p>{data.senderAddress || "Sender address"}</p></div>
        <div><span className="paper-label">RECHNUNG AN</span><strong>{data.clientName || "Client name"}</strong><p>{data.clientAddress || "Client address"}</p></div>
      </div>
      <div className="paper-meta">
        <div><span>Rechnungsnummer</span><strong>{data.invoiceNumber || "—"}</strong></div>
        <div><span>Rechnungsdatum</span><strong>{data.invoiceDate ? toGermanDate(data.invoiceDate) : "—"}</strong></div>
        <div><span>Zahlungsziel</span><strong>{data.dueDate ? toGermanDate(data.dueDate) : "—"}</strong></div>
        <div><span>Steuernummer</span><strong>{data.taxId || "—"}</strong></div>
      </div>
      <div className="paper-items" role="table" aria-label="Invoice line items">
        <div className="paper-row paper-table-head" role="row"><span>LEISTUNG</span><span>MENGE</span><span>EINZELPREIS</span><span>BETRAG</span></div>
        {data.items.length ? data.items.map((item) => (
          <div className="paper-row" role="row" key={item.id}>
            <span>{item.description || "Position"}</span><span>{item.quantity}</span><span>{currency.format(item.unitPrice)}</span><strong>{currency.format(item.quantity * item.unitPrice)}</strong>
          </div>
        )) : <p className="paper-empty">Add a line item to begin your invoice.</p>}
      </div>
      <div className="paper-totals">
        <div><span>Nettobetrag</span><strong>{currency.format(totals.net)}</strong></div>
        <div><span>MwSt. ({data.taxRate}%)</span><strong>{currency.format(totals.tax)}</strong></div>
        <div className="paper-grand-total"><span>Gesamtbetrag</span><strong>{currency.format(totals.gross)}</strong></div>
      </div>
      {data.taxRate === 0 && <p className="paper-tax-note">Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).</p>}
      <footer className="paper-footer"><div><span className="paper-label">BANKVERBINDUNG</span><p>{data.bankDetails || "—"}</p></div><div><strong>Vielen Dank für Ihren Auftrag.</strong><p>Bitte geben Sie die Rechnungsnummer bei der Überweisung an.</p></div></footer>
    </article>
  );
}

function createPrintableHtml(data: InvoiceData) {
  const totals = {
    net: Math.round(data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 100) / 100,
  };
  const tax = Math.round(totals.net * data.taxRate) / 100;
  const money = (value: number) => currency.format(value);
  const rows = data.items.map((item, index) => `<tr><td>${index + 1}</td><td>${escapeHtml(item.description)}</td><td>${item.quantity}</td><td>${money(item.unitPrice)}</td><td>${money(item.quantity * item.unitPrice)}</td></tr>`).join("");
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rechnung ${escapeHtml(data.invoiceNumber)}</title><style>
    *{box-sizing:border-box}body{margin:0;padding:32px;background:#f4f5f4;color:#202729;font:14px/1.55 Arial,sans-serif}.invoice{max-width:800px;margin:auto;padding:48px;background:#fff;border:1px solid #e2e6e5}.top{display:flex;justify-content:space-between;border-bottom:2px solid #202729;padding-bottom:18px}.top h1{margin:0;font-size:24px;letter-spacing:.14em}.parties,.meta{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin:30px 0}.label{display:block;margin-bottom:7px;color:#71807f;font-size:10px;letter-spacing:.12em}.parties p{white-space:pre-line;color:#596362}.meta{grid-template-columns:repeat(4,1fr);padding:18px 0;border-block:1px solid #e2e6e5}.meta span{display:block;color:#71807f;font-size:11px}.items{width:100%;border-collapse:collapse}.items th,.items td{padding:12px 8px;text-align:left;border-bottom:1px solid #e2e6e5}.items th{font-size:10px;color:#71807f;letter-spacing:.08em}.items td:nth-child(n+3),.items th:nth-child(n+3){text-align:right}.totals{width:min(320px,100%);margin:24px 0 0 auto}.totals div{display:flex;justify-content:space-between;padding:7px 0}.totals .grand{border-top:2px solid #202729;margin-top:7px;padding-top:13px;font-size:17px;font-weight:bold}.note{color:#596362;margin-top:18px}.footer{display:flex;justify-content:space-between;gap:20px;margin-top:42px;padding-top:18px;border-top:1px solid #e2e6e5;color:#596362;font-size:12px}.footer p{margin:4px 0}.footer>div:last-child{text-align:right}@media(max-width:600px){body{padding:0}.invoice{padding:24px 18px;border:0}.parties,.meta{grid-template-columns:1fr 1fr;gap:18px}.items{font-size:11px}.items th,.items td{padding:8px 4px}.footer{flex-direction:column}.footer>div:last-child{text-align:left}}@media print{body{padding:0;background:#fff}.invoice{border:0;padding:0;max-width:none}}
    </style></head><body><main class="invoice"><div class="top"><div><strong>${escapeHtml(data.senderName)}</strong><p>${escapeHtml(data.senderAddress).replace(/\n/g,"<br>")}</p></div><div style="text-align:right"><h1>RECHNUNG</h1><span>${escapeHtml(data.invoiceNumber)}</span></div></div><div class="parties"><div><span class="label">RECHNUNG AN</span><strong>${escapeHtml(data.clientName)}</strong><p>${escapeHtml(data.clientAddress).replace(/\n/g,"<br>")}</p></div><div><span class="label">ZAHLUNGSINFORMATION</span><strong>${escapeHtml(data.bankDetails)}</strong></div></div><div class="meta"><div><span>Rechnungsnummer</span>${escapeHtml(data.invoiceNumber)}</div><div><span>Rechnungsdatum</span>${toGermanDate(data.invoiceDate)}</div><div><span>Zahlungsziel</span>${toGermanDate(data.dueDate)}</div><div><span>Steuernummer</span>${escapeHtml(data.taxId)}</div></div><table class="items"><thead><tr><th>Leistung</th><th>Menge</th><th>Einzelpreis</th><th>Betrag</th></tr></thead><tbody>${rows || `<tr><td colspan="4">Keine Positionen vorhanden</td></tr>`}</tbody></table><div class="totals"><div><span>Nettobetrag</span><strong>${money(totals.net)}</strong></div><div><span>MwSt. (${data.taxRate}%)</span><strong>${money(tax)}</strong></div><div class="grand"><span>Gesamtbetrag</span><strong>${money(totals.net + tax)}</strong></div></div>${data.taxRate === 0 ? `<p class="note">Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).</p>` : ""}<div class="footer"><div><span class="label">BANKVERBINDUNG</span><p>${escapeHtml(data.bankDetails)}</p></div><div><strong>Vielen Dank für Ihren Auftrag.</strong><p>Bitte geben Sie die Rechnungsnummer bei der Überweisung an.</p></div></div></main></body></html>`;
}

export function InvoiceGenerator() {
  const [data, setData] = useState(initialData);
  const totals = useMemo(() => {
    const net = Math.round(data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 100) / 100;
    const tax = Math.round(net * data.taxRate) / 100;
    return { net, tax, gross: net + tax };
  }, [data.items, data.taxRate]);

  const downloadInvoice = () => {
    const file = new Blob([createPrintableHtml(data)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Rechnung_${data.invoiceNumber || "Entwurf"}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="app-shell font-sans">
      <header className="topbar">
        <a className="brand" href="#main" aria-label="Rechnung home"><span className="brand-mark"><FileText aria-hidden="true" /></span><span>rechnung<span className="brand-dot">.</span></span></a>
        <div className="topbar-right"><span className="autosave"><Check aria-hidden="true" /> Live preview</span><a className="help-link" href="https://www.gesetze-im-internet.de/ustg_1980/" target="_blank" rel="noreferrer" aria-label="Open the official German VAT law"><CircleHelp aria-hidden="true" /><span>VAT guidance</span></a></div>
      </header>
      <section className="intro" id="main">
        <div className="eyebrow"><span /> INVOICE WORKSPACE</div>
        <h1>A clearer way to<br className="desktop-break" /> send your <em className="font-serif">invoice.</em></h1>
        <p>Create a professional German invoice with the right VAT, ready to print or send.</p>
      </section>
      <div className="workspace-heading"><div><span className="workspace-kicker">YOUR DOCUMENT</span><h2>New invoice</h2></div><div className="draft-pill"><span /> Draft</div></div>
      <div className="workspace-grid">
        <section className="editor-panel" aria-label="Invoice information">
          <InvoiceEditor data={data} onChange={setData} />
        </section>
        <aside className="preview-panel" aria-label="Invoice summary and preview">
          <div className="preview-heading"><div><span className="workspace-kicker">LIVE PREVIEW</span><h2>Invoice at a glance</h2></div><button className="print-button" type="button" onClick={() => window.print()} aria-label="Print invoice"><Printer aria-hidden="true" /></button></div>
          <div className="totals-strip" aria-live="polite">
            <div><span>NET</span><strong>{currency.format(totals.net)}</strong></div><div><span>VAT · {data.taxRate}%</span><strong>{currency.format(totals.tax)}</strong></div><div><span>TOTAL</span><strong>{currency.format(totals.gross)}</strong></div>
          </div>
          <InvoicePreview data={data} />
          <button className="download-button" type="button" onClick={downloadInvoice}><ArrowDownToLine aria-hidden="true" /> Download invoice <ArrowUpRight className="download-arrow" aria-hidden="true" /></button>
          <p className="print-hint"><Printer aria-hidden="true" /> HTML file opens in any browser. Print to save as PDF.</p>
        </aside>
      </div>
      <footer className="app-footer"><span><Building2 aria-hidden="true" /> Built for German business</span><span><Landmark aria-hidden="true" /> VAT calculated live</span><span><CalendarDays aria-hidden="true" /> Dates in DD.MM.YYYY</span></footer>
      <button className="mobile-download" type="button" onClick={downloadInvoice}><ArrowDownToLine aria-hidden="true" /> Download invoice</button>
    </main>
  );
}
