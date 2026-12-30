import z from "zod";

export const loginSchema = z.object({
  email: z
    .string("Please enter a valid email address")
    .trim()
    .toLowerCase()
    .pipe(z.email("Please enter a valid email address").max(254)),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export type LoginInput = z.infer<typeof loginSchema>;
