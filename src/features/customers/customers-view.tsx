"use client";

import { apiFetch } from "@/lib/api/client";
import { Customer } from "@/types/customer";
import { useEffect, useState } from "react";
import { CustomersTable } from "./customers-table";

export function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    async function loadCustomers() {
      const data = await apiFetch<{ items: Customer[] }>("/api/customers");
      setCustomers(data.items);
    }

    loadCustomers();
  }, []);

  return (
    <section className="overflow-hidden rounded-[18px] border bg-white">
      <CustomersTable customers={customers} />
    </section>
  );
}
