import type { Metadata } from "next";
import Link from "next/link";
import { PRIVACY } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using NovatedScout's novated lease calculator, provider comparison and quote requests.",
  alternates: { canonical: "/terms" },
};

/** Bump whenever the terms' substance changes. */
const TERMS_UPDATED = "2026-12-02";

const SECTIONS = [
  { id: "about", title: "About these terms" },
  { id: "estimates", title: "Estimates and general information only" },
  { id: "providers", title: "Providers and quote requests" },
  { id: "money", title: "How we make money" },
  { id: "use", title: "Using the site" },
  { id: "links", title: "Other websites" },
  { id: "liability", title: "Our liability" },
  { id: "ip", title: "Our content" },
  { id: "changes", title: "Changes and governing law" },
  { id: "contact", title: "Contact" },
];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
}

export default function TermsPage() {
  const email = PRIVACY.contactEmail;
  const contact = email.startsWith("[") ? email : <a href={`mailto:${email}`}>{email}</a>;

  return (
    <div className="page page-narrow">
      <article>
        <header className="intro guide-head">
          <h1 className="headline headline-lg">Terms of use</h1>
          <p className="lede">The rules for using NovatedScout, and what you can and can&apos;t rely on.</p>
          <p className="text-sm">Last updated {formatDate(TERMS_UPDATED)}</p>
        </header>

        <nav className="panel-flush guide-toc mt-lg" aria-label="On this page">
          <p className="label">On this page</p>
          <ol>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <section className="prose guide-section" id="about">
          <h2>About these terms</h2>
          <p>
            NovatedScout is operated by {PRIVACY.operator}
            {PRIVACY.abn ? ` (${PRIVACY.abn})` : ""} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using this site you
            agree to these terms. If you don&apos;t agree, please don&apos;t use the site. Our{" "}
            <Link href="/privacy">privacy policy</Link> explains how we handle personal information.
          </p>
        </section>

        <section className="prose guide-section" id="estimates">
          <h2>Estimates and general information only</h2>
          <p>
            The calculator, comparison, guides and other content are general information. They don&apos;t take your
            full financial situation into account and aren&apos;t financial, tax, legal or credit advice.
          </p>
          <ul>
            <li>
              Costs and savings are estimates based on the details you enter and our assumptions about tax, fees and
              running costs. Your actual lease, tax and take-home pay will differ.
            </li>
            <li>Tax rules, thresholds and provider fees change, and our figures may be out of date.</li>
            <li>
              Before you sign a lease, get a written quote from the provider and consider getting independent advice
              from a licensed financial adviser or tax agent.
            </li>
          </ul>
          <p>We don&apos;t sell, arrange or lend money for leases.</p>
        </section>

        <section className="prose guide-section" id="providers">
          <h2>Providers and quote requests</h2>
          <p>
            Provider details such as rates, fees and features come from the providers or public sources. We try to keep
            them accurate but can&apos;t guarantee they&apos;re complete or current. Listings marked as examples are
            made up to show how the comparison works and don&apos;t represent real businesses.
          </p>
          <p>
            If you request a quote, we send your details to the provider you choose. Any lease, quote or other
            arrangement is between you and that provider, on its terms. We aren&apos;t a party to it and aren&apos;t
            responsible for the provider&apos;s products, service or decisions.
          </p>
        </section>

        <section className="prose guide-section" id="money">
          <h2>How we make money</h2>
          <p>
            The site is free to use. We may be paid a referral fee when you request a quote from or sign up with a
            provider, including through affiliate links. We also show ads. Payments never change the order of results,
            which you control.
          </p>
        </section>

        <section className="prose guide-section" id="use">
          <h2>Using the site</h2>
          <p>You agree not to:</p>
          <ul>
            <li>submit a quote request with someone else&apos;s details or with false information</li>
            <li>send automated or bulk requests, or scrape or copy the site&apos;s content or data</li>
            <li>interfere with the site, its security or other people&apos;s use of it</li>
            <li>use the site for anything unlawful</li>
          </ul>
          <p>We may refuse or remove quote requests, or block access, if we believe these terms have been broken.</p>
        </section>

        <section className="prose guide-section" id="links">
          <h2>Other websites</h2>
          <p>
            The site links to provider websites and shows ads from third parties. We don&apos;t control those sites or
            ads and aren&apos;t responsible for their content, products or privacy practices.
          </p>
        </section>

        <section className="prose guide-section" id="liability">
          <h2>Our liability</h2>
          <p>
            Nothing in these terms excludes, restricts or modifies any right or remedy you have under the Australian
            Consumer Law that can&apos;t lawfully be excluded.
          </p>
          <p>
            Subject to that, the site is provided &ldquo;as is&rdquo;. We don&apos;t promise it will always be
            available or free of errors, and we aren&apos;t liable for any loss arising from your use of the site or
            your reliance on its estimates or provider information. Where our liability can&apos;t be excluded but can
            be limited, it is limited to supplying the relevant service again or paying the cost of having it supplied
            again.
          </p>
        </section>

        <section className="prose guide-section" id="ip">
          <h2>Our content</h2>
          <p>
            The site&apos;s content, design and calculator belong to us or our licensors. You may use them for your own
            personal, non-commercial purposes, but not copy, republish or sell them without our permission.
          </p>
        </section>

        <section className="prose guide-section" id="changes">
          <h2>Changes and governing law</h2>
          <p>
            We may update these terms from time to time and will show the new date at the top. Using the site after a
            change means you accept the updated terms.
          </p>
          <p>
            These terms are governed by the laws of {PRIVACY.governingState}, Australia, and you agree to the
            non-exclusive jurisdiction of its courts.
          </p>
        </section>

        <section className="prose guide-section" id="contact">
          <h2>Contact</h2>
          <p>Questions about these terms? Email {contact}.</p>
        </section>
      </article>
    </div>
  );
}
