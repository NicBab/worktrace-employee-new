import { EmployeeWorkspace } from "@/features/employee-portal/components/EmployeeWorkspace";
export default function Page() { return <EmployeeWorkspace title="My Work" views={[{"label": "My Jobs", "columns": ["Number", "Name", "Customer", "Scheduled", "Status"]}, {"label": "My Projects", "columns": ["Number", "Name", "Customer", "Ends", "Status"]}]} metrics={[]} />; }
