import { useState } from "react";
import {
  CreditCard,
  Smartphone,
  Globe,
  Copy,
  ExternalLink,
} from "lucide-react";

export default function PaymentMethodCards() {
  const bankDetails = [
    { label: "Account Name", value: "INTERNATIONAL YOUTH CLUB" },
    { label: "Account Number", value: "50200065659460" },
    { label: "IFSC Code", value: "HDFC0000043" },
  ];

  const upiId = "raahg02670.ibz@icici";
  const paymentLink = "https://razorpay.me/@deshvideshtravels";

  const [copiedKey, setCopiedKey] = useState("");

  const copyToClipboard = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);

      setTimeout(() => {
        setCopiedKey((currentKey) =>
          currentKey === key ? "" : currentKey
        );
      }, 5000);
    } catch (error) {
      console.error("Unable to copy:", error);
    }
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">

      {/* Bank Transfer */}
      <div className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:p-6 lg:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#191919] text-white">
            <CreditCard size={19} strokeWidth={1.8} />
          </div>

          <h3 className="text-base font-bold text-ink-800 sm:text-lg">
            Bank Transfer
          </h3>
        </div>

        <div className="mt-8 space-y-5">
          {bankDetails.map((detail) => (
            <div key={detail.label}>
              <p className="text-[12px] text-neutral-500 sm:text-[13px]">
                {detail.label}
              </p>
              <p className="mt-1 break-words text-[13px] font-medium text-ink-800 sm:text-sm">
                {detail.value}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          disabled={copiedKey === "bank"}
          onClick={() =>
            copyToClipboard(
              bankDetails
                .map((detail) => `${detail.label}: ${detail.value}`)
                .join("\n"),
              "bank"
            )
          }
          className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3F4F5] px-4 py-3 text-xs font-semibold text-ink-800 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-70 sm:text-[13px]"
        >
          <Copy size={15} />
          {copiedKey === "bank" ? "Copied!" : "Copy Details"}
        </button>
      </div>

      {/* UPI Transfer */}
      <div className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:p-6 lg:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#191919] text-white">
            <Smartphone size={19} strokeWidth={1.8} />
          </div>

          <h3 className="text-base font-bold text-ink-800 sm:text-lg">
            UPI Transfer
          </h3>
        </div>

        <div className="mt-8">
          <p className="text-[12px] text-neutral-500 sm:text-[13px]">
            UPI ID
          </p>
          <p className="mt-1 break-all text-[13px] font-medium text-ink-800 sm:text-sm">
            {upiId}
          </p>
        </div>

        <button
          type="button"
          disabled={copiedKey === "upi"}
          onClick={() => copyToClipboard(upiId, "upi")}
          className="mt-7 sm:mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3F4F5] px-4 py-3 text-xs font-semibold text-ink-800 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-70 sm:text-[13px]"
        >
          <Copy size={15} />
          {copiedKey === "upi" ? "Copied!" : "Copy UPI ID"}
        </button>
      </div>

      {/* Razorpay */}
      <div className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 transition-all duration-300 hover:border-brand-200 hover:shadow-lg sm:p-6 md:col-span-2 lg:col-span-1 lg:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#191919] text-white">
            <Globe size={19} strokeWidth={1.8} />
          </div>

          <h3 className="text-base font-bold text-ink-800 sm:text-lg">
            Razorpay
          </h3>
        </div>

        <div className="mt-8">
          <p className="text-[12px] text-neutral-500 sm:text-[13px]">
            Payment Link
          </p>

          <a
            href={paymentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex cursor-pointer items-center gap-2 break-all text-[13px] font-medium text-brand-600 hover:underline sm:text-sm"
          >
            razorpay.me/@deshvideshtravels
            <ExternalLink size={14} className="shrink-0" />
          </a>

          <div className="mt-5 rounded-xl bg-[#F8F9FA] p-3">
            <p className="text-[11px] leading-relaxed text-neutral-600 sm:text-xs">
              <span className="font-semibold text-ink-800">
                Note:
              </span>{" "}
              A payment gateway charge of 3% will be levied when using
              the Razorpay payment link.
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={copiedKey === "razorpay"}
          onClick={() => copyToClipboard(paymentLink, "razorpay")}
          className="mt-7 sm:mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3F4F5] px-4 py-3 text-xs font-semibold text-ink-800 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-70 sm:text-[13px]"
        >
          <Copy size={15} />
          {copiedKey === "razorpay" ? "Copied!" : "Copy Link"}
        </button>
      </div>

    </div>
  );
}