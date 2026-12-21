import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
export const instant = false;
export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?expired=1");
  }

  return (
    <div className="flex h-dvh">
      <aside className="bg-sidebar hidden w-58 shrink-0 md:block">
        {/* Sidebar: part 2 */}
      </aside>
      <main className="min-w-0 flex-1 overflow-y-auto px-[clamp(20px,3vw,44px)] py-8">
        {children}
      </main>
    </div>
  );
}
