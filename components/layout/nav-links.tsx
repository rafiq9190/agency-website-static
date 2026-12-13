"use client";

import { useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icons";
import { site, servicesMenu, solutionsMenu, type ServiceMenuItem } from "@/content/site";
import { cn } from "@/lib/cn";

type MenuKey = "services" | "solutions";

/** Desktop nav: flat links plus the Services and Solutions mega menus, each centered under its trigger. */
export function NavLinks() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const servicesPanelId = useId();
  const solutionsPanelId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const servicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const solutionsActive = solutionsMenu.items.some((item) => pathname === item.href);

  function openOnly(key: MenuKey) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(key);
  }

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150);
  }

  const other = site.nav.slice(1);

  return (
    <nav aria-label="Main" className="hidden gap-1 rounded-full border border-sand-200 p-1.5 lg:flex">
      <div
        onMouseEnter={() => openOnly("services")}
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
      >
        <button
          type="button"
          aria-expanded={openMenu === "services"}
          aria-controls={servicesPanelId}
          aria-current={servicesActive ? "page" : undefined}
          onClick={() => setOpenMenu((v) => (v === "services" ? null : "services"))}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[15px] font-medium text-brand-900 no-underline transition-colors",
            (openMenu === "services" || servicesActive) && "bg-brand-100",
          )}
        >
          Services
          <Icon
            name="chevronDown"
            size={12}
            className={cn("transition-transform duration-200", openMenu === "services" && "rotate-180")}
          />
        </button>

        {openMenu === "services" && (
          <div
            id={servicesPanelId}
            role="menu"
            aria-label="Services directory"
            className="absolute inset-x-0 top-full z-30 mt-2 rounded-[26px] border border-sand-200 bg-white shadow-[0_50px_120px_rgb(11_70_80/0.18)]"
          >
            <div className="p-6">
              <div className="grid grid-cols-4 gap-5">
                {servicesMenu.groups.map((group) => (
                  <div key={group.heading} className="flex flex-col gap-1">
                    <span className="mb-1 border-b border-sand-200 pb-2.5 font-mono text-[10px] font-medium uppercase tracking-wide text-brand-500">
                      {group.heading}
                    </span>
                    {group.items.map((item: ServiceMenuItem) => {
                      const here = pathname === item.href;
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          aria-current={here ? "page" : undefined}
                          onClick={() => setOpenMenu(null)}
                          className={cn(
                            "flex flex-col gap-0.5 rounded-2xl px-3 py-2.5 text-brand-900 no-underline transition-colors hover:bg-brand-100",
                            here && "bg-brand-100",
                          )}
                        >
                          <span className="flex items-center gap-2 text-[15px] font-semibold">
                            {item.label}
                            {here && (
                              <span className="rounded-full border border-success-700/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-success-700">
                                You are here
                              </span>
                            )}
                          </span>
                          <span className="text-[13px] leading-snug text-muted">{item.description}</span>
                        </a>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-sand-200 pt-4">
                <a
                  href={servicesMenu.viewAllHref}
                  onClick={() => setOpenMenu(null)}
                  className="text-[14px] font-semibold text-brand-900 no-underline hover:underline"
                >
                  {servicesMenu.viewAllLabel} →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        className="relative"
        onMouseEnter={() => openOnly("solutions")}
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
      >
        <button
          type="button"
          aria-expanded={openMenu === "solutions"}
          aria-controls={solutionsPanelId}
          aria-current={solutionsActive ? "page" : undefined}
          onClick={() => setOpenMenu((v) => (v === "solutions" ? null : "solutions"))}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[15px] font-medium text-brand-900 no-underline transition-colors",
            (openMenu === "solutions" || solutionsActive) && "bg-brand-100",
          )}
        >
          Solutions
          <Icon
            name="chevronDown"
            size={12}
            className={cn("transition-transform duration-200", openMenu === "solutions" && "rotate-180")}
          />
        </button>

        {openMenu === "solutions" && (
          <div
            id={solutionsPanelId}
            role="menu"
            aria-label="Solutions"
            className="absolute top-full left-1/2 z-30 mt-2 w-[min(92vw,360px)] -translate-x-1/2 rounded-[26px] border border-sand-200 bg-white p-4 shadow-[0_50px_120px_rgb(11_70_80/0.18)]"
          >
            <div className="flex flex-col gap-1">
              {solutionsMenu.items.map((item) => {
                const here = pathname === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    aria-current={here ? "page" : undefined}
                    onClick={() => setOpenMenu(null)}
                    className={cn(
                      "flex flex-col gap-0.5 rounded-2xl px-3 py-2.5 text-brand-900 no-underline transition-colors hover:bg-brand-100",
                      here && "bg-brand-100",
                    )}
                  >
                    <span className="flex items-center gap-2 text-[15px] font-semibold">
                      {item.label}
                      {here && (
                        <span className="rounded-full border border-success-700/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-success-700">
                          You are here
                        </span>
                      )}
                    </span>
                    <span className="text-[13px] leading-snug text-muted">{item.description}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {other.map((link) => (
        <a
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className={cn(
            "rounded-full px-3.5 py-2.5 text-[15px] font-medium text-brand-900 no-underline transition-colors hover:bg-brand-100",
            pathname === link.href && "bg-brand-100",
          )}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
