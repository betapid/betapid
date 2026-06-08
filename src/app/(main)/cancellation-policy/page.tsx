"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const LAST_UPDATED = "January 15, 2026";

type TocItem = {
  id: string;
  label: string;
};

const TOC: TocItem[] = [
  { id: "overview", label: "Overview" },
  { id: "subscription-cancellation", label: "Subscription Cancellation" },
  { id: "how-to-cancel", label: "How to Cancel" },
  { id: "effect", label: "Effect of Cancellation" },
  { id: "billing-after", label: "Billing After Cancellation" },
  { id: "immediate", label: "Immediate Termination" },
  { id: "account-closure", label: "Account Closure" },
  { id: "data-retention", label: "Data Retention" },
  { id: "reactivation", label: "Reactivation" },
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

export default function CancellationPolicyPage() {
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
          Cancellation Policy
        </h1>
        <p className="text-gray-600 max-w-2xl">
          This policy explains how to cancel a BetaPID subscription or close
          your account, and what happens to your data and billing afterward.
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
              We aim to make cancellations transparent and straightforward.
              This Cancellation Policy describes how you can cancel your
              BetaPID subscription or close your account, and what happens
              after you do.
            </p>
          </section>

          <section id="subscription-cancellation">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              2. Subscription Cancellation
            </h2>
            <Highlight>
              Users may cancel recurring subscriptions at any time before the
              next billing cycle.
            </Highlight>
            <p className="text-gray-600 leading-relaxed">
              Cancellations submitted at least 24 hours before the next
              billing date will prevent the upcoming charge. Cancellations
              submitted later may not stop the next billing cycle, but no
              further charges will be made afterwards.
            </p>
          </section>

          <section id="how-to-cancel">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              3. How to Cancel
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              You can cancel your subscription using either of the following
              methods:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>
                From your BetaPID account dashboard under{" "}
                <em>Billing &rarr; Manage Subscription</em>.
              </li>
              <li>
                By emailing{" "}
                <a
                  href="mailto:support@betapid.com"
                  className="text-brand-600 hover:underline"
                >
                  support@betapid.com
                </a>{" "}
                from the email address associated with your account, including
                your account ID or subscription reference.
              </li>
            </ul>
          </section>

          <section id="effect">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              4. Effect of Cancellation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Once you cancel, your subscription will remain active until the
              end of the current billing cycle. You will continue to have
              access to the features and services included in your plan during
              that time. After the cycle ends, access to paid features will be
              revoked.
            </p>
          </section>

          <section id="billing-after">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              5. Billing After Cancellation
            </h2>
            <Highlight>
              Cancellation does not automatically entitle the user to a refund
              unless stated in the Refund Policy.
            </Highlight>
            <p className="text-gray-600 leading-relaxed">
              No additional charges will be made after the current billing
              cycle ends. If you believe you were charged in error after
              cancelling, please contact our support team and refer to our{" "}
              <Link
                href="/refund-policy"
                className="text-brand-600 hover:underline"
              >
                Refund Policy
              </Link>
              .
            </p>
          </section>

          <section id="immediate">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              6. Immediate Termination
            </h2>
            <p className="text-gray-600 leading-relaxed">
              BetaPID reserves the right to immediately terminate any
              subscription or account in cases of fraud, abuse, unlawful
              activity, or violations of our Terms &amp; Conditions. In such
              cases, access may be revoked without prior notice and no refunds
              will be issued.
            </p>
          </section>

          <section id="account-closure">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              7. Account Closure
            </h2>
            <p className="text-gray-600 leading-relaxed">
              If you wish to close your account entirely after cancellation,
              you may request account closure by contacting{" "}
              <a
                href="mailto:support@betapid.com"
                className="text-brand-600 hover:underline"
              >
                support@betapid.com
              </a>
              . Account closure is typically completed within 7 business days
              of verification.
            </p>
          </section>

          <section id="data-retention">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              8. Data Retention
            </h2>
            <p className="text-gray-600 leading-relaxed">
              After cancellation, account data may be retained for a limited
              period in accordance with our Privacy Policy and applicable
              legal requirements. You may request earlier deletion at any time
              by contacting our support team.
            </p>
          </section>

          <section id="reactivation">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              9. Reactivation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Cancelled subscriptions can typically be reactivated from your
              account dashboard before your data is permanently deleted. If
              your account has been closed, you may be required to create a
              new account, and previous data may no longer be available.
            </p>
          </section>

          <section id="contact">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              10. Contact Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              For cancellation requests, account closure, or related
              questions, please contact:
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