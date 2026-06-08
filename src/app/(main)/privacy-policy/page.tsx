"use client";

import { useRouter } from "next/navigation";

const LAST_UPDATED = "January 15, 2026";

type TocItem = {
  id: string;
  label: string;
};

const TOC: TocItem[] = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use", label: "How We Use Information" },
  { id: "payment-processing", label: "Payment Processing" },
  { id: "third-party", label: "Third-Party Services" },
  { id: "data-security", label: "Data Security" },
  { id: "data-retention", label: "Data Retention" },
  { id: "user-rights", label: "User Rights" },
  { id: "childrens-privacy", label: "Children's Privacy" },
  { id: "international", label: "International Data Transfers" },
  { id: "changes", label: "Changes to This Policy" },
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

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Your privacy matters. This policy explains what information we
          collect, how we use it, and the controls you have over your data on
          the BetaPID platform.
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
          <section id="introduction">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              1. Introduction
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              BetaPID Tech (&ldquo;BetaPID&rdquo;, &ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates the industrial
              automation platform available at{" "}
              <a
                href="https://betapid.com"
                className="text-brand-600 hover:underline"
              >
                betapid.com
              </a>{" "}
              and related services (collectively, the
              &ldquo;Services&rdquo;). This Privacy Policy describes how we
              collect, use, store, share, and protect information when you use
              our Services.
            </p>
            <p className="text-gray-600 leading-relaxed">
              By accessing or using the Services, you acknowledge that you
              have read and understood this Privacy Policy. If you do not
              agree with our practices, please discontinue use of the
              Services.
            </p>
          </section>

          <section id="information-we-collect">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              2. Information We Collect
            </h2>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 mt-4">
              Personal Information
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may collect personally identifiable information such as your
              full name, email address, phone number, company name, job title,
              and country of residence when you create an account, contact us,
              or otherwise interact with our Services.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Account Information
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Information associated with your BetaPID account, including
              login credentials (securely hashed), subscription tier,
              organization membership, role assignments, and account
              preferences.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Payment Information
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              When you purchase a subscription or service, our authorized
              payment processors collect billing details such as cardholder
              name, billing address, and transaction metadata.
            </p>
            <Highlight>
              BetaPID does not store complete payment card information.
              Payments are securely processed through authorized third-party
              payment providers.
            </Highlight>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Device Information
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Technical data about the devices you use to access the Services,
              including IP address, browser type and version, operating
              system, device identifiers, time zone, and language settings.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Usage Data
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Information about how you interact with the Services, including
              pages visited, features used, actions performed, dashboards
              viewed, API requests, error logs, and session timestamps.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Cookies and Tracking Technologies
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We use cookies, local storage, and similar technologies to
              authenticate sessions, remember your preferences, measure
              performance, and improve the Services. You can control cookies
              through your browser settings; disabling certain cookies may
              limit functionality.
            </p>
          </section>

          <section id="how-we-use">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              3. How We Use Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              We use the information we collect to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>Provide, operate, maintain, and improve the Services.</li>
              <li>
                Process transactions, manage subscriptions, and send billing
                communications.
              </li>
              <li>
                Authenticate users and prevent unauthorized access or fraud.
              </li>
              <li>Provide technical support and respond to inquiries.</li>
              <li>
                Send service announcements, security alerts, and policy
                updates.
              </li>
              <li>
                Monitor usage trends, perform analytics, and develop new
                features.
              </li>
              <li>
                Comply with applicable laws, regulations, and lawful requests.
              </li>
            </ul>
          </section>

          <section id="payment-processing">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              4. Payment Processing
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              All payments are processed by PCI-DSS compliant third-party
              providers such as SSLCommerz, bKash, Nagad, Stripe, and PayPal.
              When you submit payment details, that information is transmitted
              directly to the payment provider over an encrypted connection.
            </p>
            <p className="text-gray-600 leading-relaxed">
              BetaPID receives only a transaction reference, the status of the
              payment, and metadata required to fulfill your order. We never
              receive or store your full card number, CVV, or PIN.
            </p>
          </section>

          <section id="third-party">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              5. Third-Party Services
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              We work with trusted service providers for hosting, analytics,
              customer support, email delivery, and payment processing. These
              providers may process limited data on our behalf and are
              contractually required to safeguard it and use it only for the
              purposes we specify.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our Services may also contain links to third-party websites. We
              are not responsible for the privacy practices of those external
              sites and encourage you to review their policies independently.
            </p>
          </section>

          <section id="data-security">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              6. Data Security
            </h2>
            <Highlight>
              We use industry-standard security measures to protect user data.
            </Highlight>
            <p className="text-gray-600 leading-relaxed">
              These measures include TLS/SSL encryption in transit, encryption
              at rest for sensitive fields, role-based access controls,
              regular security audits, and continuous monitoring of our
              infrastructure. While no system can be guaranteed 100% secure,
              we work continuously to protect your information against
              unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section id="data-retention">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              7. Data Retention
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We retain personal information only for as long as necessary to
              fulfill the purposes outlined in this Policy, comply with our
              legal obligations, resolve disputes, and enforce our agreements.
              When data is no longer required, we securely delete or anonymize
              it.
            </p>
          </section>

          <section id="user-rights">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              8. User Rights
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Depending on your jurisdiction, you may have the right to:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-gray-600">
              <li>Access the personal information we hold about you.</li>
              <li>
                Request correction of inaccurate or incomplete data.
              </li>
              <li>Request deletion of your personal information.</li>
              <li>
                Object to or restrict certain types of processing.
              </li>
              <li>Request a portable copy of your data.</li>
              <li>
                Withdraw consent for processing where consent was the legal
                basis.
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-3">
              To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:support@betapid.com"
                className="text-brand-600 hover:underline"
              >
                support@betapid.com
              </a>
              .
            </p>
          </section>

          <section id="childrens-privacy">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              9. Children&apos;s Privacy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The Services are intended for users who are at least 18 years of
              age. We do not knowingly collect personal information from
              children under 18. If we become aware of such collection, we
              will delete the information promptly.
            </p>
          </section>

          <section id="international">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              10. International Data Transfers
            </h2>
            <p className="text-gray-600 leading-relaxed">
              BetaPID operates globally, and your information may be
              transferred to and processed in countries other than your
              country of residence. We implement appropriate safeguards,
              including contractual protections, to ensure that your
              information remains protected wherever it is processed.
            </p>
          </section>

          <section id="changes">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              11. Changes to This Policy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect
              changes to our practices, services, or legal requirements. When
              we make material changes, we will revise the &ldquo;Last
              updated&rdquo; date above and, where appropriate, provide
              additional notice through the Services or by email.
            </p>
          </section>

          <section id="contact">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              12. Contact Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data practices, please contact us at:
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