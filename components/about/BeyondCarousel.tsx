import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import type { beyond as BeyondList } from "@/lib/about";

type BeyondItem = (typeof BeyondList)[number];

/** "Beyond product" — a plain static grid of visual-craft categories. */
export function BeyondCarousel({
  items,
  from,
}: {
  items: BeyondItem[];
  /** Where each card should return to via the detail page's back link. */
  from: "home" | "about";
}) {
  if (items.length === 0) return null;

  return (
    <ul className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
      {items.map((b) => (
        <li key={b.slug}>
          <BeyondCard item={b} from={from} />
        </li>
      ))}
    </ul>
  );
}

function BeyondCard({ item, from }: { item: BeyondItem; from: "home" | "about" }) {
  const cover = item.cover ?? item.images[0]?.src;

  return (
    <Link
      href={`/beyond/${item.slug}?from=${from}`}
      className="group block"
      aria-label={`View ${item.title} work`}
    >
      <MediaFrame src={cover} alt={item.title} aspect="portrait" label={`${item.title}: add visuals`} />
      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm text-ink group-hover:text-accent">{item.title}</p>
        <Tag>{item.kind}</Tag>
      </div>
    </Link>
  );
}
