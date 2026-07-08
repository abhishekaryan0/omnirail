"use client";

import { useEffect, useMemo, useState } from "react";

export type VendorAgreementInfo = {
  vendorName: string;
  companyName: string;
  authorizedRep: string;
  address: string;
  phone: string;
  email: string;
  country: string;
  telegramId: string;
  vendorId: string;
};

const AGREEMENT_VERSION = "V.09.890";
const TOTAL_PAGES = 5;

function detectBrowser(ua: string) {
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Edg/")) return "Edge";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Safari")) return "Safari";
  return "Browser";
}

function formatDateOnly(d: Date) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function formatAcceptanceDate(d: Date) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  const hours = d.getHours();
  const h12 = hours % 12 || 12;
  const ampm = hours >= 12 ? "PM" : "AM";
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} | ${h12}:${min} ${ampm} (USA)`;
}

function val(value: string) {
  return value.trim();
}

function AgreementMeta({
  agreementNo,
  effectiveDate,
}: {
  agreementNo: string;
  effectiveDate: string;
}) {
  return (
    <div className="space-y-1 text-sm text-zinc-800">
      <p>
        <span className="font-semibold">Agreement No.:</span> {val(agreementNo)}
      </p>
      <p>
        <span className="font-semibold">Agreement Version:</span> {AGREEMENT_VERSION}
      </p>
      <p>
        <span className="font-semibold">Effective Date:</span> {effectiveDate}
      </p>
    </div>
  );
}

function VendorDetailRow({ label, value }: { label: string; value: string }) {
  return (
    <li>
      {label} - {val(value)}
    </li>
  );
}

function SignatureRow({ label, value }: { label: string; value: string }) {
  return (
    <li>
      <span className="font-semibold">{label}:</span> {val(value)}
    </li>
  );
}

function FinancialSummaryTable({ rows }: { rows: { item: string; value: string }[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-zinc-100">
            <th className="px-4 py-2.5 font-semibold text-zinc-800">Item</th>
            <th className="px-4 py-2.5 font-semibold text-zinc-800">Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.item} className="border-t border-zinc-200">
              <td className="px-4 py-2.5 text-zinc-700">{row.item}</td>
              <td className="px-4 py-2.5 font-medium text-zinc-900">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PlatformWithdrawAgreementModal({
  open,
  vendor,
  onClose,
  onAccept,
  accepting,
}: {
  open: boolean;
  vendor: VendorAgreementInfo;
  onClose: () => void;
  onAccept: () => void;
  accepting?: boolean;
}) {
  const [page, setPage] = useState(1);
  const [checks, setChecks] = useState([false, false, false, false]);
  const [now] = useState(() => new Date());

  const effectiveDate = formatDateOnly(now);
  const acceptanceDateTime = formatAcceptanceDate(now);

  const agreementNo = useMemo(() => {
    const digits = vendor.phone.replace(/\D/g, "");
    if (!digits) return "";
    return `ABURO${digits.slice(-9).padStart(9, "0")}`;
  }, [vendor.phone]);

  const signatureMeta = useMemo(() => {
    if (typeof window === "undefined") {
      return { device: "", browser: "" };
    }
    return {
      device: navigator.platform?.trim() || "",
      browser: detectBrowser(navigator.userAgent),
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setPage(1);
      setChecks([false, false, false, false]);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const allChecked = checks.every(Boolean);
  const isLastPage = page === TOTAL_PAGES;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Platinum Wallet Vendor Agreement"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-zinc-200 bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ paddingBottom: "max(0px, env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          {page === 1 ? (
            <div className="space-y-5 text-sm leading-relaxed text-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/play24x-logo.png"
                alt="PLAY24X"
                className="h-8 w-auto object-contain"
              />
              <h2 className="text-center text-base font-bold uppercase tracking-wide text-zinc-900 sm:text-lg">
                Platinum Wallet Vendor Agreement
              </h2>
              <AgreementMeta agreementNo={agreementNo} effectiveDate={effectiveDate} />
              <p>
                By clicking <strong>I Agree &amp; Activate My Vendor Account</strong>, you
                confirm you have read, understood and legally accepted this Agreement. Your
                electronic acceptance has the same legal effect as a handwritten signature.
              </p>
              <div>
                <p className="font-bold">1. Parties</p>
                <p className="mt-2">Between</p>
                <p className="mt-2">
                  <strong>1. PLAY24X</strong> - Play24x technologies Pvt. Ltd. (&quot;Company&quot;)
                </p>
                <p className="mt-3 font-semibold">AND</p>
                <p className="mt-2">
                  <strong>2. Vendor</strong>
                  {val(vendor.vendorName) ? ` - ${val(vendor.vendorName)}` : ""} (&quot;Vendor&quot;)
                </p>
                <ul className="mt-2 list-none space-y-1 pl-0">
                  <VendorDetailRow label="Company Name" value={vendor.companyName} />
                  <VendorDetailRow
                    label="Authorized Representative"
                    value={vendor.authorizedRep}
                  />
                  <VendorDetailRow label="Address" value={vendor.address} />
                  <VendorDetailRow label="Country" value={vendor.country} />
                  <VendorDetailRow label="Phone" value={vendor.phone} />
                  <VendorDetailRow label="Email" value={vendor.email} />
                  <VendorDetailRow label="Telegram ID" value={vendor.telegramId} />
                </ul>
              </div>
              <div>
                <p className="font-bold">3. Purpose</p>
                <p className="mt-2">
                  Authorizes the Vendor to provide deposit activation and withdrawal processing
                  services according to PLAY24X policies.
                </p>
              </div>
              <div>
                <p className="font-bold">4. Vendor Category</p>
                <p className="mt-2">The Vendor is appointed as a:</p>
                <p className="mt-1 font-semibold">Platinum Wallet Vendor</p>
              </div>
            </div>
          ) : null}

          {page === 2 ? (
            <div className="space-y-5 text-sm leading-relaxed text-zinc-800">
              <div>
                <p className="font-bold">5. Services</p>
                <p className="mt-2">The Vendor agrees to:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Process customer deposits and withdrawals.</li>
                  <li>Maintain sufficient wallet balance.</li>
                  <li>Follow PLAY24X operational policies.</li>
                  <li>Complete transactions honestly and accurately.</li>
                </ul>
              </div>
              <div>
                <p className="font-bold">6. Commission</p>
                <ul className="mt-2 list-none space-y-1">
                  <li>
                    <strong>Deposit:</strong> 5%
                  </li>
                  <li>
                    <strong>Withdrawal:</strong> 1%
                  </li>
                </ul>
                <p className="mt-2 italic text-zinc-600">(Calculated automatically)</p>
              </div>
              <div>
                <p className="font-bold">Initial Balance</p>
                <p className="mt-2">
                  The Vendor agrees to maintain an initial wallet balance of{" "}
                  <strong>USD 5,000</strong> (required before wallet activation).
                </p>
              </div>
              <div>
                <p className="font-bold">7. Credit Facility</p>
                <p className="mt-2">PLAY24X provides:</p>
                <ul className="mt-2 list-none space-y-1">
                  <li>
                    <strong>Initial Balance:</strong> USD 5,000
                  </li>
                  <li>
                    <strong>Additional Credit:</strong> 25%
                  </li>
                  <li>
                    <strong>Credit Amount:</strong> USD 1,250
                  </li>
                  <li>
                    <strong>Maximum Operating Limit:</strong> USD 6,250
                  </li>
                </ul>
              </div>
            </div>
          ) : null}

          {page === 3 ? (
            <div className="space-y-5 text-sm leading-relaxed text-zinc-800">
              <div>
                <p className="font-bold">8. Wallet Refill Requirement</p>
                <p className="mt-2">
                  When the vendor&apos;s operating balance reaches USD 6,250, the vendor agrees
                  to immediately replenish the wallet.
                </p>
                <p className="mt-2 italic text-zinc-600">
                  *Failure may result in suspension, withdrawal delays or deactivation.*
                </p>
              </div>
              <div>
                <p className="font-bold">8. Settlement</p>
                <p className="mt-2">
                  Commissions paid according to PLAY24X settlement policy. Outstanding
                  liabilities may be deducted.
                </p>
              </div>
              <div>
                <p className="font-bold">9. Vendor Responsibilities</p>
                <p className="mt-2">The Vendor agrees to:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Maintain wallet liquidity.</li>
                  <li>Protect customer information.</li>
                  <li>Follow applicable laws.</li>
                  <li>Report suspicious activity.</li>
                  <li>Maintain confidentiality.</li>
                </ul>
              </div>
              <div>
                <p className="font-bold">10. PLAY24X Responsibilities</p>
                <p className="mt-2">PLAY24X agrees to:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Provide wallet access.</li>
                  <li>Pay commissions.</li>
                  <li>Maintain transaction records.</li>
                  <li>Provide technical support.</li>
                </ul>
              </div>
              <div>
                <p className="font-bold">11. Fraud Prevention Policy</p>
                <p className="mt-2">The Vendor agrees NOT to:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Process fraudulent transactions.</li>
                  <li>Manipulate balances.</li>
                  <li>Share login credentials.</li>
                  <li>Assist money laundering.</li>
                  <li>Perform illegal activities.</li>
                </ul>
              </div>
              <div>
                <p className="font-bold">12. Confidentiality</p>
              </div>
            </div>
          ) : null}

          {page === 4 ? (
            <div className="space-y-5 text-sm leading-relaxed text-zinc-800">
              <div>
                <p className="font-bold">12. Confidentiality</p>
                <p className="mt-2">
                  Both parties agree to keep operational, customer, and financial information
                  confidential.
                </p>
              </div>
              <div>
                <p className="font-bold">13. Term &amp; Termination</p>
                <p className="mt-2">
                  This Agreement remains effective until terminated. Either party may terminate
                  with 30 days notice. PLAY24X may terminate immediately for:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Fraud</li>
                  <li>Breach</li>
                  <li>Misrepresentation</li>
                  <li>Illegal activity</li>
                  <li>Failure to maintain balance</li>
                </ul>
              </div>
              <div>
                <p className="font-bold">14. Limitation of Liability</p>
                <p className="mt-2">PLAY24X is not responsible for losses caused by:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Vendor negligence</li>
                  <li>Unauthorized transactions</li>
                  <li>Banking delays</li>
                  <li>Internet outages</li>
                  <li>Third-party interruptions</li>
                </ul>
              </div>
              <p>
                This electronic agreement replaces previous verbal or written agreements. Future
                amendments may be published in the Vendor Dashboard.
              </p>
              <div>
                <p className="mb-3 font-bold">Financial Summary</p>
                <FinancialSummaryTable
                  rows={[
                    { item: "Vendor Category", value: "Platinum" },
                    { item: "Initial Deposit", value: "USD 5,000" },
                    { item: "Credit Limit", value: "USD 1,250" },
                  ]}
                />
              </div>
            </div>
          ) : null}

          {page === 5 ? (
            <div className="space-y-5 text-sm leading-relaxed text-zinc-800">
              <FinancialSummaryTable
                rows={[
                  { item: "Credit Amount", value: "USD 1,250" },
                  { item: "Operating Limit", value: "USD 6,250" },
                  { item: "Deposit Commission", value: "5%" },
                  { item: "Withdrawal Commission", value: "1%" },
                ]}
              />
              <div>
                <p className="font-bold">Electronic Signature Information</p>
                <ul className="mt-3 list-none space-y-1.5">
                  <SignatureRow
                    label="Vendor Name"
                    value={
                      val(vendor.vendorName)
                        ? `${val(vendor.vendorName)} ("Vendor")`
                        : ""
                    }
                  />
                  <SignatureRow label="Vendor ID" value={vendor.vendorId} />
                  <SignatureRow label="Company Name" value={vendor.companyName} />
                  <SignatureRow label="Registered Email" value={vendor.email} />
                  <SignatureRow label="Phone" value={vendor.phone} />
                  <SignatureRow label="Address" value={vendor.address} />
                  <SignatureRow label="Device" value={signatureMeta.device} />
                  <SignatureRow label="Browser" value={signatureMeta.browser} />
                  <SignatureRow
                    label="Acceptance Date & Time"
                    value={acceptanceDateTime}
                  />
                  <SignatureRow label="Agreement Version" value={AGREEMENT_VERSION} />
                  <li>
                    <span className="font-semibold">Digital Signature:</span>{" "}
                    <em>Electronic acceptance recorded by PLAY24X.</em>
                  </li>
                </ul>
              </div>
              <div className="space-y-3 rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-200/80">
                {[
                  "I have read this Agreement",
                  "I understand and agree to all terms and conditions.",
                  "I understand this electronic acceptance has the same legal effect as my handwritten signature.",
                  "I consent to receive future notices and agreement updates electronically.",
                ].map((label, i) => (
                  <label key={label} className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checks[i]}
                      onChange={(e) => {
                        const next = [...checks];
                        next[i] = e.target.checked;
                        setChecks(next);
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-emerald-700 focus:ring-emerald-600"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative border-t border-zinc-200 bg-white px-5 py-4 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex justify-center sm:justify-start">
              <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white shadow">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="rounded p-0.5 hover:bg-white/10 disabled:opacity-40"
                  aria-label="Previous page"
                >
                  ‹
                </button>
                <span className="tabular-nums">
                  {page} / {TOTAL_PAGES}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
                  disabled={page >= TOTAL_PAGES}
                  className="rounded p-0.5 hover:bg-white/10 disabled:opacity-40"
                  aria-label="Next page"
                >
                  ›
                </button>
              </div>
            </div>

            {isLastPage ? (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-zinc-200 bg-white px-5 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 sm:flex-none"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={onAccept}
                  disabled={!allChecked || accepting}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 disabled:opacity-50 sm:flex-none"
                >
                  {accepting ? "Submitting…" : "Accept & Continue"}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(TOTAL_PAGES, p + 1))}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-emerald-700 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 sm:w-auto sm:px-6"
              >
                Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
