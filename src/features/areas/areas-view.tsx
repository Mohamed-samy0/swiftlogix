"use client";

import { apiFetch } from "@/lib/api/client";
import type { Area } from "@/types/area";
import { useEffect, useState } from "react";
import { AreasTable } from "./areas-table";
import { TableSkeleton } from "@/components/table-skeleton";
import { ErrorState } from "@/components/error-state";
import { EmptyState } from "@/components/empty-state";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { NEW_BUTTON, PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { AreaForm } from "./area-form";
import { toast } from "sonner";
import { DeleteAreaDialog } from "./delete-area-dialog";
import { cn } from "@/lib/utils";
import { useAreas } from "@/hooks/use-areas";
import { useQueryClient } from "@tanstack/react-query";

export function AreasView() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingArea, setEditingArea] = useState<Area | null>(null);
  const [deletingArea, setDeletingArea] = useState<Area | null>(null);

  const {
    data,
    error,
    isPending: isLoading,
    isPlaceholderData: isUpdating,
    refetch: reload,
  } = useAreas(debouncedSearch);
  const queryClient = useQueryClient();
  function refreshAreas() {
    queryClient.invalidateQueries({ queryKey: ["areas"] });
  }
  const areas = data?.areas ?? [];

  function openCreateForm() {
    setEditingArea(null);
    setIsFormOpen(true);
  }

  function openEditForm(area: Area) {
    setEditingArea(area);
    setIsFormOpen(true);
  }

  async function toggleActive(area: Area) {
    try {
      await apiFetch(`/api/areas/${area.id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !area.isActive }),
      });
      refreshAreas();
    } catch {
      toast.error(`Couldn't update ${area.name}. Try again.`);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  let content = (
    <AreasTable
      areas={areas}
      onEdit={openEditForm}
      onToggleActive={toggleActive}
      onDelete={setDeletingArea}
    />
  );
  if (isLoading || (isUpdating && areas.length === 0)) {
    content = <TableSkeleton label="Loading areas" />;
  } else if (error) {
    content = <ErrorState title="Areas didn't load" onRetry={reload} />;
  } else if (areas.length === 0) {
    content = debouncedSearch ? (
      <EmptyState
        title="No areas found"
        description="Try another name, or clear the search."
      />
    ) : (
      <EmptyState
        title="No areas yet"
        description="Add the zones you deliver to and the fee for each."
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Areas"
        description="Delivery zones and the fee charged for each."
        action={
          <Button onClick={openCreateForm} className={NEW_BUTTON}>
            <Plus className="size-4.5" aria-hidden="true" />
            New area
          </Button>
        }
      />
      <section className="overflow-hidden rounded-[18px] border bg-white">
        <div className="border-b p-4">
          <div className="relative">
            <Search
              className="text-muted-foreground absolute top-3.25 left-3.5 size-4.5"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Search areas"
              placeholder="Search areas"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-11 rounded-[11px] bg-white pl-10.5 text-[15px]"
            />
          </div>
        </div>
        <div
          aria-busy={isUpdating}
          className={cn(
            "*:rounded-none *:border-0",
            isUpdating && "opacity-50",
          )}
        >
          {content}
        </div>
      </section>
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="gap-5 rounded-[20px] p-6 sm:max-w-120">
          <DialogTitle className="font-heading text-2xl font-bold tracking-[-0.02em]">
            {editingArea ? "Edit area" : "New area"}
          </DialogTitle>
          <AreaForm
            area={editingArea}
            onCancel={() => setIsFormOpen(false)}
            onSaved={() => {
              setIsFormOpen(false);
              refreshAreas();
              toast.success(editingArea ? "Area updated" : "Area created");
            }}
          />
        </DialogContent>
      </Dialog>
      <DeleteAreaDialog
        onDeleted={() => {
          setDeletingArea(null);
          refreshAreas();
        }}
        onTurnOff={toggleActive}
        area={deletingArea}
        onClose={() => setDeletingArea(null)}
      />
    </>
  );
}
