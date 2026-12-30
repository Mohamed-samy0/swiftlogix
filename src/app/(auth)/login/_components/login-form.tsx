"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "@/lib/schemas/auth";
import { useForm } from "react-hook-form";
import { CircleAlert } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useRouter, useSearchParams } from "next/navigation";
import { getSafeRedirect } from "@/lib/safe-redirect";
import { useAuth } from "@/contexts/auth-context";
import { SessionEndedNotice } from "./session-ended-notice";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isExpired = searchParams.has("expired");

  async function onSubmit(values: LoginInput) {
    try {
      const result = await login(values);

      if (result === "invalid") {
        setError("root", { message: "Invalid email or password" });
        return;
      }
      if (result === "locked") {
        setError("root", {
          message: "Too many attempts. Try again in 15 minutes.",
        });
        return;
      }
      if (result === "server-error") {
        setError("root", {
          message: "Something went wrong. Please try again.",
        });
        return;
      }

      const next = searchParams.get("next");
      router.replace(getSafeRedirect(next));
    } catch {
      setError("root", {
        message: "Can't reach the server. Check your connection.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5.5"
    >
      {isExpired && <SessionEndedNotice />}
      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="font-semibold">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-12 rounded-lg px-4 text-base"
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="text-danger text-sm">
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="password" className="font-semibold">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          className="h-12 rounded-lg px-4 text-base"
          {...register("password")}
        />
        {errors.password && (
          <p id="password-error" className="text-danger text-sm">
            {errors.password.message}
          </p>
        )}
      </div>

      {errors.root && (
        <p
          role="alert"
          className="text-danger flex items-center gap-1.5 text-sm"
        >
          <CircleAlert className="size-4" aria-hidden="true" />
          {errors.root.message}
        </p>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-13 rounded-lg text-base font-semibold"
      >
        {isSubmitting && <Spinner />}
        {isSubmitting ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
