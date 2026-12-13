"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { Icon } from "@/components/ui/icons";
import { servicesMenu, solutionsMenu, type NavLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

/** Human label for the heading shown at the top of the open mobile menu. */
function currentPageLabel(pathname: string): string {
  if (pathname === "/") return "Home";
  for (const group of servicesMenu.groups) {
    const match = group.items.find((item) => item.href === pathname);
    if (match) return match.label;
  }
  const solutionMatch = solutionsMenu.items.find((item) => item.href === pathname);
  if (solutionMatch) return solutionMatch.label;
  if (pathname === "/services") return "All services";
  if (pathname === "/contact") return "Contact";
  const slug = pathname.split("/").filter(Boolean).pop() ?? "";
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function AccordionPanel({
  id,
  label,
  open,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <li className="border-b border-brand-700/60">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle}
        className="flex min-h-[60px] w-full cursor-pointer items-center justify-between border-0 bg-transparent px-1 text-left font-display text-lg font-semibold text-white"
      >
        {label}
        <Icon name="plus" size={18} className={cn("shrink-0 transition-transform duration-200", open && "rotate-45")} />
      </button>
      {open && <div id={id} className="flex flex-col gap-5 pb-5">{children}</div>}
    </li>
  );
}

export function MobileMenu({ links, cta }: { links: readonly NavLink[]; cta: NavLink }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  const other = links.filter((link) => link.href !== "/services");
  const pageHeading = currentPageLabel(pathname);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-sand-200 bg-white text-brand-900"
      >
        <Icon name={open ? "close" : "menu"} size={20} />
      </button>

      {open &&
        createPortal(
          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-brand-950 text-brand-200"
          >
            <div className="flex h-[76px] shrink-0 items-center justify-between px-6">
              <Link href="/" aria-label="Home" onClick={close} className="no-underline">
                <Logo tone="dark" className="text-2xl" />
              </Link>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={close}
                aria-label="Close menu"
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-brand-700 bg-transparent text-white"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-1 border-b border-brand-700/60 px-6 pb-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-brand-400">You&rsquo;re on</span>
              <span className="font-display text-xl font-bold text-white">{pageHeading}</span>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col px-6">
              <ul className="m-0 flex flex-col p-0" style={{ listStyle: "none" }}>
                <AccordionPanel
                  id={`${panelId}-services`}
                  label="Services"
                  open={servicesOpen}
                  onToggle={() => setServicesOpen((v) => !v)}
                >
                  {servicesMenu.groups.map((group) => (
                    <div key={group.heading} className="flex flex-col gap-1">
                      <span className="mb-1 font-mono text-[10px] uppercase tracking-wide text-brand-400">{group.heading}</span>
                      {group.items.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={close}
                          className={cn(
                            "flex flex-col gap-0.5 rounded-xl px-3 py-2.5 text-white no-underline hover:bg-brand-900",
                            pathname === item.href && "bg-brand-900",
                          )}
                        >
                          <span className="text-[15px] font-semibold">{item.label}</span>
                          <span className="text-[13px] leading-snug text-brand-300">{item.description}</span>
                        </a>
                      ))}
                    </div>
                  ))}
                  <a href={servicesMenu.viewAllHref} onClick={close} className="text-[14px] font-semibold text-white no-underline hover:underline">
                    {servicesMenu.viewAllLabel} →
                  </a>
                </AccordionPanel>

                <AccordionPanel
                  id={`${panelId}-solutions`}
                  label="Solutions"
                  open={solutionsOpen}
                  onToggle={() => setSolutionsOpen((v) => !v)}
                >
                  {solutionsMenu.items.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={close}
                      className={cn(
                        "flex flex-col gap-0.5 rounded-xl px-3 py-2.5 text-white no-underline hover:bg-brand-900",
                        pathname === item.href && "bg-brand-900",
                      )}
                    >
                      <span className="text-[15px] font-semibold">{item.label}</span>
                      <span className="text-[13px] leading-snug text-brand-300">{item.description}</span>
                    </a>
                  ))}
                </AccordionPanel>

                {other.map((link) => (
                  <li key={link.href} className="border-b border-brand-700/60">
                    <a
                      href={link.href}
                      onClick={close}
                      className="flex min-h-[60px] items-center px-1 font-display text-lg font-semibold text-white no-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="sticky bottom-0 flex flex-col gap-2 border-t border-brand-700/60 bg-brand-950 px-6 py-5">
              <AuditDrawerButton href={cta.href} onClick={close} variant="accent" arrow fullWidth>
                {cta.label}
              </AuditDrawerButton>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
