import { home, site } from "@/content";
import { Section, SectionHeader } from "@/components/ui";

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeader {...home.contact} />
      {site.contact.email && (
        <a className="mt-6 inline-block" href={`mailto:${site.contact.email}`}>
          {site.contact.email}
        </a>
      )}
    </Section>
  );
}
