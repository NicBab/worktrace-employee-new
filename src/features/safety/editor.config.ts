import { Plus, AlertTriangle, CheckCircle } from "lucide-react";
export const safetyFields = [
  "Job Description",
  "Scope of Work",
  "Weather Summary",
  "Temperature",
  "Wind",
  "Site Conditions",
];
export const safetySections = [
  {
    name: "Work Steps",
    singular: "Step",
    empty: "No work steps",
    hint: "Break the job into ordered steps.",
    icon: Plus,
    fields: ["Description"],
  },
  {
    name: "Hazard Identification",
    singular: "Hazard",
    empty: "No hazards identified",
    hint: "Identify hazards before work begins.",
    icon: AlertTriangle,
    fields: ["Hazard", "Risk", "Controls"],
  },
  {
    name: "Crew Acknowledgments",
    singular: "",
    empty: "No crew acknowledgments",
    hint: "Crew members must acknowledge the JSA before supervisor review.",
    icon: CheckCircle,
    fields: [],
  },
];
