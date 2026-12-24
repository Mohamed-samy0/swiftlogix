import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerSchema, type CustomerInput } from "@/lib/schemas/customer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Area } from "@/types/area";

type CustomerFormProps = {
  areas: Area[];
};

export function CustomerForm({ areas }: CustomerFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: { name: "", phone: "", address: "", email: "" },
  });

  function onSubmit(values: CustomerInput) {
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
          Full name
        </Label>
        <Input
          id="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="h-12 rounded-xl px-3.5 text-base"
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" className="text-danger text-sm">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" className="font-semibold">
            Mobile number
          </Label>
          <Input
            id="phone"
            inputMode="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="h-12 rounded-xl px-3.5 text-base tabular-nums"
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" className="text-danger text-sm">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="areaId" className="font-semibold">
            Area
          </Label>
          <select
            id="areaId"
            aria-invalid={!!errors.areaId}
            aria-describedby="areaId-help"
            className="border-input h-12 w-full rounded-xl border bg-white px-3.5 text-base"
            {...register("areaId", { valueAsNumber: true })}
          >
            <option value="">Choose an area</option>
            {areas
              .filter((area) => area.isActive)
              .map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
          </select>
          <p
            id="areaId-help"
            className={
              errors.areaId
                ? "text-danger text-sm"
                : "text-muted-foreground text-[13px]"
            }
          >
            {errors.areaId?.message ?? "Only active areas are listed."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="address" className="font-semibold">
          Address
        </Label>
        <Input
          id="address"
          aria-invalid={!!errors.address}
          aria-describedby={errors.address ? "address-error" : undefined}
          className="h-12 rounded-xl px-3.5 text-base"
          {...register("address")}
        />
        {errors.address && (
          <p id="address-error" className="text-danger text-sm">
            {errors.address.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="font-semibold">
          Email
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-12 rounded-xl px-3.5 text-base"
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="text-danger text-sm">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2.5">
        <Button
          type="submit"
          className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
        >
          Save customer
        </Button>
      </div>
    </form>
  );
}
