"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { areaSchema, type AreaInput } from "@/lib/schemas/area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CITIES = ["Cairo", "Giza"];

export function AreaForm({ onCancel }: { onCancel: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AreaInput>({
    resolver: zodResolver(areaSchema),
    defaultValues: { name: "", city: "Cairo", isActive: true },
  });

  function onSubmit(values: AreaInput) {
    console.log(values);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4.5"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="name" className="font-semibold">
          Area name
        </Label>
        <Input
          id="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="h-11.5 rounded-xl px-3.5 text-[15px]"
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" className="text-danger text-sm">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <div className="flex flex-col gap-2">
          <Label htmlFor="city" className="font-semibold">
            City
          </Label>
          <select
            id="city"
            className="border-input h-11.5 rounded-xl border bg-white px-3 text-[15px]"
            {...register("city")}
          >
            {CITIES.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="deliveryFee" className="font-semibold">
            Delivery fee (EGP)
          </Label>
          <Input
            id="deliveryFee"
            inputMode="decimal"
            aria-invalid={!!errors.deliveryFee}
            aria-describedby={
              errors.deliveryFee ? "deliveryFee-error" : undefined
            }
            className="h-11.5 rounded-xl px-3.5 text-[15px]"
            {...register("deliveryFee", { valueAsNumber: true })}
          />
          {errors.deliveryFee && (
            <p id="deliveryFee-error" className="text-danger text-sm">
              {errors.deliveryFee.message}
            </p>
          )}
        </div>
      </div>

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          className="accent-primary mt-0.5 size-5"
          {...register("isActive")}
        />
        <span className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold">Active</span>
          <span className="text-muted-foreground text-sm">
            Inactive areas can&apos;t be chosen for new customers or shipments.
          </span>
        </span>
      </label>

      <div className="flex justify-end gap-2.5">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
        >
          Save area
        </Button>
      </div>
    </form>
  );
}
