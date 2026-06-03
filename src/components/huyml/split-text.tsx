export function splitChars(text: string, className = "char") {
  return text.split("").map((char, index) => (
    <span
      key={`${char}-${index}`}
      className={className}
      style={{ ["--char-index" as string]: index }}
    >
      {char === " " ? "\u00A0" : char}
    </span>
  ));
}

export function splitMenuLabel(text: string) {
  return (
    <span>
      {text.split("").map((char, index) => (
        <span key={`${char}-${index}`} style={{ ["--char-index" as string]: index }}>
          <span>{char === " " ? "\u00A0" : char}</span>
        </span>
      ))}
    </span>
  );
}
