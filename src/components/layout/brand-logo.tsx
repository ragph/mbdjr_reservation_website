import { cn } from "@/lib/utils";
import { COMPANY } from "@/lib/site";

/** Recreated MBD-JR text logo (display font). `header` = red on light, `footer` = white on ink. */
export function BrandLogo({
  variant = "header",
  className,
}: {
  variant?: "header" | "footer";
  className?: string;
}) {
  const isHeader = variant === "header";
  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-display text-[30px] font-black tracking-[-0.02em]",
          isHeader ? "text-red" : "text-white",
        )}
      >
        {COMPANY.name}
      </span>
      <span
        className={cn(
          "mt-[3px] font-display text-[9px] font-extrabold tracking-[0.22em]",
          isHeader ? "hidden text-blue min-[480px]:block" : "text-[#7fa8dc]",
        )}
      >
        {COMPANY.tagline}
      </span>
      {isHeader && (
        <span className="mt-[2px] hidden font-display text-[8px] font-bold tracking-[0.28em] text-red min-[480px]:block">
          {COMPANY.established}
        </span>
      )}
    </span>
  );
}
