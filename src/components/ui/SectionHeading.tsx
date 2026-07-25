type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverse = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p
        className={`mb-4 text-xs font-bold uppercase tracking-[0.16em] ${
          inverse ? "text-[var(--color-accent-light)]" : "text-[var(--color-primary)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] ${
          inverse ? "text-white" : "text-[var(--color-ink)]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
            inverse ? "text-[var(--color-on-dark-muted)]" : "text-[var(--color-muted)]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
