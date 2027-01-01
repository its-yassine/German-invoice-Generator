"use client";

import { useEffect, useMemo, useState } from "react";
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
import { LANGUAGE_COOKIE, type Language } from "@/lib/language";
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

type Copy = {
  pageTitle: string;
  languageLabel: string;
  switchToEnglish: string;
  switchToGerman: string;
  homeLabel: string;
  autosave: string;
  vatGuidance: string;
  vatGuidanceAria: string;
  eyebrow: string;
  heroLineOne: string;
  heroLineTwoPrefix: string;
  heroEmphasis: string;
  heroLineTwoSuffix: string;
  heroDescription: string;
  yourDocument: string;
  newInvoice: string;
  draft: string;
  editorAria: string;
  previewAria: string;
  sections: { people: string; details: string; items: string; payment: string };
  fields: {
    business: string;
    senderAddress: string;
    client: string;
    clientAddress: string;
    invoiceNumber: string;
    taxId: string;
    invoiceDate: string;
    dueDate: string;
    vatRate: string;
    bank: string;
  };
  vatOptions: { standard: string; reduced: string; zero: string };
  items: {
    description: string;
    quantity: string;
    unitPrice: string;
    placeholder: string;
    add: string;
    descriptionAria: (index: number) => string;
    quantityAria: (index: number) => string;
    priceAria: (index: number) => string;
    removeAria: (index: number, description: string) => string;
  };
  preview: {
    aria: string;
    itemsAria: string;
    title: string;
    from: string;
    billTo: string;
    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    taxId: string;
    itemName: string;
    itemQuantity: string;
    itemUnitPrice: string;
    itemAmount: string;
    itemFallback: string;
    emptyItems: string;
    net: string;
    vat: string;
    gross: string;
    taxNote: string;
    bank: string;
    thanks: string;
    paymentNote: string;
    businessFallback: string;
    senderAddressFallback: string;
    clientFallback: string;
    clientAddressFallback: string;
  };
  summary: {
    kicker: string;
    heading: string;
    print: string;
    net: string;
    vatLabel: (rate: number) => string;
    total: string;
  };
  download: string;
  printHint: string;
  footer: { business: string; vat: string; dates: string };
  filePrefix: string;
};

const copyByLanguage: Record<Language, Copy> = {
  en: {
    pageTitle: "Rechnung — German Invoice Generator",
    languageLabel: "Language",
    switchToEnglish: "Switch to English",
    switchToGerman: "Switch to German",
    homeLabel: "Rechnung home",
    autosave: "Live preview",
    vatGuidance: "VAT guidance",
    vatGuidanceAria: "Open the official German VAT law",
    eyebrow: "INVOICE WORKSPACE",
    heroLineOne: "A clearer way to",
    heroLineTwoPrefix: "send your",
    heroEmphasis: "invoice.",
    heroLineTwoSuffix: "",
    heroDescription: "Create a professional German invoice with the right VAT, ready to print or send.",
    yourDocument: "YOUR DOCUMENT",
    newInvoice: "New invoice",
    draft: "Draft",
    editorAria: "Invoice information",
    previewAria: "Invoice summary and preview",
    sections: {
      people: "People & addresses",
      details: "Invoice details",
      items: "Services & items",
      payment: "Payment details",
    },
    fields: {
      business: "Your business",
      senderAddress: "Sender address",
      client: "Client / recipient",
      clientAddress: "Client address",
      invoiceNumber: "Invoice number",
      taxId: "Tax ID / VAT ID",
      invoiceDate: "Invoice date",
      dueDate: "Payment due",
      vatRate: "German VAT rate (MwSt.)",
      bank: "Bank / IBAN details",
    },
    vatOptions: {
      standard: "19% — Standard rate",
      reduced: "7% — Reduced rate",
      zero: "0% — Kleinunternehmer (§ 19 UStG)",
    },
    items: {
      description: "Description",
      quantity: "Qty",
      unitPrice: "Unit price",
      placeholder: "Service or item",
      add: "Add a line item",
      descriptionAria: (index) => `Item ${index} description`,
      quantityAria: (index) => `Item ${index} quantity`,
      priceAria: (index) => `Item ${index} unit price in euros`,
      removeAria: (index, description) => `Remove ${description || `item ${index}`}`,
    },
    preview: {
      aria: "Live invoice preview",
      itemsAria: "Invoice line items",
      title: "INVOICE",
      from: "FROM",
      billTo: "BILL TO",
      invoiceNumber: "Invoice number",
      invoiceDate: "Invoice date",
      dueDate: "Payment due",
      taxId: "Tax ID / VAT ID",
      itemName: "DESCRIPTION",
      itemQuantity: "QTY",
      itemUnitPrice: "UNIT PRICE",
      itemAmount: "AMOUNT",
      itemFallback: "Item",
      emptyItems: "Add a line item to begin your invoice.",
      net: "Net amount",
      vat: "VAT",
      gross: "Total",
      taxNote: "No VAT is charged under § 19 UStG (small business regulation).",
      bank: "BANK DETAILS",
      thanks: "Thank you for your business.",
      paymentNote: "Please include the invoice number with your bank transfer.",
      businessFallback: "Your business",
      senderAddressFallback: "Sender address",
      clientFallback: "Client name",
      clientAddressFallback: "Client address",
    },
    summary: {
      kicker: "LIVE PREVIEW",
      heading: "Invoice at a glance",
      print: "Print invoice",
      net: "NET",
      vatLabel: (rate) => `VAT · ${rate}%`,
      total: "TOTAL",
    },
    download: "Download invoice",
    printHint: "HTML file opens in any browser. Print to save as PDF.",
    footer: {
      business: "Built for German business",
      vat: "VAT calculated live",
      dates: "Dates in DD.MM.YYYY",
    },
    filePrefix: "Invoice",
  },
  de: {
    pageTitle: "Rechnung — Deutscher Rechnungsgenerator",
    languageLabel: "Sprache",
    switchToEnglish: "Auf Englisch umschalten",
    switchToGerman: "Auf Deutsch umschalten",
    homeLabel: "Rechnung Startseite",
    autosave: "Live-Vorschau",
    vatGuidance: "MwSt.-Hinweise",
    vatGuidanceAria: "Offizielles deutsches Umsatzsteuergesetz öffnen",
    eyebrow: "RECHNUNGSBEREICH",
    heroLineOne: "Eine klarere Art,",
    heroLineTwoPrefix: "Ihre",
    heroEmphasis: "Rechnung",
    heroLineTwoSuffix: " zu versenden.",
    heroDescription: "Erstellen Sie eine professionelle deutsche Rechnung mit der richtigen MwSt. – bereit zum Drucken oder Versenden.",
    yourDocument: "IHR DOKUMENT",
    newInvoice: "Neue Rechnung",
    draft: "Entwurf",
    editorAria: "Rechnungsangaben",
    previewAria: "Rechnungsübersicht und Vorschau",
    sections: {
      people: "Personen & Adressen",
      details: "Rechnungsdetails",
      items: "Leistungen & Positionen",
      payment: "Zahlungsdetails",
    },
    fields: {
      business: "Ihr Unternehmen",
      senderAddress: "Absenderadresse",
      client: "Kunde / Empfänger",
      clientAddress: "Kundenadresse",
      invoiceNumber: "Rechnungsnummer",
      taxId: "Steuer-ID / USt-IdNr.",
      invoiceDate: "Rechnungsdatum",
      dueDate: "Zahlungsziel",
      vatRate: "Deutscher MwSt.-Satz",
      bank: "Bank- / IBAN-Angaben",
    },
    vatOptions: {
      standard: "19% — Regelsatz",
      reduced: "7% — Ermäßigter Satz",
      zero: "0% — Kleinunternehmer (§ 19 UStG)",
    },
    items: {
      description: "Beschreibung",
      quantity: "Menge",
      unitPrice: "Einzelpreis",
      placeholder: "Leistung oder Artikel",
      add: "Position hinzufügen",
      descriptionAria: (index) => `Beschreibung Position ${index}`,
      quantityAria: (index) => `Menge Position ${index}`,
      priceAria: (index) => `Einzelpreis in Euro für Position ${index}`,
      removeAria: (index, description) => `${description || `Position ${index}`} entfernen`,
    },
    preview: {
      aria: "Live-Rechnungsvorschau",
      itemsAria: "Rechnungspositionen",
      title: "RECHNUNG",
      from: "VON",
      billTo: "RECHNUNG AN",
      invoiceNumber: "Rechnungsnummer",
      invoiceDate: "Rechnungsdatum",
      dueDate: "Zahlungsziel",
      taxId: "Steuer-ID / USt-IdNr.",
      itemName: "LEISTUNG",
      itemQuantity: "MENGE",
      itemUnitPrice: "EINZELPREIS",
      itemAmount: "BETRAG",
      itemFallback: "Position",
      emptyItems: "Fügen Sie eine Position hinzu, um Ihre Rechnung zu beginnen.",
      net: "Nettobetrag",
      vat: "MwSt.",
      gross: "Gesamtbetrag",
      taxNote: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet (Kleinunternehmerregelung).",
      bank: "BANKVERBINDUNG",
      thanks: "Vielen Dank für Ihren Auftrag.",
      paymentNote: "Bitte geben Sie die Rechnungsnummer bei der Überweisung an.",
      businessFallback: "Ihr Unternehmen",
      senderAddressFallback: "Absenderadresse",
      clientFallback: "Kundenname",
      clientAddressFallback: "Kundenadresse",
    },
    summary: {
      kicker: "LIVE-VORSCHAU",
      heading: "Rechnung auf einen Blick",
      print: "Rechnung drucken",
      net: "NETTO",
      vatLabel: (rate) => `MwSt. · ${rate}%`,
      total: "GESAMT",
    },
    download: "Rechnung herunterladen",
    printHint: "Die HTML-Datei öffnet sich in jedem Browser. Zum Speichern als PDF drucken.",
    footer: {
      business: "Für deutsche Unternehmen gemacht",
      vat: "MwSt. in Echtzeit berechnet",
      dates: "Datumsformat TT.MM.JJJJ",
    },
    filePrefix: "Rechnung",
  },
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
  id,
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  placeholder?: string;
}) {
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

function InvoiceEditor({ data, onChange, copy }: { data: InvoiceData; onChange: (data: InvoiceData) => void; copy: Copy }) {
  const update = (key: keyof Omit<InvoiceData, "items">, value: string | number) => onChange({ ...data, [key]: value });
  const updateItem = (id: number, key: keyof Omit<InvoiceItem, "id">, value: string | number) =>
    onChange({ ...data, items: data.items.map((item) => item.id === id ? { ...item, [key]: value } : item) });
  const addItem = () => onChange({ ...data, items: [...data.items, { id: Date.now(), description: "", quantity: 1, unitPrice: 0 }] });
  const removeItem = (id: number) => onChange({ ...data, items: data.items.filter((item) => item.id !== id) });

  return (
    <div className="editor">
      <EditorSection number="01" title={copy.sections.people}>
        <div className="form-grid">
          <Field id="sender-name" label={copy.fields.business} value={data.senderName} onChange={(value) => update("senderName", value)} />
          <Field id="sender-address" label={copy.fields.senderAddress} value={data.senderAddress} onChange={(value) => update("senderAddress", value)} multiline />
          <Field id="client-name" label={copy.fields.client} value={data.clientName} onChange={(value) => update("clientName", value)} />
          <Field id="client-address" label={copy.fields.clientAddress} value={data.clientAddress} onChange={(value) => update("clientAddress", value)} multiline />
        </div>
      </EditorSection>

      <EditorSection number="02" title={copy.sections.details}>
        <div className="form-grid form-grid-two">
          <Field id="invoice-number" label={copy.fields.invoiceNumber} value={data.invoiceNumber} onChange={(value) => update("invoiceNumber", value)} />
          <Field id="tax-id" label={copy.fields.taxId} value={data.taxId} onChange={(value) => update("taxId", value)} />
          <Field id="invoice-date" label={copy.fields.invoiceDate} value={data.invoiceDate} onChange={(value) => update("invoiceDate", value)} type="date" />
          <Field id="due-date" label={copy.fields.dueDate} value={data.dueDate} onChange={(value) => update("dueDate", value)} type="date" />
        </div>
        <label className="field tax-select" htmlFor="tax-rate">
          <span className="field-label">{copy.fields.vatRate}</span>
          <select id="tax-rate" value={data.taxRate} onChange={(event) => update("taxRate", Number(event.target.value))}>
            <option value={19}>{copy.vatOptions.standard}</option>
            <option value={7}>{copy.vatOptions.reduced}</option>
            <option value={0}>{copy.vatOptions.zero}</option>
          </select>
        </label>
      </EditorSection>

      <EditorSection number="03" title={copy.sections.items}>
        <div className="items-editor">
          <div className="item-head"><span>{copy.items.description}</span><span>{copy.items.quantity}</span><span>{copy.items.unitPrice}</span><span /></div>
          {data.items.map((item, index) => (
            <div className="item-row" key={item.id}>
              <label className="sr-only" htmlFor={`item-description-${item.id}`}>{copy.items.descriptionAria(index + 1)}</label>
              <input id={`item-description-${item.id}`} value={item.description} onChange={(event) => updateItem(item.id, "description", event.target.value)} placeholder={copy.items.placeholder} />
              <label className="sr-only" htmlFor={`item-quantity-${item.id}`}>{copy.items.quantityAria(index + 1)}</label>
              <input id={`item-quantity-${item.id}`} type="number" min="1" step="1" value={item.quantity} onChange={(event) => updateItem(item.id, "quantity", Math.max(1, Number(event.target.value) || 1))} />
              <label className="sr-only" htmlFor={`item-price-${item.id}`}>{copy.items.priceAria(index + 1)}</label>
              <div className="price-input"><span>€</span><input id={`item-price-${item.id}`} type="number" min="0" step="0.01" value={item.unitPrice} onChange={(event) => updateItem(item.id, "unitPrice", Math.max(0, Number(event.target.value) || 0))} /></div>
              <button className="icon-button remove-item" type="button" aria-label={copy.items.removeAria(index + 1, item.description)} onClick={() => removeItem(item.id)}><Trash2 aria-hidden="true" /></button>
            </div>
          ))}
          <button className="add-item" type="button" onClick={addItem}><Plus aria-hidden="true" /> {copy.items.add}</button>
        </div>
      </EditorSection>

      <EditorSection number="04" title={copy.sections.payment}>
        <Field id="bank-details" label={copy.fields.bank} value={data.bankDetails} onChange={(value) => update("bankDetails", value)} />
      </EditorSection>
    </div>
  );
}

function InvoicePreview({ data, copy }: { data: InvoiceData; copy: Copy }) {
  const totals = useMemo(() => {
    const net = Math.round(data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 100) / 100;
    const tax = Math.round(net * data.taxRate) / 100;
    return { net, tax, gross: net + tax };
  }, [data.items, data.taxRate]);
  const p = copy.preview;

  return (
    <article className="invoice-paper" aria-label={p.aria}>
      <div className="invoice-topline"><span>{p.title}</span><span>{data.invoiceNumber || "—"}</span></div>
      <div className="paper-parties">
        <div><span className="paper-label">{p.from}</span><strong>{data.senderName || p.businessFallback}</strong><p>{data.senderAddress || p.senderAddressFallback}</p></div>
        <div><span className="paper-label">{p.billTo}</span><strong>{data.clientName || p.clientFallback}</strong><p>{data.clientAddress || p.clientAddressFallback}</p></div>
      </div>
      <div className="paper-meta">
        <div><span>{p.invoiceNumber}</span><strong>{data.invoiceNumber || "—"}</strong></div>
        <div><span>{p.invoiceDate}</span><strong>{data.invoiceDate ? toGermanDate(data.invoiceDate) : "—"}</strong></div>
        <div><span>{p.dueDate}</span><strong>{data.dueDate ? toGermanDate(data.dueDate) : "—"}</strong></div>
        <div><span>{p.taxId}</span><strong>{data.taxId || "—"}</strong></div>
      </div>
      <div className="paper-items" role="table" aria-label={p.itemsAria}>
        <div className="paper-row paper-table-head" role="row"><span>{p.itemName}</span><span>{p.itemQuantity}</span><span>{p.itemUnitPrice}</span><span>{p.itemAmount}</span></div>
        {data.items.length ? data.items.map((item) => (
          <div className="paper-row" role="row" key={item.id}>
            <span>{item.description || p.itemFallback}</span><span>{item.quantity}</span><span>{currency.format(item.unitPrice)}</span><strong>{currency.format(item.quantity * item.unitPrice)}</strong>
          </div>
        )) : <p className="paper-empty">{p.emptyItems}</p>}
      </div>
      <div className="paper-totals">
        <div><span>{p.net}</span><strong>{currency.format(totals.net)}</strong></div>
        <div><span>{p.vat} ({data.taxRate}%)</span><strong>{currency.format(totals.tax)}</strong></div>
        <div className="paper-grand-total"><span>{p.gross}</span><strong>{currency.format(totals.gross)}</strong></div>
      </div>
      {data.taxRate === 0 && <p className="paper-tax-note">{p.taxNote}</p>}
      <footer className="paper-footer"><div><span className="paper-label">{p.bank}</span><p>{data.bankDetails || "—"}</p></div><div><strong>{p.thanks}</strong><p>{p.paymentNote}</p></div></footer>
    </article>
  );
}

function createPrintableHtml(data: InvoiceData, language: Language, copy: Copy) {
  const p = copy.preview;
  const totals = {
    net: Math.round(data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 100) / 100,
  };
  const tax = Math.round(totals.net * data.taxRate) / 100;
  const money = (value: number) => currency.format(value);
  const rows = data.items.map((item) => `<tr><td>${escapeHtml(item.description || p.itemFallback)}</td><td>${item.quantity}</td><td>${money(item.unitPrice)}</td><td>${money(item.quantity * item.unitPrice)}</td></tr>`).join("");
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(p.title)} ${escapeHtml(data.invoiceNumber)}</title><style>
    *{box-sizing:border-box}body{margin:0;padding:32px;background:#f9fbfa;color:#1e2827;font:14px/1.55 Arial,sans-serif}.invoice{max-width:800px;margin:auto;padding:48px;background:#fff;border:1px solid #e2e8e5}.top{display:flex;justify-content:space-between;border-bottom:2px solid #1e2827;padding-bottom:18px}.top h1{margin:0;font-size:24px;letter-spacing:.14em}.parties,.meta{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin:30px 0}.label{display:block;margin-bottom:7px;color:#5f6f6c;font-size:10px;letter-spacing:.12em}.parties p{white-space:pre-line;color:#414f4c}.meta{grid-template-columns:repeat(4,1fr);padding:18px 0;border-block:1px solid #e2e8e5}.meta span{display:block;color:#5f6f6c;font-size:11px}.items{width:100%;border-collapse:collapse}.items th,.items td{padding:12px 8px;text-align:left;border-bottom:1px solid #e2e8e5}.items th{font-size:10px;color:#5f6f6c;letter-spacing:.08em}.items td:nth-child(n+2),.items th:nth-child(n+2){text-align:right}.totals{width:min(320px,100%);margin:24px 0 0 auto}.totals div{display:flex;justify-content:space-between;padding:7px 0}.totals .grand{border-top:2px solid #1e2827;margin-top:7px;padding-top:13px;font-size:17px;font-weight:bold}.note{color:#414f4c;margin-top:18px}.footer{display:flex;justify-content:space-between;gap:20px;margin-top:42px;padding-top:18px;border-top:1px solid #e2e8e5;color:#414f4c;font-size:12px}.footer p{margin:4px 0}.footer>div:last-child{text-align:right}@media(max-width:600px){body{padding:0}.invoice{padding:24px 18px;border:0}.parties,.meta{grid-template-columns:1fr 1fr;gap:18px}.items{font-size:11px}.items th,.items td{padding:8px 4px}.footer{flex-direction:column}.footer>div:last-child{text-align:left}}@media print{body{padding:0;background:#fff}.invoice{border:0;padding:0;max-width:none}}
    </style></head><body><main class="invoice"><div class="top"><div><strong>${escapeHtml(data.senderName)}</strong><p>${escapeHtml(data.senderAddress).replace(/\n/g, "<br>")}</p></div><div style="text-align:right"><h1>${p.title}</h1><span>${escapeHtml(data.invoiceNumber)}</span></div></div><div class="parties"><div><span class="label">${p.billTo}</span><strong>${escapeHtml(data.clientName)}</strong><p>${escapeHtml(data.clientAddress).replace(/\n/g, "<br>")}</p></div><div><span class="label">${p.bank}</span><strong>${escapeHtml(data.bankDetails)}</strong></div></div><div class="meta"><div><span>${p.invoiceNumber}</span>${escapeHtml(data.invoiceNumber)}</div><div><span>${p.invoiceDate}</span>${toGermanDate(data.invoiceDate)}</div><div><span>${p.dueDate}</span>${toGermanDate(data.dueDate)}</div><div><span>${p.taxId}</span>${escapeHtml(data.taxId)}</div></div><table class="items"><thead><tr><th>${p.itemName}</th><th>${p.itemQuantity}</th><th>${p.itemUnitPrice}</th><th>${p.itemAmount}</th></tr></thead><tbody>${rows || `<tr><td colspan="4">${escapeHtml(p.emptyItems)}</td></tr>`}</tbody></table><div class="totals"><div><span>${p.net}</span><strong>${money(totals.net)}</strong></div><div><span>${p.vat} (${data.taxRate}%)</span><strong>${money(tax)}</strong></div><div class="grand"><span>${p.gross}</span><strong>${money(totals.net + tax)}</strong></div></div>${data.taxRate === 0 ? `<p class="note">${escapeHtml(p.taxNote)}</p>` : ""}<div class="footer"><div><span class="label">${p.bank}</span><p>${escapeHtml(data.bankDetails)}</p></div><div><strong>${p.thanks}</strong><p>${p.paymentNote}</p></div></div></main></body></html>`;
}

type InvoiceGeneratorProps = {
  initialLanguage?: Language;
};

export function InvoiceGenerator({ initialLanguage = "en" }: InvoiceGeneratorProps) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [data, setData] = useState(initialData);
  const copy = copyByLanguage[language];
  const totals = useMemo(() => {
    const net = Math.round(data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0) * 100) / 100;
    const tax = Math.round(net * data.taxRate) / 100;
    return { net, tax, gross: net + tax };
  }, [data.items, data.taxRate]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
  }, [language, copy.pageTitle]);

  const selectLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    document.cookie = `${LANGUAGE_COOKIE}=${nextLanguage}; path=/; max-age=31536000; samesite=lax`;
  };

  const downloadInvoice = () => {
    const file = new Blob([createPrintableHtml(data, language, copy)], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${copy.filePrefix}_${data.invoiceNumber || copy.draft}.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="app-shell font-sans" lang={language}>
      <header className="topbar">
        <a className="brand" href="#main" aria-label={copy.homeLabel}><span className="brand-mark"><FileText aria-hidden="true" /></span><span>rechnung<span className="brand-dot">.</span></span></a>
        <div className="topbar-right">
          <span className="autosave"><Check aria-hidden="true" /> {copy.autosave}</span>
          <div className="language-toggle" role="group" aria-label={copy.languageLabel}>
            <button type="button" title={copy.switchToEnglish} aria-label={copy.switchToEnglish} aria-pressed={language === "en"} onClick={() => selectLanguage("en")}>EN</button>
            <button type="button" title={copy.switchToGerman} aria-label={copy.switchToGerman} aria-pressed={language === "de"} onClick={() => selectLanguage("de")}>DE</button>
          </div>
          <a className="help-link" href="https://www.gesetze-im-internet.de/ustg_1980/" target="_blank" rel="noreferrer" aria-label={copy.vatGuidanceAria}><CircleHelp aria-hidden="true" /><span>{copy.vatGuidance}</span></a>
        </div>
      </header>
      <section className="intro" id="main">
        <div className="eyebrow"><span /> {copy.eyebrow}</div>
        <h1>
          {copy.heroLineOne}
          <br className="desktop-break" />{" "}
          {copy.heroLineTwoPrefix ? `${copy.heroLineTwoPrefix} ` : ""}
          <em className="font-serif">{copy.heroEmphasis}</em>
          {copy.heroLineTwoSuffix}
        </h1>
        <p>{copy.heroDescription}</p>
      </section>
      <div className="workspace-heading"><div><span className="workspace-kicker">{copy.yourDocument}</span><h2>{copy.newInvoice}</h2></div><div className="draft-pill"><span /> {copy.draft}</div></div>
      <div className="workspace-grid">
        <section className="editor-panel" aria-label={copy.editorAria}>
          <InvoiceEditor data={data} onChange={setData} copy={copy} />
        </section>
        <aside className="preview-panel" aria-label={copy.previewAria}>
          <div className="preview-heading"><div><span className="workspace-kicker">{copy.summary.kicker}</span><h2>{copy.summary.heading}</h2></div><button className="print-button" type="button" onClick={() => window.print()} aria-label={copy.summary.print}><Printer aria-hidden="true" /></button></div>
          <div className="totals-strip" aria-live="polite">
            <div><span>{copy.summary.net}</span><strong>{currency.format(totals.net)}</strong></div><div><span>{copy.summary.vatLabel(data.taxRate)}</span><strong>{currency.format(totals.tax)}</strong></div><div><span>{copy.summary.total}</span><strong>{currency.format(totals.gross)}</strong></div>
          </div>
          <InvoicePreview data={data} copy={copy} />
          <button className="download-button" type="button" onClick={downloadInvoice}><ArrowDownToLine aria-hidden="true" /> {copy.download} <ArrowUpRight className="download-arrow" aria-hidden="true" /></button>
          <p className="print-hint"><Printer aria-hidden="true" /> {copy.printHint}</p>
        </aside>
      </div>
      <footer className="app-footer"><span><Building2 aria-hidden="true" /> {copy.footer.business}</span><span><Landmark aria-hidden="true" /> {copy.footer.vat}</span><span><CalendarDays aria-hidden="true" /> {copy.footer.dates}</span></footer>
      <button className="mobile-download" type="button" onClick={downloadInvoice}><ArrowDownToLine aria-hidden="true" /> {copy.download}</button>
    </main>
  );
}
