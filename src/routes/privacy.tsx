import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Vantarra Technologies" },
      {
        name: "description",
        content:
          "How Vantarra Technologies collects, uses, stores and protects personal data — aligned with Nepal's Individual Privacy Act 2075 and international frameworks like GDPR and CCPA.",
      },
      { property: "og:title", content: "Privacy Policy — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "Our privacy practices under Nepal's Individual Privacy Act 2075, GDPR, CCPA and other international laws.",
      },
      { property: "og:url", content: "https://vantarra.com/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/privacy" }],
  }),
  component: PrivacyPage,
});

const EFFECTIVE = "July 3, 2026";

function PrivacyPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Legal"
          title="Privacy Policy"
          intro={`Effective ${EFFECTIVE}. This page is maintained by Vantarra Technologies to explain what data we collect, why we collect it, and the rights you have under Nepali and international law.`}
        />

        <section className="container-narrow pb-24">
          <div className="prose-legal mx-auto max-w-3xl space-y-10 text-[15px] leading-relaxed text-foreground/85">

            <Callout>
              This page is app-owned editable content, not an independent legal
              certification. It is written in plain language and is not a
              substitute for advice from a qualified lawyer in your
              jurisdiction. For questions, write to{" "}
              <a href="mailto:privacy@vantarra.tech" className="underline">privacy@vantarra.tech</a>.
            </Callout>

            <Block n="1" title="Who we are">
              <p>
                Vantarra Technologies ("Vantarra", "we", "us", "our") is a
                digital studio registered in Nepal, providing web development,
                custom software, mobile applications, cloud, AI and
                cybersecurity services. We act as a <em>data controller</em> for
                information collected through vantarra.com and as a{" "}
                <em>data processor</em> for information our clients ask us to
                handle on their behalf.
              </p>
            </Block>

            <Block n="2" title="Laws that apply to this policy">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>Nepal — The Individual Privacy Act, 2075 (2018)</strong>{" "}
                  and the Individual Privacy Regulation, 2077 (2020), which
                  protect personal information, family, residence, documents,
                  data, correspondence, character and reputation.
                </li>
                <li>
                  <strong>Nepal — The Electronic Transactions Act, 2063 (2008)</strong>{" "}
                  governing electronic records, digital signatures and cyber
                  offences.
                </li>
                <li>
                  <strong>Nepal — The Consumer Protection Act, 2075 (2018)</strong>{" "}
                  covering consumer rights and complaint procedures.
                </li>
                <li>
                  <strong>Constitution of Nepal — Article 28</strong>,
                  guaranteeing the right to privacy of person, residence,
                  property, documents, data, correspondence and reputation.
                </li>
                <li>
                  <strong>European Union — GDPR (Regulation 2016/679)</strong>{" "}
                  where we process data of individuals in the EU/EEA.
                </li>
                <li>
                  <strong>United Kingdom — UK GDPR and Data Protection Act 2018</strong>.
                </li>
                <li>
                  <strong>United States — CCPA/CPRA (California)</strong> and
                  other US state privacy laws where applicable.
                </li>
                <li>
                  <strong>Canada — PIPEDA</strong>, <strong>Australia — Privacy Act 1988</strong>,{" "}
                  and equivalent frameworks in jurisdictions where our clients
                  or their users are located.
                </li>
              </ul>
              <p>
                Where any law grants you stronger rights than this policy
                describes, that law prevails.
              </p>
            </Block>

            <Block n="3" title="What we collect">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong>You give us:</strong> name, email, phone, company,
                  project brief, budget range, and anything you send through
                  our contact or planner forms.
                </li>
                <li>
                  <strong>Automatically:</strong> IP address, browser and device
                  info, referring URL, pages visited, and timestamps — collected
                  through server logs and privacy-respecting analytics.
                </li>
                <li>
                  <strong>From clients (as processor):</strong> end-user data
                  our clients store in systems we build or maintain, under a
                  separate Data Processing Agreement (DPA).
                </li>
                <li>
                  <strong>We do not knowingly collect</strong> data from
                  children under 13 (or 16 in the EU) without verifiable
                  parental consent.
                </li>
              </ul>
            </Block>

            <Block n="4" title="Why we process it (legal bases)">
              <p>Under GDPR / UK GDPR we rely on:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li><strong>Consent</strong> — for marketing emails and non-essential cookies.</li>
                <li><strong>Contract</strong> — to answer proposals and deliver work you engage us for.</li>
                <li><strong>Legal obligation</strong> — tax, accounting, and lawful requests from authorities in Nepal and abroad.</li>
                <li><strong>Legitimate interests</strong> — securing our systems, improving our services, and preventing fraud, balanced against your rights.</li>
              </ul>
              <p>
                Under Nepal's Individual Privacy Act, we collect and use your
                personal information only with your consent or where the law
                permits, and only to the extent needed for the stated purpose
                (Sections 3, 4 and 12).
              </p>
            </Block>

            <Block n="5" title="Cookies and tracking">
              <p>
                We use a small number of first-party cookies that are essential
                for the site to function, plus optional analytics that measure
                traffic patterns in aggregate. You can refuse or delete
                cookies through your browser settings. Where required by law
                we ask for consent before setting non-essential cookies.
              </p>
            </Block>

            <Block n="6" title="Sharing and subprocessors">
              <p>We do not sell personal data. We share it only with:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Hosting, email, analytics and payment providers acting as our processors under written contracts.</li>
                <li>Professional advisers (accountants, lawyers) bound by confidentiality.</li>
                <li>Authorities where compelled by a valid Nepali order or by a foreign order recognised under Nepali law and international mutual legal assistance frameworks.</li>
              </ul>
            </Block>

            <Block n="7" title="International transfers">
              <p>
                Some of our tools are hosted outside Nepal. Where we transfer
                personal data to another country we rely on: your consent,
                contractual necessity, or — for EU/UK data — Standard
                Contractual Clauses and, where relevant, supplementary
                measures. We assess each provider's security posture before
                sharing personal data.
              </p>
            </Block>

            <Block n="8" title="How long we keep it">
              <p>
                We retain personal data only as long as needed for the purpose
                we collected it, or as required by law (typically up to seven
                years for tax and accounting records under Nepali law). Project
                artefacts are archived per the contract with each client.
              </p>
            </Block>

            <Block n="9" title="Security">
              <p>
                We apply technical and organisational measures appropriate to
                the risk: encryption in transit (TLS), access control on a
                need-to-know basis, secure secret storage, dependency and
                vulnerability scanning, and periodic review. No system is
                perfectly secure; if a breach affects your data we will notify
                you and the relevant authority as required by applicable law.
              </p>
            </Block>

            <Block n="10" title="Your rights">
              <p>Depending on where you live, you may have the right to:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Access the personal data we hold about you.</li>
                <li>Correct inaccurate or incomplete data.</li>
                <li>Delete data ("right to be forgotten") where the law permits.</li>
                <li>Restrict or object to certain processing.</li>
                <li>Withdraw consent at any time (without affecting past lawful processing).</li>
                <li>Data portability — receive your data in a machine-readable format.</li>
                <li>Lodge a complaint with a supervisory authority (in Nepal, the National Information Commission or the relevant court under the Individual Privacy Act).</li>
              </ul>
              <p>
                To exercise any right, write to{" "}
                <a href="mailto:privacy@vantarra.tech" className="underline">privacy@vantarra.tech</a>.
                We respond within 30 days.
              </p>
            </Block>

            <Block n="11" title="Changes to this policy">
              <p>
                We may update this policy to reflect new services, legal
                changes or better practices. Material changes will be posted
                here with a new effective date.
              </p>
            </Block>

            <Block n="12" title="Contact">
              <p>
                Vantarra Technologies — Kathmandu, Nepal.<br />
                Email: <a href="mailto:privacy@vantarra.tech" className="underline">privacy@vantarra.tech</a>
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
