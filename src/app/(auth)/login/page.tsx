// src/app/(auth)/login/page.tsx
import { LoginRouteArt } from "@/components/login-route-art";
import { Logo } from "@/components/logo";

export default function LoginPage() {
  return (
    <div className="text-foreground flex min-h-screen flex-wrap bg-white">
      {/* Left: the form */}
      <main className="flex flex-1 basis-[calc(480px+clamp(48px,12vw,192px))] flex-col justify-between gap-12 px-[clamp(24px,6vw,96px)] py-12">
        <Logo />

        <div className="flex w-full max-w-[400px] flex-col gap-[22px]">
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

      {/* Right: brand panel */}
      <aside className="bg-sidebar relative hidden min-h-[560px] flex-1 basis-[520px] flex-col justify-end overflow-hidden p-14 text-white lg:flex">
        <LoginRouteArt />

        <div className="relative flex max-w-[430px] flex-col gap-3.5 rounded-[18px] border border-white/14 bg-white/6 px-6 py-[22px] leading-[normal] backdrop-blur-[6px]">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[17px] font-semibold tabular-nums">
              SL-000214
            </span>
            <span className="bg-brand-amber text-sidebar rounded-full px-2.5 py-1 text-[13px] font-semibold">
              Arriving today
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-[15px] text-[#DCE3F5]">
            <span>Maadi</span>
            <span className="h-0.5 flex-1 bg-[repeating-linear-gradient(90deg,#5B7BFF_0_6px,transparent_6px_12px)]" />
            <span>Heliopolis</span>
          </div>
          <p className="text-sm leading-normal text-[#B9C3DD]">
            Picked up 10:40, on the road since 11:15
          </p>
        </div>

        <h2 className="font-heading relative mt-7 max-w-[420px] text-4xl leading-[1.1] font-bold tracking-[-0.03em]">
          From pickup to doorstep, on one screen.
        </h2>
      </aside>
    </div>
  );
}
