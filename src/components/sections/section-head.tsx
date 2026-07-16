import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

/** Centered section header: red rule + eyebrow, uppercase display h2, muted lede. */
export function SectionHead({
  eyebrow,
  title,
  children,
  dark = false,
  id,
  className,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <Reveal id={id} as="div" className={cn("mb-9 text-center", className)}>
      <span className="mb-2.5 inline-flex items-center gap-3 text-red before:h-0.5 before:w-[34px] before:bg-red after:h-0.5 after:w-[34px] after:bg-red">
        <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em]">
          {eyebrow}
        </span>
      </span>
      <h2
        className={cn(
          "text-[clamp(26px,4vw,38px)] font-black uppercase tracking-[-0.02em]",
          dark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </h2>
      {children && (
        <p
          className={cn(
            "mx-auto mt-2.5 max-w-[560px]",
            dark ? "text-[#a7b2c2]" : "text-muted-ink",
          )}
        >
          {children}
        </p>
      )}
    </Reveal>
  );
}
