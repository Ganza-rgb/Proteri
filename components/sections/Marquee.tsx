import { Sunburst } from "@/components/ui";

export default function Marquee({ items }: { items: string[] }) {
  // rendered twice so the loop is seamless
  const loop = [...items, ...items];
  return (
    <div className="marquee" role="img" aria-label={items.join(", ")}>
      <div className="marquee__track" aria-hidden="true">
        {loop.map((m, i) => (
          <span key={i}>
            {m}
            <Sunburst />
          </span>
        ))}
      </div>
    </div>
  );
}
