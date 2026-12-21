import type { SessionUser } from "@/types/auth";
import Image from "next/image";
import { SidebarNav } from "@/components/sidebar-nav";
import { SidebarUser } from "./sidebar-user";

export function AppSidebar({
  user,
  onNavigate,
}: {
  user: SessionUser;
  onNavigate?: () => void;
}) {
  return (
    <nav
      aria-label="Main"
      className="flex h-full flex-col gap-7 px-4 py-6 text-white"
    >
      <div className="flex items-center gap-2.5 px-2">
        <Image src="/logo-mark.svg" alt="" width={34} height={34} />
        <span className="font-heading text-[21px] font-[750] tracking-[-0.03em]">
          SwiftLogix
        </span>
      </div>

      <SidebarNav onNavigate={onNavigate} />

      <SidebarUser user={user} />
    </nav>
  );
}
