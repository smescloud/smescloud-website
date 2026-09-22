import { DocsSidebar } from './docs-sidebar';
import { getGuideNavSections, getGuideSearchIndex } from '../../content/guides/navigation';

export function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white lg:bg-slate-50">
      <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)]">
        <DocsSidebar sections={getGuideNavSections()} searchIndex={getGuideSearchIndex()} />
        <div className="min-w-0">
          <div className="mx-auto w-full max-w-[1180px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
