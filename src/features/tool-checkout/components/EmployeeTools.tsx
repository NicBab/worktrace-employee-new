import { EmployeeWorkspace } from "@/components/ui/EmployeeWorkspace";
export function EmployeeTools() {
  return (
    <EmployeeWorkspace
      title="Tools & Equipment"
      views={[
        {
          label: "Checked out to me",
          columns: ["Tool", "Checked out", "Job", "Status"],
        },
        { label: "Available tools", columns: ["Tool", "Category", "Status"] },
        { label: "Return history", columns: ["Tool", "Returned", "Condition"] },
      ]}
      metrics={[]}
    />
  );
}
