import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredTestimonials, type Testimonial } from "@/lib/testimonials";

/** "What people say" — a plain static grid of peer testimonials. */
export function Testimonials() {
  if (featuredTestimonials.length === 0) return null;

  return (
    <section className="border-t border-line py-16 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="What people say"
          title="Praise I didn't ask for"
        />
        <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {featuredTestimonials.map((t, i) => (
            <li key={`${t.name}-${i}`}>
              <QuoteCard testimonial={t} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function QuoteCard({ testimonial: t }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-xl border border-line bg-paper-raised p-6 md:p-8">
      <blockquote className="text-lg leading-[1.5] text-ink">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6">
        <p className="font-medium text-ink">{t.name}</p>
        {t.role && <p className="mt-1 text-sm text-muted">{t.role}</p>}
      </figcaption>
    </figure>
  );
}
