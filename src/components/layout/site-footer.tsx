import { site } from "@/content";
import { Container } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer>
      <Container className="flex flex-col gap-2 py-10">
        <p>{site.signoff}</p>
        <p>
          © {site.legalName}. {site.origin}.
        </p>
      </Container>
    </footer>
  );
}
