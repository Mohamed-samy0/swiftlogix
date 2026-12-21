"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChartColumn, CreditCard, MapPin, Package, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/shipments", label: "Shipments", icon: Package },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/areas", label: "Areas", icon: MapPin },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/reports", label: "Reports", icon: ChartColumn },
];

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-1">
      {NAV_LINKS.map((link) => {
        const isActive =
          pathname === link.href || pathname.startsWith(link.href + "/");
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-[10px] px-3.5 py-2.75 text-[15px] font-semibold",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-white",
              )}
              onClick={onNavigate}
            >
              <link.icon
                className="size-5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
