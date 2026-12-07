"use client";

type BandTone = "ivory" | "sage" | "forest";

const TONE_VAR: Record<BandTone, string> = {
  ivory: "var(--v2-ivory)",
  sage: "var(--v2-sage-light)",
  forest: "var(--v2-forest-deep)",
};

export function OrganicDivider({
  tone = "ivory",
  from,
  flip = false,
}: {
  tone?: BandTone;
  from?: BandTone;
  flip?: boolean;
}) {
  const fill = TONE_VAR[tone];
  const bg = from ? TONE_VAR[from] : undefined;

  return (
    <div
      aria-hidden="true"
      className="v2-organic-divider relative -my-px overflow-hidden leading-none"
      style={bg ? { backgroundColor: bg } : undefined}
    >
      <svg
        className={`block h-12 w-full ${flip ? "rotate-180" : ""}`}
        preserveAspectRatio="none"
        viewBox="0 0 1440 48"
      >
        <path
          d="M0 18c135 28 247-17 382-7 133 10 215 27 354 12 157-17 239-10 367 4 115 13 221-25 337-13v34H0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
