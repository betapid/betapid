"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const LAST_UPDATED = "January 15, 2026";

type TocItem = {
  id: string;
  label: string;
};

const TOC: TocItem[] = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "eligibility", label: "Eligibility" },
  { id: "user-accounts", label: "User Accounts" },
  { id: "account-security", label: "Account Security" },
  { id: "services-provided", label: "Services Provided" },
  { id: "payments-billing", label: "Payments and Billing" },
  { id: "subscription", label: "Subscription Services" },
  { id: "ip", label: "Intellectual Property" },
  { id: "aup", label: "Acceptable Use Policy" },
  { id: "prohibited", label: "Prohibited Activities" },
  { id: "availability", label: "Service Availability" },
  { id: "third-party", label: "Third-Party Services" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "warranties", label: "Disclaimer of Warranties" },
  { id: "indemnification", label: "Indemnification" },
  { id: "termination", label: "Suspension and Termination" },
  { id: "governing-law", label: "Governing Law" },
  { id: "changes", label: "Changes to Terms" },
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

export default function TermsAndConditionsPage() {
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
          Terms &amp; Conditions
        </h1>
        <p className="text-gray-600 max-w-2xl">
          These Terms govern your access to and use of the BetaPID platform,
          hardware, software, and any related services we provide.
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
          <section id="acceptance">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing or using the BetaPID Tech platform, services,
              hardware, software, or website (collectively the
              &ldquo;Services&rdquo;), you agree to be bound by these Terms
              &amp; Conditions (&ldquo;Terms&rdquo;) and our Privacy Policy.
              If you do not agree, you may not use the Services.
            </p>
          </section>

          <section id="eligibility">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              2. Eligibility
            </h2>
            <p className="text-gray-600 leading-relaxed">
              You must be at least 18 years old and have the legal capacity to
              enter into a binding agreement to use the Services. By using the
              Services, you represent and warrant that you meet these
              requirements and that the information you provide is accurate
              and complete.
            </p>
          </section>

          <section id="user-accounts">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              3. User Accounts
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To access certain features, you must register an account and
              provide accurate, current, and complete information. You agree
              to keep your account information up to date and to notify us
              promptly of any unauthorized use.
            </p>
          </section>

          <section id="account-security">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              4. Account Security
            </h2>
            <Highlight>
              Users are responsible for maintaining the confidentiality of
              their account credentials.
            </Highlight>
            <p className="text-gray-600 leading-relaxed">
              You are responsible for all activities that occur under your
              account. BetaPID is not liable for any loss or damage arising
              from your failure to protect your login credentials.
            </p>
          </section>

          <section id="services-provided">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              5. Services Provided
            </h2>
            <p className="text-gray-600 leading-relaxed">
              BetaPID provides industrial-grade hardware, a cloud-native
              software platform, intelligent automation tooling, and related
              professional services. Specific features, integrations, and
              deliverables depend on the plan or order you purchase.
            </p>
          </section>

          <section id="payments-billing">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              6. Payments and Billing
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Fees for the Services are described in your order, subscription
              plan, or quote. All payments are processed via authorized
              third-party payment providers and may be subject to applicable
              taxes, duties, and currency conversion fees. By submitting
              payment information, you authorize us and our payment providers
              to charge you the applicable amounts.
            </p>
          </section>

          <section id="subscription">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              7. Subscription Services
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Subscriptions renew automatically at the end of each billing
              cycle unless cancelled prior to the renewal date. The renewal
              will be charged at the then-current rate using the payment
              method on file. See our{" "}
              <Link
                href="/cancellation-policy"
                className="text-brand-600 hover:underline"
              >
                Cancellation Policy
              </Link>{" "}
              for details.
            </p>
          </section>

          <section id="ip">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              8. Intellectual Property
            </h2>
            <p className="text-gray-600 leading-relaxed">
              All content, trademarks, software, designs, and materials made
              available through the Services are the property of BetaPID Tech
              or its licensors and are protected by intellectual property
              laws. You are granted a limited, non-exclusive,
              non-transferable license to use the Services in accordance with
              these Terms.
            </p>
          </section>

          <section id="aup">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              9. Acceptable Use Policy
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              You agree to use the Services lawfully and responsibly,
              including:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>Complying with all applicable laws and regulations.</li>
              <li>Respecting the rights and privacy of other users.</li>
              <li>
                Not interfering with the integrity, performance, or security
                of the Services.
              </li>
              <li>
                Using the Services only for the purposes for which they were
                designed.
              </li>
            </ul>
          </section>

          <section id="prohibited">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              10. Prohibited Activities
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              You may not:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>
                Reverse engineer, decompile, or attempt to extract the source
                code of the Services.
              </li>
              <li>
                Use the Services to transmit malware, spam, or unlawful
                content.
              </li>
              <li>
                Bypass or attempt to bypass authentication, billing, or
                rate-limiting mechanisms.
              </li>
              <li>
                Resell or sublicense the Services without our written consent.
              </li>
              <li>
                Use the Services in any way that violates intellectual
                property or privacy rights.
              </li>
            </ul>
          </section>

          <section id="availability">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              11. Service Availability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We strive to keep the Services available at all times but do
              not guarantee uninterrupted operation. The Services may be
              temporarily unavailable due to scheduled maintenance, upgrades,
              or factors beyond our reasonable control.
            </p>
          </section>

          <section id="third-party">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              12. Third-Party Services
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The Services may integrate with or rely on third-party
              platforms, APIs, or hardware. BetaPID is not responsible for
              the availability, accuracy, or content of any third-party
              services and your use of them is governed by their respective
              terms.
            </p>
          </section>

          <section id="liability">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              13. Limitation of Liability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To the maximum extent permitted by law, BetaPID and its
              affiliates shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, or any loss of
              profits, revenue, data, or goodwill arising from your use of,
              or inability to use, the Services.
            </p>
          </section>

          <section id="warranties">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              14. Disclaimer of Warranties
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The Services are provided &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; without warranties of any kind, whether express
              or implied, including warranties of merchantability, fitness for
              a particular purpose, and non-infringement.
            </p>
          </section>

          <section id="indemnification">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              15. Indemnification
            </h2>
            <p className="text-gray-600 leading-relaxed">
              You agree to indemnify and hold harmless BetaPID Tech, its
              affiliates, officers, employees, and agents from any claims,
              damages, liabilities, or expenses arising from your use of the
              Services, your violation of these Terms, or your infringement of
              any third-party rights.
            </p>
          </section>

          <section id="termination">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              16. Suspension and Termination
            </h2>
            <Highlight>
              BetaPID reserves the right to suspend or terminate accounts
              that violate these terms.
            </Highlight>
            <p className="text-gray-600 leading-relaxed">
              We may suspend or terminate your access to the Services at any
              time, with or without notice, if we believe you have violated
              these Terms, engaged in fraudulent or unlawful activity, or
              created risk to BetaPID or other users.
            </p>
          </section>

          <section id="governing-law">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              17. Governing Law
            </h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms are governed by and construed in accordance with the
              laws of the jurisdiction in which BetaPID Tech operates, without
              regard to conflict-of-laws principles. Any disputes arising from
              these Terms shall be subject to the exclusive jurisdiction of
              the competent courts of that jurisdiction.
            </p>
          </section>

          <section id="changes">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              18. Changes to Terms
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We may modify these Terms at any time. When we do, we will
              update the &ldquo;Last updated&rdquo; date above. Your
              continued use of the Services after the changes take effect
              constitutes your acceptance of the revised Terms.
            </p>
          </section>

          <section id="contact">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              19. Contact Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              For questions about these Terms &amp; Conditions, please reach
              out to:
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