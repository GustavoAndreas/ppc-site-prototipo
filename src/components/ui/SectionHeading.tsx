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
          inverse ? "text-[#7dd9e8]" : "text-[#155eef]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] ${
          inverse ? "text-white" : "text-[#151a22]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
            inverse ? "text-[#d5dfed]" : "text-[#56606e]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
