"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { areaSchema, type AreaInput } from "@/lib/schemas/area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ApiError, apiFetch } from "@/lib/api/client";
import { Area } from "@/types/area";

type AreaFormProps = {
  area: Area | null;
  onCancel: () => void;
  onSaved: () => void;
};

const CITIES = ["Cairo", "Giza"];

export function AreaForm({ area, onCancel, onSaved }: AreaFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AreaInput>({
    resolver: zodResolver(areaSchema),
    defaultValues: area
      ? {
          name: area.name,
          city: area.city,
          deliveryFee: Number(area.deliveryFee),
          isActive: area.isActive,
        }
      : { name: "", city: "Cairo", isActive: true },
  });

  async function onSubmit(values: AreaInput) {
    try {
      await apiFetch(area ? `/api/areas/${area.id}` : "/api/areas", {
        method: area ? "PATCH" : "POST",
        body: JSON.stringify(values),
      });
      onSaved();
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError("name", { message: error.message });
      } else {
        setError("root", { message: "Couldn't save the area. Try again." });
      }
    }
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

      {errors.root && (
        <p role="alert" className="text-danger text-sm">
          {errors.root.message}
        </p>
      )}
      <div className="flex justify-end gap-2.5">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-11.5 rounded-xl bg-white px-5 text-[15px] font-semibold"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
        >
          {area ? "Save changes" : "Save area"}
        </Button>
      </div>
    </form>
  );
}
