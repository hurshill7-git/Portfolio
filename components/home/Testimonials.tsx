import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { featuredTestimonials, type Testimonial } from "@/lib/testimonials";

/** "What people say": peer testimonials on glass cards. */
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
        <RevealGroup
          as="ul"
          className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {featuredTestimonials.map((t, i) => (
            <RevealItem as="li" key={`${t.name}-${i}`}>
              <QuoteCard testimonial={t} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}

function QuoteCard({ testimonial: t }: { testimonial: Testimonial }) {
  return (
    <figure className="glass flex h-full flex-col justify-between rounded-2xl p-6 md:p-8">
      <blockquote className="text-lg leading-[1.5] text-ink">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-8 border-t border-line pt-5">
        <p className="font-medium text-ink">{t.name}</p>
        {t.role && <p className="mt-1 font-mono text-xs text-muted">{t.role}</p>}
      </figcaption>
    </figure>
  );
}
