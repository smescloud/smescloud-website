import Link from "next/link";

export default function CookiePolicyPage() {
  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-4xl bg-white p-10 shadow-soft">
          <h1 className="text-4xl font-semibold text-slate-900">Cookie Policy</h1>
          <p className="mt-2 text-xs text-slate-400">Last updated: 22 September 2026</p>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-600">
            <p>This Cookie Policy explains the browser storage used by the SMEsCloud website. It should be read with our <Link href="/legal/privacy" prefetch={false} className="text-brand-600 underline underline-offset-2 hover:text-brand-700">Privacy Policy</Link>.</p>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">1. Current Cookie and Tracking Status</h2>
              <p>SMEsCloud currently does not use advertising or marketing cookies on this website. The repository does not include Google Analytics, Google Tag Manager, Meta Pixel, Hotjar, Microsoft Clarity, or similar marketing tracking scripts.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">2. Necessary Browser Storage</h2>
              <p>The website may use necessary browser storage to operate the site and remember privacy preferences. This includes local browser storage used to remember that you have dismissed the first-visit privacy notice.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">3. Preference Storage</h2>
              <p>When you acknowledge the privacy notice, the site stores a small localStorage preference record under a versioned key. This record keeps the notice from appearing on every visit and is designed so analytics and marketing categories can be added later if SMEsCloud introduces optional tracking in the future.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">4. Analytics and Marketing</h2>
              <p>Analytics and marketing categories are currently disabled because the website does not use optional analytics or advertising trackers. If optional tracking is added later, this policy and the privacy notice will be updated before those categories are used.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">5. Managing Preferences</h2>
              <p>You can reopen the privacy notice from the Cookie settings link in the footer. You can also clear this website&apos;s local storage in your browser to reset the notice.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-900">6. Contact</h2>
              <p>Questions about this Cookie Policy can be sent to <a href="mailto:support@smescloud.com" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">support@smescloud.com</a>.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
