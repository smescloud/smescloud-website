import Link from "next/link";

export default function DataProcessingPage() {
  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-4xl bg-white p-10 shadow-soft">
          <h1 className="text-4xl font-semibold text-slate-900">Data Processing</h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: 21 September 2026</p>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-600">
            <p>This page explains how SMEsCloud handles customer workload data from a data-protection perspective, the roles each party plays, and how to request a Data Processing Addendum.</p>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">1. Purpose of This Page</h2>
              <p>This page is an informational summary of how SMEsCloud processes personal data when providing managed services. It is not a replacement for individually required signed contractual documentation. Where your legal obligations require a signed Data Processing Addendum or similar document, that signed document governs.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">2. Controller and Processor Roles</h2>
              <p>When you host workloads with SMEsCloud, you, the customer, are generally the data controller for the personal data inside your applications: you decide what data is collected and why. SMEsCloud acts as a data processor, or service provider, for that workload data, processing it on your behalf. For its own website enquiries, billing, business administration and security records, SMEsCloud is the controller, as described in the <Link href="/legal/privacy" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Privacy Policy</Link>.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">3. Processing on Instructions</h2>
              <p>SMEsCloud processes customer workload data only to deliver the agreed services and according to the customer’s documented instructions, for example hosting, operating, backing up and restoring the workloads covered by your plan or order. SMEsCloud does not use workload data for its own purposes, does not sell it, and does not use it for advertising.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">4. Confidentiality</h2>
              <p>Personnel and providers involved in operating the services are bound by confidentiality obligations, and access to workload data is limited to what is needed to run and support the service.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">5. Security Measures</h2>
              <p>SMEsCloud applies reasonable technical and organizational measures to the layers it operates, such as access control, isolation, patching of managed components and security logging, proportionate to the service described in your plan or order. Security is shared: application-level security in the layers you control remains your responsibility.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">6. Subprocessors</h2>
              <p>SMEsCloud uses subprocessors to deliver the services, for example the underlying hosting or infrastructure provider for your confirmed region, and communication or support tooling. Subprocessors are engaged under contractual obligations and may process data only to provide their part of the service. The subprocessors relevant to a service can be identified as part of the service documentation or on request.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">7. Assistance with Data Subject Requests</h2>
              <p>Where applicable law requires it and the request concerns data we process on your behalf, SMEsCloud will provide reasonable assistance, within the limits of the technical capabilities of the service, so that you can respond to data subject requests. If we receive a request about your workload data directly, we will point the requester to you where practical.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">8. Incident Cooperation</h2>
              <p>If a security incident affecting the managed layers results in a personal-data breach relevant to your workloads, SMEsCloud will cooperate with you as reasonably required, including sharing the information we actually have about the incident, so that you can meet any notification obligations you have.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">9. International Transfers</h2>
              <p>Workload data is hosted in the region confirmed for your service. Where operational processors or support systems involve processing in other jurisdictions and applicable law requires transfer safeguards, SMEsCloud uses the legally appropriate transfer mechanisms for the relationship, as described in the Privacy Policy.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">10. Data Return and Deletion</h2>
              <p>At the termination of a service, you are given a reasonable opportunity to export your data where practical and legally and security-wise permitted, and remaining workload data is deleted after the applicable retention window, as described in the <Link href="/legal/terms" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Terms of Service</Link>.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">11. Customer Responsibilities</h2>
              <p>As controller, you are responsible for the lawfulness of the workload data you host, for having a valid legal basis and providing required notices to your own users, for the accuracy of the data, and for ensuring that your instructions to SMEsCloud are themselves lawful. You should not place data on the services that the agreed service is not designed or contracted to handle.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">12. Data Processing Addendum</h2>
              <p>Some customers are required by law or by their own obligations to have a signed Data Processing Addendum in place. Customers that require a Data Processing Addendum can contact <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>. A Data Processing Addendum takes effect only when it has been agreed and signed by both parties; the existence of this page does not mean one has been executed.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">13. Contact</h2>
              <p>Questions about data processing can be sent to <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
