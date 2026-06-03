"use client";

import { Fragment, useEffect, useState } from "react";

type LogoSource = "png" | "hybrid" | "loading";

/** Product A: outer chevron + inner V cutout; solid apex (no top notch). */
function CasebangLetterA({ index, accent }: { index: number; accent?: boolean }) {
  return (
    <span
      className={[
        "char",
        "casebang-wordmark__a",
        accent ? "casebang-wordmark__a--accent" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ "--char-index": index } as React.CSSProperties}
      aria-hidden
    >
      <svg
        viewBox="0 -1 70 72"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M4 71 35 -1 66 71 4 71Z M22 71 35 29 48 71 22 71Z"
        />
      </svg>
    </span>
  );
}

type WordPart =
  | { kind: "a"; value: "A"; accent?: boolean }
  | { kind: "text"; value: string; gapAfter?: boolean };

export const CASEBANG_WORD: WordPart[] = [
  { kind: "text", value: "C" },
  { kind: "a", value: "A" },
  { kind: "text", value: "S" },
  { kind: "text", value: "E", gapAfter: true },
  { kind: "text", value: "B" },
  { kind: "a", value: "A", accent: true },
  { kind: "text", value: "N" },
  { kind: "text", value: "G" },
];

export const AIT_WORD: WordPart[] = [
  { kind: "a", value: "A" },
  { kind: "text", value: "I" },
  { kind: "text", value: "T" },
];

function CasebangWordmark({
  word,
  className,
  ariaLabel,
  charIndexOffset = 0,
  insertDropOriginAfterGap = false,
}: {
  word: WordPart[];
  className?: string;
  ariaLabel: string;
  charIndexOffset?: number;
  insertDropOriginAfterGap?: boolean;
}) {
  return (
    <span
      className={["casebang-wordmark", className].filter(Boolean).join(" ")}
      role="img"
      aria-label={ariaLabel}
    >
      {word.map((part, index) => {
        const charIndex = charIndexOffset + index;
        const charKey = part.kind === "a" ? `a-${charIndex}` : `t-${part.value}-${charIndex}`;

        return (
          <Fragment key={charKey}>
            {part.kind === "a" ? (
              <CasebangLetterA index={charIndex} accent={part.accent} />
            ) : (
              <span
                className={[
                  "char",
                  "casebang-wordmark__text",
                  part.gapAfter ? "casebang-wordmark__text--gap-after" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ "--char-index": charIndex } as React.CSSProperties}
              >
                {part.value}
              </span>
            )}
            {insertDropOriginAfterGap && part.kind === "text" && part.gapAfter ? (
              <span className="casebang-eb-drop-origin" aria-hidden />
            ) : null}
          </Fragment>
        );
      })}
    </span>
  );
}

/** CASEBANG hero + AIT sub-logo (AIT drops from E–B gap via GSAP). */
export function CasebangHeroLogo({ className }: { className?: string }) {
  const [source, setSource] = useState<LogoSource>("hybrid");

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setSource("png");
    };
    img.onerror = () => {
      if (!cancelled) setSource("hybrid");
    };
    img.src = "/casebang/logo.png";

    return () => {
      cancelled = true;
    };
  }, []);

  const stackClass = ["casebang-logo-stack", className].filter(Boolean).join(" ");

  if (source === "loading") {
    return (
      <span className={stackClass} aria-hidden style={{ display: "inline-flex", minHeight: "1.2em" }} />
    );
  }

  const aitWordmark = (
    <CasebangWordmark
      word={AIT_WORD}
      className="casebang-logo-ait casebang-logo-hero--sub"
      ariaLabel="AIT"
      charIndexOffset={CASEBANG_WORD.length}
    />
  );

  if (source === "png") {
    return (
      <span className={stackClass}>
        <span className="casebang-logo-primary">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/casebang/logo.png" alt="CASEBANG" className="casebang-logo-hero" decoding="async" />
          <span className="casebang-eb-drop-origin casebang-eb-drop-origin--png" aria-hidden />
        </span>
        {aitWordmark}
      </span>
    );
  }

  return (
    <span className={stackClass}>
      <span className="casebang-logo-primary">
        <CasebangWordmark
          word={CASEBANG_WORD}
          className="casebang-logo-hero"
          ariaLabel="CASEBANG"
          insertDropOriginAfterGap
        />
      </span>
      {aitWordmark}
    </span>
  );
}
