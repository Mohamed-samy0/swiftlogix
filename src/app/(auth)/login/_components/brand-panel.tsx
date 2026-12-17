import { LoginRouteArt } from "./login-route-art";

export function BrandPanel() {
  return (
    <aside className="bg-sidebar relative hidden min-h-[560px] flex-1 basis-[520px] flex-col justify-end overflow-hidden p-14 text-white lg:flex">
      <LoginRouteArt />
      <TrackingCard />
      <h2 className="font-heading relative mt-7 max-w-105 text-4xl font-bold tracking-[-0.03em]">
        From pickup to doorstep, on one screen.
      </h2>
    </aside>
  );
}

function TrackingCard() {
  return (
    <div className="relative box-content flex max-w-95 flex-col gap-3.5 rounded-[18px] border border-white/14 bg-white/6 px-6 py-5.5 leading-[normal] backdrop-blur-[6px]">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[17px] font-semibold tabular-nums">
          SL-000214
        </span>
        <span className="bg-brand-amber text-sidebar rounded-full px-2.5 py-1 text-[13px] font-semibold">
          Arriving today
        </span>
      </div>

      <div className="text-sidebar-soft flex items-center gap-2.5 text-[15px]">
        <span>Maadi</span>
        <span className="h-0.5 flex-1 bg-[repeating-linear-gradient(90deg,var(--color-route-dash)_0_6px,transparent_6px_12px)]" />
        <span>Heliopolis</span>
      </div>

      <p className="text-sidebar-muted text-sm leading-normal">
        Picked up 10:40, on the road since 11:15
      </p>
    </div>
  );
}
