"use client";

import { useRouter } from "next/navigation";

const LAST_UPDATED = "January 15, 2026";

type TocItem = {
  id: string;
  label: string;
};

const TOC: TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "eligibility", label: "Eligibility for Refunds" },
  { id: "request-process", label: "Refund Request Process" },
  { id: "digital", label: "Digital Products and Services" },
  { id: "subscriptions", label: "Subscription Refunds" },
  { id: "duplicate", label: "Duplicate Payments" },
  { id: "failed", label: "Failed Transactions" },
  { id: "chargebacks", label: "Chargebacks" },
  { id: "non-refundable", label: "Non-Refundable Services" },
  { id: "processing-time", label: "Refund Processing Time" },
  { id: "contact", label: "Contact Information" },
];

function TocLink(props: { id: string; label: string }) {
  return (
    <li>
      <a
        href={"#" + props.id}
        className="text-sm text-gray-600 hover:text-brand-600 hover:underline block"
      >
        {props.label}
      </a>
    </li>
  );
}

function Highlight(props: { children: React.ReactNode }) {
  return (
    <div className="bg-brand-50 border-l-4 border-brand-500 rounded-r-lg px-4 py-3 mb-4">
      <p className="text-brand-800 text-sm font-medium">{props.children}</p>
    </div>
  );
}

function BackButton() {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <button
      onClick={handleBack}
      className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-600 transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
      Back
    </button>
  );
}

export default function RefundPolicyPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-6">
        <BackButton />
      </div>

      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
          Legal
        </p>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Refund Policy
        </h1>
        <p className="text-gray-600 max-w-2xl">
          This policy outlines when refunds are available, how to request one,
          and how long refunds take to process for BetaPID products and
          services.
        </p>
        <p className="text-sm text-gray-400 mt-3">
          Last updated: {LAST_UPDATED}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <aside className="lg:col-span-1">
          <div className="card sticky top-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
              On this page
            </p>
            <ul className="space-y-1.5">
              {TOC.map((item) => (
                <TocLink key={item.id} id={item.id} label={item.label} />
              ))}
            </ul>
          </div>
        </aside>

        <div className="lg:col-span-3 space-y-10">
          <section id="overview">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              1. Overview
            </h2>
            <p className="text-gray-600 leading-relaxed">
              At BetaPID Tech, we are committed to delivering high-quality
              automation products and services. This Refund Policy explains
              the circumstances under which refunds may be granted, how to
              submit a request, and what to expect during processing.
            </p>
          </section>

          <section id="eligibility">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              2. Eligibility for Refunds
            </h2>
            <Highlight>
              Refund requests must be submitted within 7 days of the original
              transaction unless otherwise specified.
            </Highlight>
            <p className="text-gray-600 leading-relaxed mb-3">
              To be eligible for a refund, the request must meet the following
              conditions:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>
                The payment was made directly to BetaPID Tech through an
                authorized payment provider.
              </li>
              <li>
                The request is submitted within the eligibility window
                described above.
              </li>
              <li>
                The service or product was not used in a manner that violates
                our Terms &amp; Conditions.
              </li>
              <li>Adequate proof of purchase is provided.</li>
            </ul>
          </section>

          <section id="request-process">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              3. Refund Request Process
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              To request a refund, please follow these steps:
            </p>
            <ol className="list-decimal space-y-2 pl-6 text-gray-600">
              <li>
                Email{" "}
                <a
                  href="mailto:support@betapid.com"
                  className="text-brand-600 hover:underline"
                >
                  support@betapid.com
                </a>{" "}
                from the email address associated with your account.
              </li>
              <li>
                Include the transaction ID, date of purchase, amount paid, and
                the payment method used.
              </li>
              <li>
                Provide a clear reason for the refund request and any
                supporting documentation.
              </li>
              <li>
                Our support team will review the request and respond within
                3&ndash;5 business days.
              </li>
            </ol>
          </section>

          <section id="digital">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              4. Digital Products and Services
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Due to the nature of digital products and services, refunds for
              downloads, licenses, API credits, and similar items are
              evaluated on a case-by-case basis. We may decline a refund if
              the digital product has been substantially used or consumed.
            </p>
          </section>

          <section id="subscriptions">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              5. Subscription Refunds
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Subscription fees are billed in advance for each billing cycle.
              If you cancel a subscription, you will retain access through the
              end of the current billing period, but partial refunds for
              unused time within the cycle are generally not provided unless
              required by applicable law.
            </p>
          </section>

          <section id="duplicate">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              6. Duplicate Payments
            </h2>
            <p className="text-gray-600 leading-relaxed">
              If you have been charged more than once for the same transaction
              due to a system or user error, contact our support team.
              Verified duplicate payments will be refunded in full.
            </p>
          </section>

          <section id="failed">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              7. Failed Transactions
            </h2>
            <p className="text-gray-600 leading-relaxed">
              If your account or the corresponding product/service was not
              delivered due to a failed transaction but the amount was
              deducted, please contact our support team with the transaction
              details. Verified failed transactions will be refunded in full.
            </p>
          </section>

          <section id="chargebacks">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              8. Chargebacks
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We encourage customers to contact us before initiating a
              chargeback through their bank or payment provider. Unauthorized
              chargebacks may result in account suspension or termination and
              may be contested using transaction records and service logs.
            </p>
          </section>

          <section id="non-refundable">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              9. Non-Refundable Services
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              The following are generally non-refundable:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>
                Custom development, integration, or professional services
                already delivered.
              </li>
              <li>
                Setup, onboarding, or training fees once the service has
                commenced.
              </li>
              <li>
                Consumed API credits, compute usage, or metered consumption.
              </li>
              <li>
                Promotional, discounted, or free-trial purchases unless
                explicitly stated otherwise.
              </li>
            </ul>
          </section>

          <section id="processing-time">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              10. Refund Processing Time
            </h2>
            <Highlight>
              Approved refunds may take 7&ndash;14 business days to appear in
              the customer&apos;s account depending on the payment provider.
            </Highlight>
            <p className="text-gray-600 leading-relaxed">
              Once approved, the refund will be issued to the original payment
              method. The exact timing may vary depending on the payment
              provider, banking partner, and country of residence.
            </p>
          </section>

          <section id="contact">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              11. Contact Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              For refund-related questions or to submit a request, please
              contact:
            </p>
            <ul className="space-y-1.5 text-gray-600">
              <li>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:support@betapid.com"
                  className="text-brand-600 hover:underline"
                >
                  support@betapid.com
                </a>
              </li>
              <li>
                <span className="font-semibold">Website:</span>{" "}
                <a
                  href="https://betapid.com"
                  className="text-brand-600 hover:underline"
                >
                  https://betapid.com
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}