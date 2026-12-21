import type { SessionUser } from "@/types/auth";
import { getInitials } from "@/lib/get-initials";
import { LogoutButton } from "@/components/logout-button";

export function SidebarUser({ user }: { user: SessionUser }) {
  return (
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
  );
}
