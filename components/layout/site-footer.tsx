import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { footer } from "@/content/home";
import { site } from "@/content/site";
import { Logo } from "./logo";

const linkClass = "text-brand-200 no-underline transition-colors hover:text-white";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Heading variant="label" as="h2" className="mb-1 text-white">
        {title}
      </Heading>
      {children}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer data-particle-dark="" className="bg-brand-950 pb-10 pt-[72px] text-brand-200">
      <Container className="flex flex-col gap-12">
        <div className="grid grid-cols-1 gap-8 text-[15px] sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex min-w-0 flex-col gap-3 sm:col-span-2">
            <Logo tone="dark" className="text-[26px]" />
            <p className="m-0 max-w-[340px] leading-relaxed">{footer.tagline}</p>
            <AuditDrawerButton href={site.primaryCta.href} variant="accent" size="sm" arrow className="mt-2 self-start">
              {site.primaryCta.label}
            </AuditDrawerButton>
          </div>

          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <FooterColumn title={col.title}>
                {col.links.map((link) => (
                  <a key={link.label} href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                ))}
              </FooterColumn>
            </nav>
          ))}

          <FooterColumn title="Contact">
            <a href={`tel:${site.contact.phone}`} className={linkClass}>
              {site.contact.phone}
            </a>
            <a href={`mailto:${site.contact.email}`} className={linkClass}>
              {site.contact.email}
            </a>
            <span>{site.contact.hours}</span>
            <span>{footer.contactNote}</span>
          </FooterColumn>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-brand-700 pt-5 text-[13px] text-brand-subtle">
          <span>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </span>
          <span className="flex gap-5">
            {footer.legal.map((link) => (
              <a key={link.label} href={link.href} className="text-brand-subtle hover:text-white">
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </Container>
    </footer>
  );
}
