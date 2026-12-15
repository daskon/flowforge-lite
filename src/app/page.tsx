import { Activity, CheckCircle2, Plus, Workflow, XCircle } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentWorkflows } from "@/components/dashboard/RecentWorkflows";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Button } from "@/components/ui/button";
import { activities, executionStats, workflows } from "@/lib/data";

export default function Home() {
  const activeWorkflows = workflows.filter((workflow) => workflow.status === "active").length;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
            <p className="text-sm text-muted-foreground">Monitor your automation workflows.</p>
          </div>
          <Button>
            <Plus className="size-4" />
            Create Workflow
          </Button>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Workflows"
            value={workflows.length}
            icon={Workflow}
            description="All workflows in the workspace"
          />
          <StatCard
            label="Active Workflows"
            value={activeWorkflows}
            icon={Activity}
            description="Currently running workflows"
          />
          <StatCard
            label="Successful Executions"
            value={executionStats.successful}
            icon={CheckCircle2}
            description="Total successful runs"
          />
          <StatCard
            label="Failed Executions"
            value={executionStats.failed}
            icon={XCircle}
            description="Total failed runs"
          />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <RecentWorkflows workflows={workflows} />
          <RecentActivity activities={activities} />
        </div>
      </main>
    </div>
  );
}
