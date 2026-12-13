import { Container } from "@/components/ui/container";
import { announcement } from "@/content/home";
import { site } from "@/content/site";

export function AnnouncementBar() {
  return (
    <div className="relative z-[21] bg-brand-900 text-sm text-brand-200">
      <Container className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        <span>
          <strong className="text-white">{announcement.lead}</strong> {announcement.text}
        </span>
        <span className="hidden md:inline">
          {site.contact.hours} ·{" "}
          <a href={`tel:${site.contact.phone}`} className="text-white underline-offset-2 hover:underline">
            {site.contact.phone}
          </a>
        </span>
      </Container>
    </div>
  );
}
