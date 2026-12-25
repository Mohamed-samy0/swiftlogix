"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shipmentSchema, type ShipmentInput } from "@/lib/schemas/shipment";
import { Button } from "@/components/ui/button";
import { ParcelFields } from "./parcel-fields";
import { useApi } from "@/hooks/use-api";
import type { Area } from "@/types/area";
import type { Customer } from "@/types/customer";
import { CustomerFields } from "./customer-fields";

export function ShipmentForm() {
  const {
    register,
    handleSubmit,
    setValue,
    resetField,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(shipmentSchema),
    defaultValues: { description: "" },
  });

  const customersRequest = useApi<{ items: Customer[] }>(
    "/api/customers?pageSize=50",
  );
  const customers = customersRequest.data?.items ?? [];
  const areasRequest = useApi<{ areas: Area[] }>("/api/areas");
  const areas = areasRequest.data?.areas ?? [];

  function fillPrice(areaId: number) {
    const area = areas.find((item) => item.id === areaId);
    if (area) {
      setValue("price", Number(area.deliveryFee), { shouldValidate: true });
    } else {
      resetField("price");
    }
  }

  function fillArea(customerId: number) {
    const customer = customers.find((item) => item.id === customerId);
    const area = areas.find((item) => item.id === customer?.areaId);

    if (area?.isActive) {
      setValue("areaId", area.id, { shouldValidate: true });
      fillPrice(area.id);
    } else {
      resetField("areaId");
      resetField("price");
    }
  }

  function onSubmit(values: ShipmentInput) {
    console.log(values);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-[3_1_460px] flex-col gap-5.5 rounded-[18px] border bg-white p-7"
    >
      <CustomerFields
        customers={customers}
        areas={areas}
        onCustomerChange={fillArea}
        onAreaChange={fillPrice}
        register={register}
        errors={errors}
      />
      <ParcelFields register={register} errors={errors} />

      <div className="flex flex-wrap justify-end gap-2.5 pt-1.5">
        <Button
          asChild
          variant="outline"
          className="h-12 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
        >
          <Link href="/shipments">Cancel</Link>
        </Button>
        <Button
          type="submit"
          className="h-12 rounded-lg px-5.5 text-[15px] font-semibold"
        >
          Create shipment
        </Button>
      </div>
    </form>
  );
}
