import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-4xl bg-white p-10 shadow-soft">
          <h1 className="text-4xl font-semibold text-slate-900">Terms of Service</h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: 21 September 2026</p>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-600">
            <p>These Terms of Service set the general conditions for using the SMEsCloud website and services. For any paid service, the agreement consists of these Terms together with the applicable plan, quote, Order Form or written service description, and that document prevails for that service if there is a conflict.</p>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">1. Agreement and Scope</h2>
              <p>These Terms apply to the SMEsCloud website and to the managed services SMEsCloud agrees to provide to your business. A binding service scope exists only when a plan, quote, Order Form or written service description has been agreed. General information on the website does not by itself create a service commitment.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">2. Business Use</h2>
              <p>SMEsCloud services are offered for business and organizational use, not for personal or consumer use. By requesting a quote, placing an order or using the services, you confirm that you act on behalf of a business and that you are authorized to accept these Terms for it.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">3. SMEsCloud Services</h2>
              <p>SMEsCloud provides managed application hosting, managed business applications, managed Kubernetes namespace services, and related infrastructure operations and support. The exact specification of each service, including included layers, resources, limits and options, is defined by the applicable plan, quote, Order Form or written service description. Website feature overviews are general and do not guarantee that a specific feature is included in every plan.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">4. Quotes, Orders and Service Scope</h2>
              <p>A quote or order describes what is included: the application or workload, the selected plan, allocated resources, the hosting region where relevant, and the fees. Only what is stated there is in scope. Work outside the agreed scope, for example migrations, custom development or application-level changes, requires separate written agreement and may be charged separately.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">5. Provisioning and Service Activation</h2>
              <p>Services are provisioned after an order is accepted and any required requirements assessment is complete. Activation and delivery dates are good-faith estimates and not fixed commitments, unless a specific date is confirmed in writing. SMEsCloud may need accurate technical and business information from you before provisioning can begin.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">6. Customer Accounts and Access</h2>
              <p>You are responsible for the accuracy of your account and billing information, for the people you authorize to access the services, and for keeping credentials confidential. Actions taken through your accounts or credentials are treated as your actions. Tell us promptly if you suspect unauthorized access.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">7. Customer Responsibilities</h2>
              <p>Unless explicitly included in the SMEsCloud scope for your service, you are responsible for your application content, for lawful use of the services, for the accuracy and legality of your business data, and for application-level configuration. You are also responsible for your own users and access management, your integrations, and for holding the rights and licences for the software and data you use.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">8. Shared Responsibility</h2>
              <p>Managed services follow a shared responsibility model. SMEsCloud is responsible only for the infrastructure and managed layers identified in the applicable plan, quote, Order Form or service description. Everything above those layers, including your application code, content and business processes, remains your responsibility unless explicitly agreed otherwise in writing.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">9. Acceptable Use</h2>
              <p>All use of the services must comply with the SMEsCloud <Link href="/legal/acceptable-use" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Acceptable Use Policy</Link>, which forms part of these Terms. Serious or repeated violations may lead to suspension or termination as described in these Terms.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">10. Domains and Certificates</h2>
              <p>Domain names remain your responsibility unless a service explicitly includes domain management: you handle registration, renewal and registrar decisions, and the DNS configuration needed for the service. Where a service includes TLS certificate issuance, certificates are provisioned and renewed as described for that service.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">11. Customer Software and Container Images</h2>
              <p>When you supply software, application code or container images, you confirm that you hold the necessary rights and licences, and you remain responsible for their content, security and behaviour. SMEsCloud may refuse to run software that poses a security or stability risk to the platform.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">12. Third-Party and Open-Source Software</h2>
              <p>Third-party and open-source applications deployed as part of a service remain subject to their own licences and terms. SMEsCloud does not grant you rights in that software beyond what its licence allows, and the applicable vendor or project terms continue to apply to your use of it.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">13. Resource Allocation and Capacity</h2>
              <p>Compute, memory, storage and bandwidth are allocated according to the applicable plan or order. Usage consistently above the agreed allocation may require a plan upgrade or a separate capacity agreement. SMEsCloud may apply reasonable limits to protect shared infrastructure.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">14. Data and Customer Content</h2>
              <p>You keep all rights to your data and content. You grant SMEsCloud only the rights needed to host, process and operate the services for you. You are responsible for having a lawful basis for the data you place on the services.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">15. Hosting Location and Region Selection</h2>
              <p>The hosting region for a service is confirmed during the requirements assessment or as part of the order. Not every region, provider or service is available at all times, and dedicated regional capacity may require a separate agreement. The region confirmed for your service forms part of the agreed service scope.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">16. Backups and Recovery</h2>
              <p>Backup, restore and recovery arrangements, including any frequency, retention or recovery objectives, are only those explicitly stated in the applicable plan or order. Where your plan does not state them, you should keep your own exports and backups of important data.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">17. Monitoring and Maintenance</h2>
              <p>Infrastructure and managed layers are monitored as described in the applicable service. Maintenance may be required from time to time, and planned maintenance is communicated in advance where practical. Emergency security maintenance may be carried out without the normal notice where reasonably necessary to protect the platform or customers.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">18. Support</h2>
              <p>Support is provided through the channels, scope and response targets stated in the applicable plan or order. Support covers the managed layers of the service; application-level development or debugging is not included unless explicitly agreed.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">19. Security</h2>
              <p>SMEsCloud applies reasonable technical and organizational measures to the layers it operates. Security is shared: you remain responsible for the security of your application code, credentials, endpoints and user access. Suspected vulnerabilities or incidents affecting the services can be reported to <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">20. Fees, Taxes and Payment</h2>
              <p>Fees, billing cycles and payment terms are set out in the applicable quote or order, and applicable taxes are added where required by law. Quotes may be time-limited. Materially late or missing payment may lead to suspension or termination of the affected service as described in these Terms.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">21. Service Changes</h2>
              <p>SMEsCloud may improve, update or modify services, for example for security, performance or provider changes. Where a change would materially reduce a paid service during its current term, SMEsCloud will act reasonably, which may include advance notice or a comparable alternative.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">22. Suspension</h2>
              <p>SMEsCloud may suspend a service, in whole or in part, where reasonably necessary: for material non-payment, to address a security risk, to stop unlawful activity or a serious violation of the Acceptable Use Policy, or where required by law. Where practical, we will give notice and an opportunity to resolve the issue before suspending.</p>
            </section>
            <section id="cancellation-termination-and-refunds" className="scroll-mt-24">
              <h2 className="text-xl font-semibold text-slate-900">23. Cancellation, Termination and Refunds</h2>
              <p>The cancellation method for a service may be specified by the applicable plan or order, for example written notice to a stated contact. Unless the plan or order says otherwise, cancelling a service generally stops the future renewal of the service rather than reversing service that has already been provided.</p>
              <p className="mt-3">Services that have already been consumed or provisioned, and setup work that has been completed, are generally not refundable unless the Order Form or mandatory law provides otherwise. Where a quote or order specifically promises a refund, that promise overrides this general rule. Mandatory statutory rights that cannot lawfully be excluded remain unaffected.</p>
              <p className="mt-3">SMEsCloud may suspend or terminate a service for material non-payment, a security risk, unlawful activity or a serious violation of the Acceptable Use Policy.</p>
              <p className="mt-3">When a service ends, you will be given a reasonable opportunity to export your data where this is practical and legally and security-wise permitted. Retention and deletion after termination follow the applicable service terms and SMEsCloud privacy and data-processing obligations.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">24. Data Export and Offboarding</h2>
              <p>Before or at the end of a service, you may request an export of your data in a reasonable format. Offboarding assistance beyond a standard export, for example assisted migration, may be scoped and quoted separately. After the applicable retention window, remaining data is deleted or anonymized in line with the service terms and privacy obligations.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">25. Intellectual Property</h2>
              <p>SMEsCloud keeps all rights in its platform, branding, documentation and tooling. You keep all rights in your applications, content and data. These Terms do not transfer ownership of either side’s intellectual property; each side receives only the limited rights needed to provide or use the services.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">26. Confidentiality</h2>
              <p>Each party will keep the other party’s non-public business and technical information confidential and use it only for the purpose of the service relationship. This does not apply to information that is public, already lawfully known, independently developed, or required to be disclosed by law.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">27. Privacy and Data Processing</h2>
              <p>Personal information is handled as described in the SMEsCloud <Link href="/legal/privacy" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Privacy Policy</Link>. How customer workload data is processed is summarized on the <Link href="/legal/data-processing" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Data Processing</Link> page. Where a signed Data Processing Addendum is required for your workloads, one can be requested as described on that page.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">28. Warranties and Service Limitations</h2>
              <p>SMEsCloud provides the services with reasonable skill and care. Uptime, backup, recovery and support commitments are only those explicitly stated in the applicable plan or order. To the extent permitted by law, all other warranties and conditions are excluded, and the website alone does not create service-level commitments.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">29. Limitation of Liability</h2>
              <p>To the extent permitted by applicable law, neither party is liable for indirect or consequential losses, such as lost profits or lost business, arising from the services. Any liability caps or additional exclusions are set out in the applicable Order Form or service agreement. Nothing in these Terms limits liability that cannot lawfully be limited.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">30. Indemnification</h2>
              <p>To the extent permitted by law, you will indemnify SMEsCloud against third-party claims arising from your content, your software, or your unlawful use of the services. SMEsCloud will notify you of such a claim and reasonably cooperate in its handling.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">31. Force Majeure</h2>
              <p>Neither party is liable for delay or failure caused by events beyond its reasonable control, for example natural disasters, war, large-scale network or provider failures, or government action, provided the affected party acts reasonably to limit the impact.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">32. Changes to Terms</h2>
              <p>SMEsCloud may update these Terms from time to time, and the current version is published on this page with its revision date. Updates apply to ongoing services going forward and do not change the signed terms of an existing Order Form for its current term, unless a change is required for legal or security reasons.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">33. Governing Terms and Applicable Law</h2>
              {/* TODO(owner/legal): Replace this section with the final contracting entity and governing jurisdiction before broad paid commercial rollout. This placeholder intentionally names no jurisdiction. */}
              <p>The governing law and dispute forum applicable to a paid service will be identified in the applicable Order Form, service agreement, or other contracting document. Mandatory rights that cannot lawfully be excluded remain unaffected.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">34. Contact</h2>
              <p>Questions about these Terms can be sent to <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
