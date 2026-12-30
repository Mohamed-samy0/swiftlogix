import { format } from "date-fns";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { PAYMENT_METHODS } from "@/lib/constants";
import { paymentSchema, type PaymentInput } from "@/lib/schemas/payment";
import type { ShipmentDetails } from "@/types/shipment";
import { ApiError, apiFetch } from "@/lib/api/client";
import { toast } from "sonner";
import { PaymentFields } from "./payment-fields";

type AddPaymentFormProps = {
  shipment: ShipmentDetails;
  onCancel: () => void;
  onSaved: () => void;
};

export function AddPaymentForm({
  shipment,
  onCancel,
  onSaved,
}: AddPaymentFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      method: PAYMENT_METHODS[0],
      note: "",
    },
  });

  const today = format(new Date(), "yyyy-MM-dd");
  const [paidOn, setPaidOn] = useState(today);

  function payAll() {
    setValue("amount", Number(shipment.remaining), { shouldValidate: true });
  }

  async function onSubmit(values: PaymentInput) {
    const isToday = !paidOn || paidOn === today;

    try {
      await apiFetch(`/api/shipments/${shipment.id}/payments`, {
        method: "POST",
        body: JSON.stringify({
          ...values,
          note: values.note || undefined,
          paidAt: isToday ? undefined : new Date(`${paidOn}T12:00`),
        }),
      });
      toast.success("Payment added");
      onSaved();
    } catch (error) {
      const fields = error instanceof ApiError ? error.fields : undefined;

      if (fields?.amount) {
        setError("amount", { message: fields.amount.join(", ") });
        return;
      }
      if (error instanceof ApiError && error.status === 409) {
        toast.error(error.message);
        onSaved();
        return;
      }

      if (fields?.paidAt) {
        setError("paidAt", { message: fields.paidAt[0] });
        return;
      }

      setError("root", { message: "Couldn't save the payment. Try again." });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4.5"
    >
      <PaymentFields
        register={register}
        errors={errors}
        remaining={shipment.remaining}
        onPayAll={payAll}
        today={today}
        paidOn={paidOn}
        onPaidOnChange={setPaidOn}
      />
      <FieldError id="form-error" message={errors.root?.message} />

      <div className="flex flex-wrap justify-end gap-2.5 pt-1">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-11.5 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-11.5 rounded-lg px-5 text-[15px] font-semibold"
        >
          {isSubmitting ? "Saving..." : "Save payment"}
        </Button>
      </div>
    </form>
  );
}
