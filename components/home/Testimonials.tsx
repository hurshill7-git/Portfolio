import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";
import { featuredTestimonials } from "@/lib/testimonials";

/** "What people say": peer testimonials in a coverflow carousel. */
export function Testimonials() {
  if (featuredTestimonials.length === 0) return null;

  return (
    <section className="py-20 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="What people say"
          title={
            <>
              Praise I didn&apos;t <em>ask</em> for
            </>
          }
          aside="Unprompted notes from people I've worked with."
        />
        <Reveal className="mt-10 md:mt-14">
          <TestimonialCarousel items={featuredTestimonials} />
        </Reveal>
      </Container>
    </section>
  );
}
