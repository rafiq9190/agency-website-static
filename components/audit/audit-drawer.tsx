"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import { AuditForm } from "@/components/home/audit-form";
import { ButtonLink } from "@/components/ui/button";
import { Heading, headingText } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icons";
import { audit } from "@/content/home";
import { cn } from "@/lib/cn";

type AuditDrawerContextValue = { open: () => void; close: () => void };

const AuditDrawerContext = createContext<AuditDrawerContextValue | null>(null);

/** Opens and closes the free-audit drawer from anywhere inside <AuditDrawerProvider>. */
export function useAuditDrawer() {
  const ctx = useContext(AuditDrawerContext);
  if (!ctx) throw new Error("useAuditDrawer must be used inside <AuditDrawerProvider>");
  return ctx;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Renders the site once, plus the free-audit drawer that slides in from the
 * right. Put it in the root layout so every page's audit buttons can open it.
 */
export function AuditDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const open = useCallback(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  // Confirmation shown after the form is sent and the drawer has closed.
  const [notice, setNotice] = useState(false);
  const handleSuccess = useCallback(() => {
    setIsOpen(false);
    setNotice(true);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(false), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const previous = { overflow: html.style.overflow, gutter: html.style.scrollbarGutter };
    // Lock page scroll, keeping the scrollbar's space so the page doesn't jump sideways.
    html.style.scrollbarGutter = "stable";
    html.style.overflow = "hidden";
    // Wait for the slide to start before moving focus, so the page doesn't jump.
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }
      // Keep keyboard focus inside the drawer while it's open.
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(focusTimer);
      html.style.overflow = previous.overflow;
      html.style.scrollbarGutter = previous.gutter;
      window.removeEventListener("keydown", onKey);
      returnFocusRef.current?.focus();
    };
  }, [isOpen]);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <AuditDrawerContext.Provider value={value}>
      {children}

      <div className={cn("fixed inset-0 z-50", !isOpen && "pointer-events-none")} inert={!isOpen}>
        {/* Backdrop: click to close. */}
        <div
          aria-hidden="true"
          onClick={close}
          className={cn(
            "absolute inset-0 bg-brand-950/50 backdrop-blur-[2px] transition-opacity duration-300",
            isOpen ? "opacity-100" : "opacity-0",
          )}
        />

        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={cn(
            "absolute inset-y-0 right-0 flex w-full max-w-[520px] flex-col bg-cream transition-[translate,visibility] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
            // Hidden (not just off-screen) when closed, so its shadow never peeks in.
            isOpen ? "visible translate-x-0 shadow-[-24px_0_60px_rgb(6_51_59/0.25)]" : "invisible translate-x-full",
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-sand-200 px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-1.5">
              <Heading id={titleId} variant="h5" as="h2">
                {headingText({ title: audit.title, accent: audit.titleAccent, accentClassName: "text-brand-400" })}
              </Heading>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{audit.description}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close free audit form"
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-sand-200 bg-white text-brand-900 transition-colors hover:bg-brand-100"
            >
              <Icon name="close" size={20} />
            </button>
          </div>

          {/* Sized to fit a laptop screen without scrolling; scrolls only on very short screens. */}
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6 sm:px-8">
            {/* The form reads the URL's ?service= value, which needs a Suspense boundary. */}
            <Suspense fallback={null}>
              <AuditForm
                form={audit.form}
                showTitle={false}
                className="my-auto bg-white p-6 shadow-none sm:p-6"
                onSuccess={handleSuccess}
              />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Thank-you notice after a successful send. */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "fixed bottom-6 right-6 z-50 flex max-w-[calc(100vw-3rem)] items-center gap-3 rounded-2xl bg-brand-900 py-3.5 pl-4 pr-2 text-[15px] text-white shadow-[0_18px_40px_rgb(6_51_59/0.3)] transition-[opacity,translate] duration-300 motion-reduce:transition-none",
          notice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        {notice && (
          <>
            <Icon name="check" size={20} strokeWidth={3} className="shrink-0 text-success-300" />
            <span>{audit.form.success}</span>
            <button
              type="button"
              onClick={() => setNotice(false)}
              aria-label="Dismiss message"
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-brand-200 hover:bg-brand-800 hover:text-white"
            >
              <Icon name="close" size={16} />
            </button>
          </>
        )}
      </div>
    </AuditDrawerContext.Provider>
  );
}

/**
 * A button-styled link that opens the free-audit drawer. `href` is the
 * fallback when the drawer can't open (no JavaScript, or opened in a new tab).
 */
export function AuditDrawerButton({ onClick, ...props }: ComponentPropsWithoutRef<typeof ButtonLink>) {
  const { open } = useAuditDrawer();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    // Let ctrl/cmd/shift-click open the fallback page in a new tab as usual.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    open();
  }

  return <ButtonLink {...props} onClick={handleClick} aria-haspopup="dialog" />;
}
