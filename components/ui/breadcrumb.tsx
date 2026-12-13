import { cn } from "@/lib/cn";

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail for inner pages. The last item (no `href`) is the current page. */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-muted", className)}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && (
              <span aria-hidden="true" className="text-sand-300">
                /
              </span>
            )}
            {item.href ? (
              <a href={item.href} className="no-underline hover:text-brand-900">
                {item.label}
              </a>
            ) : (
              <span aria-current="page" className="font-medium text-brand-900">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
