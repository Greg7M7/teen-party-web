import { useState } from "react";

const CHANNEL_GUIDES = {
  "Airtel Money": {
    shortcode: "*150*60#",
    dialHref: "tel:*150*60%23",
    steps: [
      "Open your phone dialer (or tap the Airtel Money dialer shortcut if supported by your device).",
      "Select Send Money / Transfer to another network or Airtel number.",
      "Enter recipient number 0785515959.",
      "Enter the exact amount: 20,000 TSH (or your order total).",
      "Enter reference code DB-15122026-4J8Q if prompted, confirm with your PIN, and keep the confirmation message/ID."
    ]
  },
  "M-Pesa": {
    shortcode: "*150*00#",
    dialHref: "tel:*150*00%23",
    steps: [
      "Dial *150*00# or open M-Pesa.",
      "Choose Send Money and enter 0785515959.",
      "Enter the exact total amount and include reference DB-15122026-4J8Q.",
      "Confirm with your M-Pesa PIN and save the transaction ID from your SMS."
    ]
  },
  "Mixx by Yas": {
    shortcode: "*150*01#",
    dialHref: "tel:*150*01%23",
    steps: [
      "Dial *150*01# or open Mixx by Yas.",
      "Select Send Money and enter recipient 0785515959.",
      "Enter the exact amount and reference DB-15122026-4J8Q.",
      "Approve with your PIN and keep your confirmation code."
    ]
  },
  "HaloPesa": {
    shortcode: "*150*88#",
    dialHref: "tel:*150*88%23",
    steps: [
      "Dial *150*88# or open HaloPesa.",
      "Select Send Money and enter 0785515959.",
      "Enter the exact amount and include reference DB-15122026-4J8Q.",
      "Confirm with your PIN and save the confirmation ID."
    ]
  }
};

const DEFAULT_GUIDE = {
  shortcode: "Your mobile money menu",
  dialHref: null,
  steps: [
    "Open your mobile money menu for your chosen network.",
    "Choose Send Money and enter recipient 0785515959.",
    "Enter the exact amount and include reference DB-15122026-4J8Q.",
    "Confirm with your PIN and keep the transaction confirmation details."
  ]
};

export function ManualPaymentGuideButton({ order }) {
  const [isOpen, setIsOpen] = useState(false);
  const channel = order?.channel || "Airtel Money";
  const refCode = order?.reference_code || "DB-15122026-4J8Q";
  const amount = Number(order?.amount_tzs || 20000).toLocaleString();
  const guide = CHANNEL_GUIDES[channel] || DEFAULT_GUIDE;

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        {isOpen ? "Hide Manual Payment Steps" : `How to Pay Manually (${channel})`}
      </button>

      {isOpen && (
        <div role="region" aria-label="Manual payment instructions">
          <p>
            <strong>Status:</strong> Awaiting Payment Verification (Pass unlocks only after payment is confirmed).
          </p>
          <p>
            <strong>Recipient:</strong> 0785515959 | <strong>Amount:</strong> {amount} TSH |{" "}
            <strong>Ref:</strong> {refCode}
          </p>
          <p>
            <strong>Shortcode:</strong> {guide.shortcode}
            {guide.dialHref && (
              <>
                {" "}
                - <a href={guide.dialHref}>Open Dialer</a>
              </>
            )}
          </p>
          <ol>
            {guide.steps.map((step, idx) => (
              <li key={idx}>
                {step
                  .replaceAll("0785515959", "0785515959")
                  .replaceAll("DB-15122026-4J8Q", refCode)}
              </li>
            ))}
          </ol>
          <p>
            Manual transfer is used while direct gateway checkout is pending; your pass stays locked until payment to 0785515959 with reference {refCode} is verified.
          </p>
        </div>
      )}
    </div>
  );
}
