import { MobileFieldPage } from "@/features/employee-portal/components/MobileFieldPage";
export default function Page() { return <MobileFieldPage title="Field Reports" sections={["Daily Labor Report", "Job Safety Analysis", "Safety Event", "Timesheets"]} links={[{"label": "My Reports", "href": "/employee/reports"}]} />; }
