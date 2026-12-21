import type { SessionUser } from "@/types/auth";
import { ChartColumn, CreditCard, MapPin, Package, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LogoutButton } from "./logout-button";

const NAV_LINKS = [
  { href: "/shipments", label: "Shipments", icon: Package },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/areas", label: "Areas", icon: MapPin },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/reports", label: "Reports", icon: ChartColumn },
];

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

      <ul className="flex flex-col gap-1">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sidebar-foreground hover:bg-sidebar-accent flex items-center gap-3 rounded-[10px] px-3.5 py-2.75 text-[15px] font-semibold hover:text-white"
            >
              <link.icon
                className="size-5"
                aria-hidden="true"
                strokeWidth={1.6}
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="border-sidebar-border mt-auto flex items-center gap-2.5 border-t px-2 pt-3">
        <span className="bg-brand-amber text-brand-amber-foreground flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">
          {getInitials(user.name)}
        </span>

        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-semibold">{user.name}</span>
          <span className="text-sidebar-foreground truncate text-[13px]">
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
