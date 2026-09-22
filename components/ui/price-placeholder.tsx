import type { PricingModel } from '../../lib/pricing';

export function PricePlaceholder({ model }: { model: PricingModel }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">Pricing</p>
      <h2 className="mt-4 text-2xl font-semibold text-slate-900">{model.solutionId === 'mba' ? 'Pricing for Managed Business Applications' : model.solutionId === 'mah' ? 'Pricing for Managed Application Hosting' : 'Pricing for Managed Kubernetes Namespace'}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-600">{model.baseDescription}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {model.categories.map((item) => (
          <div key={item.key} className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-slate-900">{item.label}</p>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5">
        <p className="text-sm font-semibold text-slate-900">Placeholder</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">{model.placeholder}</p>
      </div>
    </div>
  );
}
