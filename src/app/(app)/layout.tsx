import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AppSidebar } from "@/components/app-sidebar";
import { MobileHeader } from "@/components/mobile-header";
import { QueryProvider } from "@/components/query-provider";
export const instant = false;
export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?expired=1");
  }

  return (
    <QueryProvider>
      <div className="flex h-dvh">
        <aside
          aria-label="Main menu"
          className="bg-sidebar hidden w-58 shrink-0 md:block"
        >
          <AppSidebar user={user} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <MobileHeader user={user} />
          <main className="flex-1 overflow-y-auto px-[clamp(20px,3vw,44px)] py-8 max-md:pb-28">
            {children}
          </main>
        </div>
      </div>
    </QueryProvider>
  );
}
