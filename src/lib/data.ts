export type WorkflowStatus = "active" | "paused" | "error";

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: WorkflowStatus;
  updated: string;
}

export type ActivityKind = "success" | "error" | "info" | "warning";

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  kind: ActivityKind;
}

export const workflows: Workflow[] = [
  {
    id: "1",
    name: "Nightly ETL",
    description: "Extract and transform nightly data from the warehouse",
    status: "active",
    updated: "2h ago",
  },
  {
    id: "2",
    name: "Data Sync",
    description: "Keep the warehouse and app database in sync",
    status: "active",
    updated: "5h ago",
  },
  {
    id: "3",
    name: "Report Builder",
    description: "Generate daily summary reports",
    status: "paused",
    updated: "1d ago",
  },
  {
    id: "4",
    name: "Webhook Handler",
    description: "Handle incoming webhook events",
    status: "error",
    updated: "2d ago",
  },
];

export const activities: ActivityItem[] = [
  { id: "1", text: "Workflow 'Nightly ETL' completed successfully", time: "2m ago", kind: "success" },
  { id: "2", text: "Execution of 'Data Sync' finished with 3 nodes", time: "14m ago", kind: "info" },
  { id: "3", text: "Workflow 'Webhook Handler' failed: HTTP 500", time: "1h ago", kind: "error" },
  { id: "4", text: "Workflow 'Report Builder' paused by user", time: "3h ago", kind: "warning" },
  { id: "5", text: "Execution of 'Nightly ETL' completed successfully", time: "6h ago", kind: "success" },
];

export const executionStats = {
  successful: 126,
  failed: 4,
};
