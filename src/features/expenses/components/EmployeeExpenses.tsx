import { EmployeeWorkspace } from "@/components/ui/EmployeeWorkspace";
export function EmployeeExpenses() {
  return (
    <EmployeeWorkspace
      title="Expenses & Purchasing"
      views={[
        {
          label: "My Expenses",
          columns: [
            "Date",
            "Category",
            "Job",
            "Description",
            "Amount",
            "Status",
            "Receipt",
          ],
          action: "New expense",
        },
        {
          label: "My Purchase Orders",
          columns: ["PO #", "Job", "Vendor", "Total", "Status"],
          action: "New purchase order",
        },
      ]}
      metrics={[]}
    />
  );
}
