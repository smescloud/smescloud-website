import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-4xl bg-white p-10 shadow-soft">
          <h1 className="text-4xl font-semibold text-slate-900">Privacy Policy</h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: 22 September 2026</p>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-600">
            <p>This Privacy Policy explains what personal information SMEsCloud handles, why, and the choices you have. It applies to the SMEsCloud website, enquiries, customer relationships and the operation of our services.</p>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">1. Who We Are</h2>
              <p>SMEsCloud is a managed cloud and application hosting provider serving business customers. For personal information connected with our website, enquiries, billing and the business relationship, SMEsCloud is the organization responsible for that information. You can reach us about privacy matters at <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">2. Scope</h2>
              <p>This policy covers the SMEsCloud website, enquiry and contact forms, sales and onboarding conversations, customer accounts, support interactions, and the operation of our hosted services. It does not cover third-party websites or services that we link to or integrate with, which have their own policies.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">3. Information We Collect</h2>
              <p>We collect information in three ways: information you give us directly, information collected automatically when you use the website or services, and information created while we provide and support the services. The sections below describe each of these.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">4. Information You Provide</h2>
              <p>You may give us the following information through forms, email or conversations with us:</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>name and business or company name;</li>
                <li>business email address, and phone number when you choose to provide it;</li>
                <li>country;</li>
                <li>the content of your enquiry or message;</li>
                <li>your solution requirements, such as workload descriptions, application choices and region preferences; and</li>
                <li>any other information you choose to send us.</li>
              </ul>
              <p className="mt-3">Please do not submit sensitive personal data that is not needed for your request through general enquiry forms.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">5. Information Collected Automatically</h2>
              <p>Where such logging is actually enabled on our website and infrastructure, we may collect technical logs such as IP address, request metadata such as timestamps and requested pages or endpoints, and browser or device data. We also record cookie and privacy preferences where a choice is offered. Logging practices may differ between the website and the hosting infrastructure.</p>
              <p>Our public enquiry forms use Cloudflare Turnstile to help prevent spam and abuse. Cloudflare processes technical information needed for this security check. Turnstile is used for security, not advertising or marketing.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">6. Service and Support Information</h2>
              <p>While providing services we may process support communications, customer account and access information where applicable, service configuration information, billing and business records if and when payment is enabled, and operational and security logs needed to run and protect the platform.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">7. Why We Process Personal Information</h2>
              <p>We process personal information for the following purposes:</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>responding to enquiries and preparing proposals;</li>
                <li>onboarding customers and provisioning services;</li>
                <li>operating the services and providing support;</li>
                <li>maintaining service security and detecting and preventing abuse;</li>
                <li>keeping business and accounting records and meeting legal obligations; and</li>
                <li>improving our documentation and operations using appropriately limited information.</li>
              </ul>
              <p className="mt-3">We do not silently opt you into marketing communications.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">8. Legal Bases Where Applicable</h2>
              <p>Where data-protection law such as the GDPR applies, we rely on the basis that fits the activity: steps you request before entering into a contract; performance of a contract; our legitimate interests in operating, securing and improving a business service, balanced against your rights; compliance with legal obligations; and consent where a specific processing activity actually relies on consent, in which case you can withdraw it at any time. We do not treat consent as the basis for everything we do.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">9. How We Use Information</h2>
              <p>We use the information described above only for the purposes listed in this policy. We do not sell personal information, and we do not use it for cross-context behavioral advertising. If we ever want to use information for a materially different purpose, we will tell you first and, where required, ask for your consent.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">10. Service Providers and Processors</h2>
              <p>We use a limited number of providers to operate our business, such as hosting and infrastructure providers, email and communication systems, and payment or billing providers if and when payment is enabled. These providers process personal information on our behalf under contractual obligations and may use it only to provide their services to us.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">11. Hosting Locations</h2>
              <p>The hosting region for customer workloads is selected and confirmed as part of the service scope. Our website and business systems may be operated in locations different from your hosting region, as described in the International Data Transfers section.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">12. International Data Transfers</h2>
              <p>The region for a hosted service is selected or confirmed as part of the service scope. Some operational processors or support systems may operate in jurisdictions other than your own. Where the law requires safeguards for international transfers, SMEsCloud uses the legally appropriate transfer mechanisms applicable to the relationship. Using this website alone does not mean a specific transfer mechanism, such as EU Standard Contractual Clauses, has been executed for you; where one is required, it is put in place as part of the contractual documentation.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">13. Data Retention</h2>
              <p>We keep personal information only as long as needed for the purposes described in this policy and to meet legal, accounting or reporting obligations. Enquiry data from conversations that do not lead to a customer relationship is kept for a limited period, and customer and billing records are kept for as long as applicable law requires. Data is then deleted or anonymized.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">14. Security</h2>
              <p>We apply reasonable technical and organizational measures appropriate to the information and systems we operate, and we limit access to people who need it for their work. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">15. Cookies and Similar Technologies</h2>
              <p>The website may use cookies and similar technologies for essential operation and, where used, preferences or analytics. Details are in our <Link href="/legal/cookies" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Cookie Policy</Link>.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">16. Marketing Communications</h2>
              <p>We do not subscribe you to marketing communications simply because you contacted us or became a customer. Where we send optional marketing communications, we do so in line with applicable law, and you can opt out at any time by using the unsubscribe method provided or by contacting us. Service-related communications, for example about your account or incidents, are not marketing.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">17. Your Privacy Rights</h2>
              <p>Depending on where you live and which law applies, you may have rights over your personal information, for example to access it, correct it, delete it, restrict or object to certain processing, receive a portable copy, withdraw consent where processing is based on consent, and complain to a competent supervisory authority. To exercise any of these rights, contact us as described in the Contact and Privacy Requests section. We may need to verify your identity and, for business accounts, your authority to act for the business.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">18. European/EEA/UK Rights</h2>
              <p>If the GDPR or the UK GDPR applies to our processing of your personal information, you have the rights of access, rectification, erasure, restriction, objection and data portability, the right to withdraw consent at any time where processing relies on consent, without affecting the lawfulness of processing before withdrawal, and the right to lodge a complaint with your competent supervisory authority.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">19. United States Privacy Rights</h2>
              <p>Depending on your state and whether the relevant law applies, you may have rights to know and access the personal information we hold about you, to request correction or deletion, to opt out of certain processing where applicable, and to not be discriminated against for exercising your rights. SMEsCloud does not sell personal information and does not use it for cross-context behavioral advertising.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">20. Middle East Privacy Rights</h2>
              <p>Data-protection laws in the Middle East vary by jurisdiction, and we aim to handle personal information in line with their common principles: transparent notice about processing, limiting processing to stated purposes, honoring access, correction and deletion requests where applicable, allowing withdrawal of consent where consent is the basis of processing, meeting cross-border transfer requirements, retaining information only as long as necessary followed by secure destruction, and cooperating with complaint mechanisms where the law provides them.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">21. Customer Workload Data</h2>
              <p>Data that customers place on hosted workloads, for example their own users’ data inside an application, is processed by SMEsCloud only to provide the service and according to the customer’s instructions, as summarized on the <Link href="/legal/data-processing" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Data Processing</Link> page. Customers are responsible for the lawfulness of the workload data they choose to host.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">22. SMEsCloud as Controller vs Processor</h2>
              <p>SMEsCloud is the data controller for its own website enquiries, billing, business administration, security records and the support relationship. SMEsCloud acts as a data processor or service provider when it hosts or operates customer workload data on the customer’s instructions. These roles are different, and which obligations apply depends on the role for each processing activity.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">23. Children</h2>
              <p>SMEsCloud services are business services and are not directed at children. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, contact us so that we can delete it.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">24. Changes to This Policy</h2>
              <p>We may update this policy from time to time. The current version is published on this page with its revision date, and material changes are highlighted where practical.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">25. Contact and Privacy Requests</h2>
              <p>For privacy questions or to exercise your rights, email <a href="mailto:support@smescloud.com?subject=Privacy%20Request" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>. Please include only the information needed to identify you and your request. We will respond within a reasonable period and within any deadline required by applicable law.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
