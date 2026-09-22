import type { ContentBlock } from '../../content/guides';
import { CopyCodeButton } from './copy-code-button';

export function guideHeadingId(prefix: string, text: string): string {
  return `${prefix}-${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

const calloutStyles: Record<string, string> = {
  important: 'border-brand-200 bg-brand-50/70 text-brand-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  note: 'border-slate-200 bg-slate-50 text-slate-700'
};

const calloutBadge: Record<string, string> = {
  important: 'Important',
  warning: 'Warning',
  note: 'Note'
};

export function GuideBlock({ block, headingPrefix }: { block: ContentBlock; headingPrefix: string }) {
  switch (block.type) {
    case 'paragraph':
      return <p>{block.text}</p>;

    case 'heading': {
      const id = guideHeadingId(headingPrefix, block.text);
      return (
        <h2 id={id} className="scroll-mt-32 pt-2 text-2xl font-semibold tracking-tight text-slate-900">
          {block.text}
        </h2>
      );
    }

    case 'steps':
      return (
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          {block.title && <p className="text-sm font-semibold text-slate-900">{block.title}</p>}
          <ol className="mt-3 space-y-3">
            {block.items.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[11px] font-semibold text-white">{index + 1}</span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      );

    case 'list':
      return (
        <div>
          {block.title && <p className="text-sm font-semibold text-slate-900">{block.title}</p>}
          <ul className="mt-2 space-y-1.5">
            {block.items.map((item, index) => (
              <li key={index} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'callout':
      return (
        <div className={`rounded-lg border p-4 text-sm leading-6 ${calloutStyles[block.variant]}`} role={block.variant === 'warning' ? 'alert' : 'note'}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em]">{block.title ?? calloutBadge[block.variant]}</p>
          <p className="mt-1">{block.text}</p>
        </div>
      );

    case 'code':
      return (
        <div className="relative">
          <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-4 pr-20 text-sm leading-6 text-slate-100">
            <code>{block.code}</code>
          </pre>
          <CopyCodeButton code={block.code} />
        </div>
      );

    case 'troubleshooting':
      return (
        <div className="space-y-3">
          {block.items.map((item, index) => (
            <div key={index} className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-sm font-semibold text-slate-900">{item.symptom}</p>
              <dl className="mt-2 space-y-1.5 text-xs leading-5">
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">Likely cause</dt>
                  <dd className="text-slate-700">{item.likelyCause}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">What you can check</dt>
                  <dd className="text-slate-700">{item.check}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">Contact SMEsCloud</dt>
                  <dd className="text-slate-700">{item.contactWhen}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}
