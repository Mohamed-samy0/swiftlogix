import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ShipmentInput } from "@/lib/schemas/shipment";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FieldError } from "@/components/field-error";
import { cn } from "@/lib/utils";

const FIELD =
  "rounded-lg border-[1.5px] bg-white px-3.5 text-base md:text-base aria-invalid:ring-0";

type ParcelFieldsProps = {
  register: UseFormRegister<ShipmentInput>;
  errors: FieldErrors<ShipmentInput>;
};

export function ParcelFields({ register, errors }: ParcelFieldsProps) {
  return (
    <>
      <h2 className="font-heading text-xl font-bold">Parcel</h2>

      <div className="flex flex-col gap-2">
        <Label htmlFor="description" className="font-semibold">
          Description
        </Label>
        <Textarea
          id="description"
          rows={3}
          aria-invalid={!!errors.description}
          aria-describedby={
            errors.description ? "description-error" : undefined
          }
          className={cn(FIELD, "min-h-24.5 py-3")}
          {...register("description")}
        />
        <FieldError
          id="description-error"
          message={errors.description?.message}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="weightKg" className="font-semibold">
            Weight (kg)
          </Label>
          <Input
            id="weightKg"
            inputMode="decimal"
            aria-invalid={!!errors.weightKg}
            aria-describedby={errors.weightKg ? "weightKg-error" : undefined}
            className={cn(FIELD, "h-12 tabular-nums")}
            {...register("weightKg", { valueAsNumber: true })}
          />
          <FieldError id="weightKg-error" message={errors.weightKg?.message} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="price" className="font-semibold">
            Price (EGP)
          </Label>
          <Input
            id="price"
            inputMode="decimal"
            aria-invalid={!!errors.price}
            aria-describedby="price-help"
            className={cn(FIELD, "h-12 tabular-nums")}
            {...register("price", { valueAsNumber: true })}
          />
          {errors.price ? (
            <FieldError id="price-help" message={errors.price.message} />
          ) : (
            <p id="price-help" className="text-muted-foreground text-[13px]">
              Suggested from the area&apos;s delivery fee.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
