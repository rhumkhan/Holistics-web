import { TESTIMONIALS_ENABLED } from "@/v2/lib/features";
import { Carousel } from "@/v2/components/ui/Carousel";

export interface Testimonial { quote: string; name: string; context?: string }
export function Testimonials({ items = [] }: { items?: Testimonial[] }) {
  if (!TESTIMONIALS_ENABLED || items.length === 0) return null;
  return <Carousel label="Patient testimonials">{items.map((item, index) => <figure key={`${item.name}-${index}`} className="v2-card p-6"><blockquote className="font-[var(--v2-font-editorial)] text-2xl text-[var(--v2-forest)]">“{item.quote}”</blockquote><figcaption className="mt-4 text-xs text-[var(--v2-warm-grey)]">{item.name}{item.context ? ` · ${item.context}` : ""}</figcaption></figure>)}</Carousel>;
}
