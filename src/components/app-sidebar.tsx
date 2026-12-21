import type { SessionUser } from "@/types/auth";
import Image from "next/image";
import { LogoutButton } from "@/components/logout-button";
import { SidebarNav } from "@/components/sidebar-nav";

export function AppSidebar({ user }: { user: SessionUser }) {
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

      <SidebarNav />

      <div className="border-sidebar-border mt-auto flex items-center gap-2.5 border-t px-2 pt-3">
        <span className="bg-brand-amber text-brand-amber-foreground flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">
          {getInitials(user.name)}
        </span>

        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-semibold">{user.name}</span>
          <span
            title={user.email}
            className="text-sidebar-foreground truncate text-[13px]"
          >
            {user.email}
          </span>
        </div>

        <LogoutButton />
      </div>
    </nav>
  );
}

function getInitials(name: string): string {
  const words = name.split(" ").filter((word) => word !== "");
  const firstTwo = words.slice(0, 2);
  const initials = firstTwo.map((word) => word[0].toUpperCase());
  return initials.join("");
}
