"use client";

import Image from "next/image";
import { Menu } from "lucide-react";
import type { SessionUser } from "@/types/auth";
import { getInitials } from "@/lib/get-initials";
import { AppSidebar } from "@/components/app-sidebar";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

export function MobileHeader({ user }: { user: SessionUser }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-sidebar flex items-center gap-3 p-4 text-white md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label="Open menu"
            className="flex size-11 items-center justify-center rounded-[10px] bg-white/8"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </SheetTrigger>

        <SheetContent side={"left"} className="bg-sidebar w-58 border-0 p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <AppSidebar onNavigate={() => setOpen(false)} user={user} />
        </SheetContent>
      </Sheet>

      <span className="flex flex-1 items-center gap-2">
        <Image src="/logo-mark.svg" alt="" width={30} height={30} />
        <span className="font-heading text-[19px] font-[750] tracking-[-0.03em]">
          SwiftLogix
        </span>
      </span>

      <span className="bg-brand-amber text-brand-amber-foreground flex size-9 shrink-0 items-center justify-center rounded-full text-[13px] font-bold">
        {getInitials(user.name)}
      </span>
    </header>
  );
}
