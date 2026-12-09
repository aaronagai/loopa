import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="pt-40 pb-24 text-center">
      <Container>
        <h1 className="font-display type-60">Page not found</h1>
        <Button href="/" className="mx-auto mt-8">
          Back to home
        </Button>
      </Container>
    </section>
  );
}
