import { ArrowRightLeft, Banknote, CreditCard } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { METHOD_LABELS, PAYMENT_METHODS } from "@/lib/constants";
import type { PaymentFormValues } from "@/lib/schemas/payment";

export const METHOD_ICONS = {
  CASH: Banknote,
  CARD: CreditCard,
  TRANSFER: ArrowRightLeft,
};

const FIELD =
  "h-12 rounded-lg border-[1.5px] bg-white px-3.5 text-base md:text-base aria-invalid:ring-0";

type PaymentFieldsProps = {
  register: UseFormRegister<PaymentFormValues>;
  errors: FieldErrors<PaymentFormValues>;
  remaining: string;
  onPayAll: () => void;
  today: string;
  paidOn: string;
  onPaidOnChange: (value: string) => void;
};

export function PaymentFields({
  register,
  errors,
  remaining,
  onPayAll,
  today,
  paidOn,
  onPaidOnChange,
}: PaymentFieldsProps) {
  return (
    <>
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
            onClick={onPayAll}
            className="h-12 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
          >
            Pay all {remaining}
          </Button>
        </div>
        {errors.amount ? (
          <FieldError id="amount-help" message={errors.amount.message} />
        ) : (
          <p id="amount-help" className="text-muted-foreground text-[13px]">
            Up to {remaining} EGP. More than that will be refused.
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="paidOn" className="font-semibold">
            Date
          </Label>
          <Input
            id="paidOn"
            type="date"
            max={today}
            value={paidOn}
            onChange={(event) => onPaidOnChange(event.target.value)}
            aria-invalid={!!errors.paidAt}
            aria-describedby="paidOn-error"
            className={FIELD}
          />
          <FieldError id="paidOn-error" message={errors.paidAt?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="note" className="font-semibold">
            Note
            <span className="text-muted-foreground font-normal">
              (optional)
            </span>
          </Label>
          <Input
            id="note"
            maxLength={200}
            placeholder="For example: paid at the door"
            className={FIELD}
            {...register("note")}
          />
        </div>
      </div>
    </>
  );
}
