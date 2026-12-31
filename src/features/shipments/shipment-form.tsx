"use client";

import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shipmentSchema, type ShipmentInput } from "@/lib/schemas/shipment";
import { Button } from "@/components/ui/button";
import { ParcelFields } from "./parcel-fields";
import type { Area } from "@/types/area";
import type { Customer, PickedCustomer } from "@/types/customer";
import { CustomerFields } from "./customer-fields";
import { useRouter } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api/client";
import { toast } from "sonner";
import { FieldError } from "@/components/field-error";
import { ShipmentSummary } from "./shipment-summary";
import { ErrorState } from "@/components/error-state";
import { useState } from "react";
import type { ShipmentDetails } from "@/types/shipment";
import { TableSkeleton } from "@/components/table-skeleton";
import { useAreas } from "@/hooks/use-areas";
import { useQueryClient } from "@tanstack/react-query";

type ShipmentFormProps = {
  shipment?: ShipmentDetails;
  startCustomer?: Customer;
  startArea?: Area;
};

export function ShipmentForm({
  shipment,
  startCustomer,
  startArea,
}: ShipmentFormProps) {
  const startPrice = shipment?.price ?? startArea?.deliveryFee;

  const {
    register,
    control,
    handleSubmit,
    setValue,
    resetField,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ShipmentInput>({
    resolver: zodResolver(shipmentSchema),
    defaultValues: {
      customerId: shipment?.customer.id ?? startCustomer?.id,
      areaId: shipment?.areaId ?? startArea?.id,
      description: shipment?.description ?? "",
      weightKg: shipment ? Number(shipment.weightKg) : undefined,
      price: startPrice ? Number(startPrice) : undefined,
    },
  });

  const router = useRouter();
  const queryClient = useQueryClient();

  const [customer, setCustomer] = useState<PickedCustomer | null>(
    shipment?.customer ?? startCustomer ?? null,
  );

  const areasRequest = useAreas();
  const areas = areasRequest.data?.areas ?? [];

  const areaId = useWatch({ control, name: "areaId" });
  const chosenArea = areas.find((item) => item.id === areaId);
  const deliverTo = customer
    ? `${customer.name}, ${chosenArea?.name ?? "no area yet"}`
    : null;

  function fillPrice(areaId: number) {
    const area = areas.find((item) => item.id === areaId);
    if (area) {
      setValue("price", Number(area.deliveryFee), { shouldValidate: true });
    } else {
      resetField("price");
    }
  }

  function chooseCustomer(customer: Customer) {
    setCustomer(customer);
    setValue("customerId", customer.id, { shouldValidate: true });

    const area = areas.find((item) => item.id === customer.areaId);
    if (area?.isActive) {
      setValue("areaId", area.id, { shouldValidate: true });
      fillPrice(area.id);
    } else {
      resetField("areaId");
      resetField("price");
    }
  }

  async function onSubmit(values: ShipmentInput) {
    try {
      if (shipment) {
        await apiFetch(`/api/shipments/${shipment.id}`, {
          method: "PATCH",
          body: JSON.stringify(values),
        });
        toast.success("Shipment updated");
        queryClient.invalidateQueries();
        router.push(`/shipments/${shipment.id}`);
      } else {
        const data = await apiFetch<{ shipment: { id: number } }>(
          "/api/shipments",
          { method: "POST", body: JSON.stringify(values) },
        );
        toast.success("Shipment created");
        queryClient.invalidateQueries();
        router.replace(`/shipments/${data.shipment.id}`);
      }
    } catch (error) {
      if (shipment && error instanceof ApiError && error.status === 409) {
        toast.error(error.message);
        queryClient.invalidateQueries();
        router.push(`/shipments/${shipment.id}`);
        return;
      }

      const fields = error instanceof ApiError ? error.fields : undefined;
      if (fields?.customerId) {
        setError("customerId", { message: fields.customerId[0] });
        return;
      }
      if (fields?.areaId) {
        setError("areaId", { message: fields.areaId[0] });
        return;
      }
      if (fields?.price) {
        setError("price", { message: fields.price[0] });
        return;
      }
      const message = shipment
        ? "Couldn't update the shipment. Try again."
        : "Couldn't create the shipment. Try again.";
      setError("root", { message: message });
    }
  }

  if (areasRequest.error && !areasRequest.data) {
    return (
      <ErrorState
        title="Areas didn't load"
        onRetry={() => {
          areasRequest.refetch();
        }}
      />
    );
  }
  if ((shipment || startArea) && !areasRequest.data) {
    return <TableSkeleton label="Loading shipment" />;
  }

  const submitLabel = shipment ? "Save changes" : "Create shipment";
  const savingLabel = shipment ? "Saving..." : "Creating...";
  const backHref = shipment ? `/shipments/${shipment.id}` : "/shipments";
  return (
    <div className="flex flex-wrap items-start gap-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-[3_1_460px] flex-col gap-5.5 rounded-[18px] border bg-white p-7"
      >
        <CustomerFields
          customer={customer}
          areas={areas}
          currentAreaId={shipment?.areaId}
          onCustomerSelect={chooseCustomer}
          onAreaChange={fillPrice}
          register={register}
          errors={errors}
        />
        <ParcelFields register={register} errors={errors} />
        <FieldError id="form-error" message={errors.root?.message} />

        <div className="flex flex-wrap justify-end gap-2.5 pt-1.5">
          <Button
            asChild
            variant="outline"
            className="h-12 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
          >
            <Link href={backHref}>Cancel</Link>
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || isSubmitSuccessful}
            className="h-12 rounded-lg px-5.5 text-[15px] font-semibold"
          >
            {isSubmitting ? savingLabel : submitLabel}
          </Button>
        </div>
      </form>
      <ShipmentSummary
        deliverTo={deliverTo}
        trackingNumber={shipment?.trackingNumber}
      />
    </div>
  );
}
