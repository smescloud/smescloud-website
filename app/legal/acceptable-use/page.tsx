import Link from "next/link";

export default function AcceptableUsePage() {
  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-4xl bg-white p-10 shadow-soft">
          <h1 className="text-4xl font-semibold text-slate-900">Acceptable Use Policy</h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: 21 September 2026</p>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-600">
            <p>This Acceptable Use Policy defines what is not allowed on SMEsCloud services. It exists to keep the platform lawful, secure and reliable for everyone, and it forms part of the <Link href="/legal/terms" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Terms of Service</Link>.</p>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">1. Purpose</h2>
              <p>This policy sets out prohibited behavior on SMEsCloud services. It focuses on legality, security and the protection of shared infrastructure, and it applies to all customers and their users.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">2. Lawful Use</h2>
              <p>You may only use the services for lawful purposes. You must not use them to carry out, support or facilitate activity that is unlawful in your jurisdiction, in the jurisdiction where the service is hosted, or in the jurisdiction of affected third parties.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">3. Security and Abuse</h2>
              <p>You must not attack, probe, compromise or attempt to compromise the security or integrity of any system, whether operated by SMEsCloud, other customers or third parties, and you must not use the services to harm or attempt to harm others.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">4. Malware</h2>
              <p>You must not create, host, distribute or intentionally execute malware, ransomware, spyware or other malicious software, and you must not intentionally host malicious payloads.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">5. Credential Theft and Phishing</h2>
              <p>You must not use the services for phishing, credential theft, deceptive impersonation, or the collection of passwords or personal data by deceptive means.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">6. Network Abuse and Scanning</h2>
              <p>You must not probe, scan or test the vulnerability of networks or systems without authorization, operate botnets or command-and-control infrastructure, or launch attacks against third parties. Authorized security testing of your own deployments must be coordinated with SMEsCloud in advance where it may affect shared infrastructure.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">7. Spam and Messaging Abuse</h2>
              <p>You must not use the services to send unsolicited bulk messages, operate open mail relays, or otherwise engage in spam or messaging abuse.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">8. Denial of Service</h2>
              <p>You must not launch, participate in or facilitate denial-of-service or distributed denial-of-service activity against any target.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">9. Cryptocurrency Mining</h2>
              <p>You must not use the services for cryptocurrency mining or similar proof-of-resource workloads unless this is explicitly authorized in your plan or order.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">10. Resource Abuse</h2>
              <p>You must not deliberately consume resources in a way that materially harms shared infrastructure or degrades the service for other customers, for example through deliberate resource exhaustion or abusive workloads designed to stress the platform.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">11. Intellectual Property</h2>
              <p>You must not host, distribute or link to content that infringes intellectual property rights, or use the services for the unauthorized distribution of copyrighted material.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">12. Illegal Content</h2>
              <p>You must not host, store or distribute content whose possession or distribution is prohibited by applicable law.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">13. Abusive Automation</h2>
              <p>You must not use bots, scrapers or other automation in ways that abuse third-party services, evade their controls, or generate fraudulent activity, for example fake account creation, click fraud or credential stuffing.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">14. Attempts to Circumvent Platform Controls</h2>
              <p>You must not attempt to bypass or defeat quotas, plan limits, security controls, isolation boundaries or billing mechanisms, or access resources or data that are not yours.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">15. Prohibited Resale/Access Sharing Where Not Authorized</h2>
              <p>You must not resell, sublease or share access to the services with third parties unless your plan or a written agreement with SMEsCloud explicitly authorizes it.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">16. Customer Security Responsibilities</h2>
              <p>You are responsible for keeping your applications, dependencies, credentials and access controls secure, for applying updates within your scope, and for promptly addressing vulnerabilities in the layers you control.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">17. Investigation</h2>
              <p>SMEsCloud may investigate suspected violations of this policy and may inspect traffic, logs or hosted content to the extent reasonably necessary and legally permitted to confirm or stop abuse.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">18. Suspension</h2>
              <p>SMEsCloud may suspend or restrict a service immediately where reasonably necessary to stop ongoing abuse or to protect the platform or third parties, and may terminate a service for serious or repeated violations. Where practical, we will notify you and give you an opportunity to remediate first.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">19. Reporting Abuse</h2>
              <p>To report abuse involving SMEsCloud services, contact <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a> with as much detail as practical, such as timestamps, IP addresses and logs. We review reports and act where they are substantiated.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-slate-900">20. Changes</h2>
              <p>SMEsCloud may update this policy from time to time. The current version is published on this page with its revision date. Continued use of the services after an update takes effect means you accept the updated policy.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
