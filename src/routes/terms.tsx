import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Vantarra Technologies" },
      {
        name: "description",
        content:
          "The terms governing the use of vantarra.com and the services provided by Vantarra Technologies — under Nepali law and applicable international frameworks.",
      },
      { property: "og:title", content: "Terms of Service — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "Contract terms, acceptable use, IP, warranties, liability and dispute resolution for Vantarra Technologies.",
      },
      { property: "og:url", content: "https://vantarra.com/terms" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/terms" }],
  }),
  component: TermsPage,
});

const EFFECTIVE = "July 3, 2026";

function TermsPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Legal"
          title="Terms of Service"
          intro={`Effective ${EFFECTIVE}. These terms govern your use of vantarra.com and any services we provide. By using the site or engaging us, you agree to them.`}
        />

        <section className="container-narrow pb-24">
          <div className="mx-auto max-w-3xl space-y-10 text-[15px] leading-relaxed text-foreground/85">

            <Callout>
              This page is app-owned editable content, not a legal
              certification. Signed engagement letters and Statements of Work
              override anything here that conflicts with them. For questions,
              write to{" "}
              <a href="mailto:legal@vantarra.tech" className="underline">legal@vantarra.tech</a>.
            </Callout>

            <Block n="1" title="Who these terms are between">
              <p>
                These terms are a contract between you ("you", "client",
                "user") and Vantarra Technologies ("Vantarra", "we", "us"), a
                studio operating from Nepal. If you accept these terms on
                behalf of a company, you confirm you have authority to bind
                that company.
              </p>
            </Block>

            <Block n="2" title="Governing law">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  These terms are governed by the laws of{" "}
                  <strong>Nepal</strong>, including the{" "}
                  <strong>Contract Act, 2074 (2017)</strong>, the{" "}
                  <strong>Electronic Transactions Act, 2063 (2008)</strong>,
                  the <strong>Consumer Protection Act, 2075 (2018)</strong>,
                  the <strong>Copyright Act, 2059 (2002)</strong>, and the{" "}
                  <strong>Individual Privacy Act, 2075 (2018)</strong>.
                </li>
                <li>
                  Where we provide services to clients or end-users abroad we
                  also comply with international frameworks that apply to
                  them, including <strong>GDPR</strong> (EU/EEA),{" "}
                  <strong>UK GDPR &amp; Data Protection Act 2018</strong>,{" "}
                  <strong>CCPA/CPRA</strong> (California),{" "}
                  <strong>PIPEDA</strong> (Canada), the{" "}
                  <strong>Australian Privacy Act 1988</strong>, and applicable
                  provisions of the <strong>UN Convention on Contracts for
                  the International Sale of Goods (CISG)</strong> where the
                  parties do not exclude it in writing.
                </li>
                <li>
                  Intellectual property is protected under Nepal's Copyright
                  Act, the <strong>Patent, Design and Trade Mark Act, 2022
                  (1965)</strong>, and international treaties Nepal is a party
                  to including the <strong>Berne Convention</strong>,{" "}
                  <strong>Paris Convention</strong> and the{" "}
                  <strong>WTO TRIPS Agreement</strong>.
                </li>
              </ul>
            </Block>

            <Block n="3" title="Services and Statements of Work">
              <p>
                Specific engagements are described in a Statement of Work
                (SOW), proposal or order form signed by both parties. Each
                SOW incorporates these terms by reference. If an SOW
                conflicts with these terms, the SOW controls for that
                engagement.
              </p>
            </Block>

            <Block n="4" title="Fees, invoicing and taxes">
              <ul className="list-disc space-y-2 pl-5">
                <li>Fees, milestones and currency are set out in each SOW.</li>
                <li>Invoices are payable within 14 days unless otherwise agreed.</li>
                <li>Late payments accrue interest at the maximum rate permitted by law.</li>
                <li>Prices exclude VAT and other applicable taxes; you are responsible for taxes lawfully due in your jurisdiction.</li>
                <li>We may suspend delivery for overdue invoices after written notice.</li>
              </ul>
            </Block>

            <Block n="5" title="Intellectual property">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  On full payment we assign to you the custom deliverables
                  created specifically for your project, subject to any
                  third-party licences (e.g. open-source, fonts, stock media).
                </li>
                <li>
                  We retain ownership of our pre-existing tools, frameworks,
                  boilerplate and know-how, and grant you a perpetual,
                  worldwide, non-exclusive licence to use them as embedded in
                  your deliverables.
                </li>
                <li>
                  You grant us permission to reference your project publicly
                  (name, logo, screenshots, case study) unless the SOW says
                  otherwise.
                </li>
                <li>
                  You warrant that any content you supply does not infringe
                  third-party rights.
                </li>
              </ul>
            </Block>

            <Block n="6" title="Acceptable use">
              <p>You agree not to use the site or our services to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Violate Nepali law or any law applicable to you.</li>
                <li>Send spam, malware or engage in phishing.</li>
                <li>Attempt unauthorised access to systems or data, contrary to Sections 44–52 of the Electronic Transactions Act, 2063.</li>
                <li>Infringe intellectual property or privacy rights of others.</li>
                <li>Publish content that is unlawful, defamatory, obscene, or that incites hatred or violence.</li>
              </ul>
            </Block>

            <Block n="7" title="Confidentiality">
              <p>
                Each party will keep the other's non-public information
                confidential and use it only to perform under the SOW.
                Confidentiality obligations survive termination for three (3)
                years, or longer where the law requires.
              </p>
            </Block>

            <Block n="8" title="Data protection">
              <p>
                Our handling of personal data is described in our{" "}
                <a href="/privacy" className="underline">Privacy Policy</a>.
                Where we process personal data on your behalf we sign a Data
                Processing Agreement (DPA) that reflects the Individual
                Privacy Act, 2075 and, where relevant, GDPR Article 28.
              </p>
            </Block>

            <Block n="9" title="Warranties and disclaimers">
              <ul className="list-disc space-y-2 pl-5">
                <li>We warrant that services will be performed with reasonable skill and care.</li>
                <li>
                  Except as expressly stated, the site and services are
                  provided "as is" without warranties of merchantability,
                  fitness for a particular purpose, or non-infringement, to
                  the extent permitted by law.
                </li>
                <li>
                  We do not warrant uninterrupted or error-free operation of
                  third-party platforms (hosting, payment, email) integrated
                  at your request.
                </li>
              </ul>
            </Block>

            <Block n="10" title="Limitation of liability">
              <p>
                To the maximum extent permitted by law, neither party is
                liable for indirect, incidental, special, consequential or
                punitive damages, or lost profits or data. Our total
                aggregate liability arising out of or relating to an
                engagement is limited to the fees you paid us under the
                relevant SOW in the twelve (12) months preceding the claim.
                Nothing in these terms limits liability that cannot be
                excluded under Nepali law, including liability for fraud,
                wilful misconduct, or death or personal injury caused by
                negligence.
              </p>
            </Block>

            <Block n="11" title="Indemnity">
              <p>
                Each party will defend and indemnify the other against
                third-party claims arising from its breach of these terms,
                infringement of intellectual property, or violation of
                applicable law, subject to prompt notice, reasonable
                cooperation, and sole control of the defence by the
                indemnifying party.
              </p>
            </Block>

            <Block n="12" title="Term and termination">
              <ul className="list-disc space-y-2 pl-5">
                <li>Either party may terminate an SOW for convenience with 14 days' written notice; you pay for work completed up to the effective date.</li>
                <li>Either party may terminate immediately for material breach not cured within 15 days of written notice, or for insolvency.</li>
                <li>Sections that by their nature should survive termination (IP, payment, confidentiality, liability, governing law) will survive.</li>
              </ul>
            </Block>

            <Block n="13" title="Force majeure">
              <p>
                Neither party is liable for delay or failure to perform due to
                events beyond its reasonable control, including natural
                disasters, war, civil unrest, government action, epidemics or
                widespread infrastructure failures. The affected party will
                notify the other and mitigate impact where possible.
              </p>
            </Block>

            <Block n="14" title="Dispute resolution">
              <ul className="list-disc space-y-2 pl-5">
                <li>The parties will first attempt to resolve any dispute through good-faith negotiation for 30 days.</li>
                <li>
                  Unresolved disputes will be finally settled by arbitration
                  in <strong>Kathmandu, Nepal</strong> under the{" "}
                  <strong>Arbitration Act, 2055 (1999)</strong> by a sole
                  arbitrator appointed by mutual agreement, in English.
                </li>
                <li>
                  The seat of arbitration is Nepal. Nothing prevents either
                  party from seeking urgent injunctive relief from a court of
                  competent jurisdiction.
                </li>
                <li>
                  For consumers in the EU/UK, mandatory local consumer
                  protection rights are not affected by this clause.
                </li>
              </ul>
            </Block>

            <Block n="15" title="Miscellaneous">
              <ul className="list-disc space-y-2 pl-5">
                <li>These terms plus the SOW form the entire agreement between the parties on the subject.</li>
                <li>If any provision is unenforceable, the rest remains in effect.</li>
                <li>Neither party may assign this agreement without the other's written consent, except to a successor in a merger or sale of substantially all assets.</li>
                <li>Notices must be in writing and sent to the email addresses on file.</li>
              </ul>
            </Block>

            <Block n="16" title="Contact">
              <p>
                Vantarra Technologies — Kathmandu, Nepal.<br />
                Email: <a href="mailto:legal@vantarra.tech" className="underline">legal@vantarra.tech</a>
              </p>
            </Block>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-3 flex items-baseline gap-3">
        <span className="text-xs font-mono text-muted-foreground">{n.padStart(2, "0")}</span>
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-muted/40 p-5 text-sm text-muted-foreground">
      {children}
    </div>
  );
}
