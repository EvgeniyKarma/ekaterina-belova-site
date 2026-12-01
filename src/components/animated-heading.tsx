import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import "./animated-heading.css";

export function AnimatedHeading({
  id,
  className,
  lines,
  fontWeight = 400,
  enabled = true,
}: {
  id: string;
  className: string;
  lines: string[];
  fontWeight?: number;
  enabled?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    let entered = false;
    let fontReady = false;
    const reveal = () => {
      if (active && entered && fontReady) setRevealed(true);
    };
    document.fonts
      .load(`${fontWeight} 72px "Cormorant Garamond"`, lines.join(" "))
      .catch(() => {})
      .finally(() => {
        fontReady = true;
        reveal();
      });
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          entered = true;
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (heading.current) observer.observe(heading.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [fontWeight, lines.join(" "), enabled]);
  let order = 0;
  return (
    <h2
      ref={heading}
      id={id}
      className={`animated-heading ${className}${revealed ? " is-revealed" : ""}`}
    >
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span className="animated-heading__line" aria-hidden="true" key={line}>
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={word}>
              {wordIndex > 0 && " "}
              <span className="animated-heading__word">
                {Array.from(word).map((letter, index) => {
                  const letterIndex = order++;
                  return (
                    <span
                      className="animated-heading__letter"
                      style={{ "--letter-index": letterIndex } as CSSProperties}
                      key={index}
                    >
                      {letter}
                    </span>
                  );
                })}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </h2>
  );
}
