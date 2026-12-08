import Link from "next/link";
import { Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section id="not-found">
      <h1>Page not found</h1>
      <Link href="/" className="mt-4 inline-block">
        Back to home
      </Link>
    </Section>
  );
}
