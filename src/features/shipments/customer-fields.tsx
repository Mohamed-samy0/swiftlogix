import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { Area } from "@/types/area";
import type { Customer, PickedCustomer } from "@/types/customer";
import type { ShipmentInput } from "@/lib/schemas/shipment";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/field-error";
import { CustomerPicker } from "./customer-picker";

const SELECT =
  "border-input aria-invalid:border-destructive h-12 w-full rounded-lg border-[1.5px] bg-white px-3.5 text-base";

type CustomerFieldsProps = {
  customer: PickedCustomer | null;
  areas: Area[];
  currentAreaId?: number;
  onCustomerSelect: (customer: Customer) => void;
  onAreaChange: (areaId: number) => void;
  register: UseFormRegister<ShipmentInput>;
  errors: FieldErrors<ShipmentInput>;
};

export function CustomerFields({
  customer,
  areas,
  currentAreaId,
  onCustomerSelect,
  onAreaChange,
  register,
  errors,
}: CustomerFieldsProps) {
  return (
    <>
      <h2 className="font-heading text-xl font-bold">Who and where</h2>

      <div className="grid gap-5 border-b border-[#EEF0F6] pb-5.5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="customerId" className="font-semibold">
            Customer
          </Label>
          <CustomerPicker
            customer={customer}
            onSelect={onCustomerSelect}
            error={errors.customerId?.message}
          />
          <FieldError
            id="customerId-error"
            message={errors.customerId?.message}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="areaId" className="font-semibold">
            Destination area
          </Label>
          <select
            id="areaId"
            aria-invalid={!!errors.areaId}
            aria-describedby="areaId-help"
            className={SELECT}
            {...register("areaId", {
              valueAsNumber: true,
              onChange: (event) => onAreaChange(Number(event.target.value)),
            })}
          >
            <option value="">Choose an area</option>
            {areas
              .filter((area) => area.isActive || area.id === currentAreaId)
              .map((area) => (
                <option key={area.id} value={area.id}>
                  {area.name}
                </option>
              ))}
          </select>
          {errors.areaId ? (
            <FieldError id="areaId-help" message={errors.areaId.message} />
          ) : (
            <p id="areaId-help" className="text-muted-foreground text-[13px]">
              Filled from the customer&apos;s area. You can change it.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
