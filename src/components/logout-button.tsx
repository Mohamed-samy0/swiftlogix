"use client";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { Spinner } from "./ui/spinner";
import { useQueryClient } from "@tanstack/react-query";

export function LogoutButton() {
  const { logout } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await logout();
      queryClient.clear();
      router.replace("/login");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <Button
      variant="ghost"
      onClick={handleLogout}
      disabled={isLoggingOut}
      size="icon"
      aria-label="Log out"
      className="text-sidebar-foreground hover:bg-sidebar-accent size-9 shrink-0 hover:text-white"
    >
      {isLoggingOut ? (
        <Spinner className="size-5" />
      ) : (
        <LogOut className="size-5" aria-hidden="true" />
      )}
    </Button>
  );
}
