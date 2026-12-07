import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="bg-brand-soft py-16 sm:py-24">
      <Container>
        <SectionHeading subtitle="Medivue" title={title} description={description} />
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="outline">
            Back to homepage
          </Button>
        </div>
      </Container>
    </section>
  );
}
