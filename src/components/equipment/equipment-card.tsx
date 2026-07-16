import Image from "next/image";
import { cn } from "@/lib/utils";
import { formatPHP } from "@/lib/rental";
import type { Equipment } from "@/types/booking";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingButton } from "@/components/booking/booking-button";

export function EquipmentCard({ equipment }: { equipment: Equipment }) {
  const limited = equipment.availability === "Limited";

  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-[12px] border-line p-0 shadow-none transition-[transform,box-shadow,border-color] duration-[250ms] ease-spring hover:-translate-y-1 hover:border-line-strong shadow-card hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Thumb */}
      <div className="relative aspect-[16/11] overflow-hidden bg-[linear-gradient(180deg,#F7F9FC,#EDF1F6)]">
        <Badge className="absolute left-2.5 top-2.5 z-10 rounded-[5px] bg-ink px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-[0.08em] text-white">
          {equipment.category}
        </Badge>
        <Badge
          variant="outline"
          className="absolute right-2.5 top-2.5 z-10 gap-1.5 rounded-full border-line bg-white px-2.5 py-1 text-[10.5px] font-bold text-ink"
        >
          <span
            className={cn(
              "size-[7px] rounded-full",
              limited ? "bg-warn" : "bg-ok",
            )}
            aria-hidden="true"
          />
          {equipment.availability}
        </Badge>
        <Image
          src={`/images/fleet/${equipment.id}.png`}
          alt={equipment.name}
          fill
          sizes="(min-width:1080px) 25vw, (min-width:860px) 33vw, (min-width:560px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-500 ease-standard group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-[16.5px] font-extrabold leading-[1.15] text-ink">
            {equipment.name}
          </h3>
          <div className="mt-0.5 text-xs font-semibold uppercase tracking-[0.06em] text-muted-2">
            {equipment.maker} • {equipment.class}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {equipment.specs.map((spec) => (
            <span
              key={spec}
              className="inline-flex items-center gap-1.5 rounded-md bg-blue-050 px-2 py-1 text-[11px] font-bold text-blue"
            >
              {spec}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-dashed border-line pt-1.5">
          <div>
            <span className="font-display text-[22px] font-black leading-none text-ink">
              {formatPHP(equipment.ratePerDay)}
            </span>{" "}
            <span className="text-[11px] font-semibold text-muted-ink">/ day</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 px-4 pb-4">
        <BookingButton
          equipmentId={equipment.id}
          variant="red"
          size="brandSm"
          className="flex-1 justify-center"
        >
          Book now
        </BookingButton>
        <BookingButton
          equipmentId={equipment.id}
          variant="brandGhost"
          size="brandSm"
          className="flex-1 justify-center"
        >
          Details
        </BookingButton>
      </div>
    </Card>
  );
}
