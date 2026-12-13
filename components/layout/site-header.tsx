import Link from "next/link";
import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { Container } from "@/components/ui/container";
import { site } from "@/content/site";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-sand-200 bg-cream/90 backdrop-blur-md">
      <Container className="relative flex h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="no-underline">
          <Logo className="text-2xl" />
        </Link>

        <NavLinks />

        <div className="flex items-center gap-2">
          <AuditDrawerButton href={site.primaryCta.href} size="sm" arrow className="hidden sm:inline-flex">
            {site.primaryCta.label}
          </AuditDrawerButton>
          <MobileMenu links={site.nav} cta={site.primaryCta} />
        </div>
      </Container>
    </header>
  );
}
