import { Clock, Box, Wrench } from "lucide-react";
export const laborFields = [
  "Work Summary",
  "Progress Notes",
  "Tasks Completed",
  "Tasks Remaining",
  "Issues Discovered",
  "Next Planned Activity",
  "Customer-Visible Notes",
  "Internal Notes",
];
export const weather = [
  "Condition",
  "Temperature",
  "Wind",
  "Precipitation",
  "Ground Conditions",
  "Visibility",
];
export const laborSections = [
  {
    name: "Labor Entries",
    singular: "Labor Entry",
    empty: "No labor entries",
    hint: "Add labor entries for each worker.",
    icon: Clock,
    fields: ["Worker", "Regular hours", "Overtime hours", "Notes"],
  },
  {
    name: "Materials",
    singular: "Material",
    empty: "No materials recorded",
    hint: "Record materials used on this job.",
    icon: Box,
    fields: ["Material", "Quantity", "Unit", "Notes"],
  },
  {
    name: "Equipment",
    singular: "Equipment",
    empty: "No equipment recorded",
    hint: "Record equipment used on this job.",
    icon: Wrench,
    fields: ["Equipment", "Hours", "Notes"],
  },
  {
    name: "Delays & Downtime",
    singular: "Delay",
    empty: "No delays recorded",
    hint: "Record delays and downtime.",
    icon: Clock,
    fields: ["Reason", "Hours", "Notes"],
  },
];
