import { Sunburst } from "@/components/ui";
import { marquee } from "@/lib/content";

export default function Marquee() {
  // rendered twice so the loop is seamless
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" role="img" aria-label={marquee.join(", ")}>
      <div className="marquee__track" aria-hidden="true">
        {items.map((m, i) => (
          <span key={i}>
            {m}
            <Sunburst />
          </span>
        ))}
      </div>
    </div>
  );
}
