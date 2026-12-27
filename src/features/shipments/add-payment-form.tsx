import { ArrowRightLeft, Banknote, CreditCard } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { METHOD_LABELS, PAYMENT_METHODS } from "@/lib/constants";
import { paymentSchema, type PaymentInput } from "@/lib/schemas/payment";
import type { ShipmentDetails } from "@/types/shipment";
import { ApiError, apiFetch } from "@/lib/api/client";
import { toast } from "sonner";

const METHOD_ICONS = {
  CASH: Banknote,
  CARD: CreditCard,
  TRANSFER: ArrowRightLeft,
};

const FIELD =
  "h-12 rounded-lg border-[1.5px] bg-white px-3.5 text-base md:text-base aria-invalid:ring-0";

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

  async function onSubmit(values: PaymentInput) {
    try {
      await apiFetch(`/api/shipments/${shipment.id}/payments`, {
        method: "POST",
        body: JSON.stringify({ ...values, note: values.note || undefined }),
      });
      toast.success("Payment added");
      onSaved();
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        toast.error(error.message);
        onSaved();
        return;
      }
      const fields = error instanceof ApiError ? error.fields : undefined;

      if (fields?.amount) {
        setError("amount", { message: fields.amount.join(", ") });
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
      <div className="flex flex-col gap-2">
        <Label htmlFor="amount" className="font-semibold">
          Amount (EGP)
        </Label>
        <div className="flex gap-2">
          <Input
            id="amount"
            inputMode="decimal"
            aria-invalid={!!errors.amount}
            aria-describedby="amount-help"
            className={`${FIELD} text-xl font-semibold tabular-nums md:text-xl`}
            {...register("amount", { valueAsNumber: true })}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setValue("amount", Number(shipment.remaining), {
                shouldValidate: true,
              })
            }
            className="h-12 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
          >
            Pay all {shipment.remaining}
          </Button>
        </div>
        {errors.amount ? (
          <FieldError id="amount-help" message={errors.amount.message} />
        ) : (
          <p id="amount-help" className="text-muted-foreground text-[13px]">
            Up to {shipment.remaining} EGP. More than that will be refused.
          </p>
        )}
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Method</legend>
        <div className="flex gap-2">
          {PAYMENT_METHODS.map((method) => {
            const Icon = METHOD_ICONS[method];
            return (
              <label
                key={method}
                className="has-checked:border-primary has-checked:bg-accent has-checked:text-accent-foreground has-focus-visible:ring-ring/50 flex min-h-13 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border-[1.5px] bg-white text-[15px] font-semibold has-focus-visible:ring-3"
              >
                <input
                  type="radio"
                  value={method}
                  className="sr-only"
                  {...register("method")}
                />
                <Icon className="size-4.5" aria-hidden="true" />
                {METHOD_LABELS[method]}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <Label htmlFor="note" className="font-semibold">
          Note
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Input
          id="note"
          maxLength={200}
          placeholder="For example: paid at the door"
          className={FIELD}
          {...register("note")}
        />
      </div>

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
