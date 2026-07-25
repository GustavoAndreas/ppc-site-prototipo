import type { ComponentPropsWithoutRef } from "react";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "secondary" | "light";
};

const variants = {
  primary:
    "border-[#155eef] bg-[#155eef] text-white hover:border-[#0c2856] hover:bg-[#0c2856]",
  secondary:
    "border-[#aeb5bf] bg-transparent text-[#151a22] hover:border-[#151a22] hover:bg-white",
  light:
    "border-white bg-white text-[#0c2856] hover:border-[#bfeef5] hover:bg-[#bfeef5]",
};

export function ButtonLink({
  className = "",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center border px-5 py-3 text-center text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10a8c5] ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
