"use client";

import { useEffect, useState } from "react";
import {
  PlatformWithdrawAgreementModal,
  type VendorAgreementInfo,
} from "./PlatformWithdrawAgreementModal";

function storageKey(mobile: string) {
  return `play24x:platform-withdraw:${mobile}`;
}

export function PlatformWithdrawCard({
  mobile,
  vendor,
}: {
  mobile: string;
  vendor: VendorAgreementInfo;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [agreementOpen, setAgreementOpen] = useState(false);

  useEffect(() => {
    if (!mobile) return;
    setSubmitted(window.localStorage.getItem(storageKey(mobile)) === "pending");
  }, [mobile]);

  async function handleAccept() {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));
    window.localStorage.setItem(storageKey(mobile), "pending");
    setSubmitted(true);
    setAgreementOpen(false);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <section className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_8px_24px_rgba(27,67,50,0.06)] ring-1 ring-emerald-900/[0.03]">
        <div className="flex flex-col items-center px-5 py-8 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 ring-1 ring-amber-200/80">
            <svg
              className="h-10 w-10 text-amber-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <p className="max-w-xs text-sm font-medium leading-relaxed text-zinc-700">
            Your platform withdraw request has been submitted and is waiting for
            approval.
          </p>
          <span className="mt-5 inline-flex rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-900 ring-1 ring-amber-200/80">
            Waiting for approval
          </span>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-[0_8px_24px_rgba(27,67,50,0.06)] ring-1 ring-emerald-900/[0.03]">
        <div className="flex flex-col items-center px-5 py-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/platform-withdraw-apply.png"
            alt=""
            className="mb-5 h-36 w-auto object-contain"
          />
          <p className="mb-5 max-w-xs text-sm font-medium leading-relaxed text-zinc-800">
            To withdraw from platform you need to agree on our terms &amp; agreements
          </p>
          <button
            type="button"
            onClick={() => setAgreementOpen(true)}
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-emerald-700 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
          >
            Apply for Withdraw
          </button>
        </div>
      </section>

      <PlatformWithdrawAgreementModal
        open={agreementOpen}
        vendor={vendor}
        onClose={() => setAgreementOpen(false)}
        onAccept={handleAccept}
        accepting={submitting}
      />
    </>
  );
}
