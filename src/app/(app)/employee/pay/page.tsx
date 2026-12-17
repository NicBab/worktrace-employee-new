import { EmployeeWorkspace } from "@/components/ui/EmployeeWorkspace";
export default function Page() { return <EmployeeWorkspace title="Time & Pay" views={[{"label": "Labor history", "columns": ["Date", "Classification", "Regular", "OT", "DT", "Total"]}]} metrics={["Total hours", "Overtime", "Reimbursements", "Est. earnings"]} />; }
