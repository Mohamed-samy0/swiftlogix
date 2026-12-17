import { Logo } from "@/components/logo";
import { BrandPanel } from "./_components/brand-panel";

export default function LoginPage() {
  return (
    <div className="text-foreground flex min-h-screen flex-wrap bg-white">
      <main className="box-content flex flex-1 basis-120 flex-col justify-between gap-12 px-[clamp(24px,6vw,96px)] py-12">
        <Logo />

        <div className="flex w-full max-w-100 flex-col gap-5.5">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-[40px] leading-[1.1] font-bold tracking-[-0.03em]">
              Welcome back
            </h1>
            <p className="text-muted-foreground text-base leading-normal">
              Log in to manage today&apos;s shipments.
            </p>
          </div>

          {/* LoginForm goes here in part 2 */}
          <div className="text-muted-foreground flex h-72 items-center justify-center rounded-xl border-2 border-dashed text-sm">
            Login form
          </div>
        </div>

        <p className="text-muted-foreground text-sm">
          Accounts are created by your administrator.
        </p>
      </main>
      <BrandPanel />
    </div>
  );
}
