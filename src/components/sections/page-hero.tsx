import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-10 pt-16 sm:pt-20">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      </Container>
    </section>
  );
}
