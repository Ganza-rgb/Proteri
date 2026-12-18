import { Fragment, type CSSProperties, type ElementType } from "react";

/**
 * A headline whose words rise in one after another when it scrolls into view.
 * Use "\n" in the text to force a line break.
 */
export function Words({ text, as: Tag = "h2", className = "", step = 70, start = 0 }: { text: string; as?: ElementType; className?: string; step?: number; start?: number }) {
  let i = 0;
  return (
    <Tag className={`words ${className}`} data-reveal="fade" aria-label={text.replace(/\n/g, " ")}>
      {text.split("\n").map((line, li) => (
        <span key={li} style={{ display: "block" }} aria-hidden="true">
          {line.split(" ").map((w, wi) => (
            <Fragment key={wi}>
              {wi > 0 && " "}
              <span className="w" style={{ "--d": `${start + i++ * step}ms` } as CSSProperties}>
                {w}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
