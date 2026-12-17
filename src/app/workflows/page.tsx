"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Power, Search, Trash2 } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { WorkflowForm } from "@/components/workflows/WorkflowForm";
import { DeleteWorkflowDialog } from "@/components/workflows/DeleteWorkflowDialog";
import type { Workflow, WorkflowStatus } from "@/lib/data";
import { workflows as initialWorkflows } from "@/lib/data";

type StatusFilter = "all" | "active" | "disabled";

const FILTERS: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Disabled", value: "disabled" },
];

const statusBadge: Record<
  WorkflowStatus,
  { label: string; variant: "default" | "secondary" | "destructive" }
> = {
  active: { label: "Active", variant: "default" },
  paused: { label: "Paused", variant: "secondary" },
  error: { label: "Error", variant: "destructive" },
};

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>(initialWorkflows);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Workflow | null>(null);
  const [deleting, setDeleting] = useState<Workflow | null>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return workflows.filter((workflow) => {
      if (query && !workflow.name.toLowerCase().includes(query)) return false;
      if (statusFilter === "active" && workflow.status !== "active") return false;
      if (statusFilter === "disabled" && workflow.status !== "paused") return false;
      return true;
    });
  }, [workflows, search, statusFilter]);

  function handleCreate(values: { name: string; description: string; status: WorkflowStatus }) {
    const workflow: Workflow = {
      id: crypto.randomUUID(),
      name: values.name,
      description: values.description,
      status: values.status,
      updated: "just now",
    };
    setWorkflows((prev) => [workflow, ...prev]);
    setFormOpen(false);
  }

  function handleUpdate(values: { name: string; description: string; status: WorkflowStatus }) {
    if (!editing) return;
    setWorkflows((prev) =>
      prev.map((workflow) => (workflow.id === editing.id ? { ...workflow, ...values, updated: "just now" } : workflow))
    );
    setFormOpen(false);
    setEditing(null);
  }

  function handleToggle(id: string) {
    setWorkflows((prev) =>
      prev.map((workflow) => {
        if (workflow.id !== id) return workflow;
        if (workflow.status === "active") return { ...workflow, status: "paused" };
        if (workflow.status === "paused") return { ...workflow, status: "active" };
        return workflow;
      })
    );
  }

  function handleDelete() {
    if (!deleting) return;
    setWorkflows((prev) => prev.filter((workflow) => workflow.id !== deleting.id));
    setDeleting(null);
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Workflows</h1>
            <p className="text-sm text-muted-foreground">Create and manage your automation workflows.</p>
          </div>
          <Button
            onClick={() => {
              setEditing(null);
              setFormOpen(true);
            }}
          >
            <Plus className="size-4" />
            Create Workflow
          </Button>
        </div>
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search workflows..."
              className="pl-8"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {FILTERS.map((filter) => (
              <Button
                key={filter.value}
                variant={statusFilter === filter.value ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(filter.value)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <Card className="mt-6">
            <CardContent className="py-12 text-center text-muted-foreground">
              No workflows found.
            </CardContent>
          </Card>
        ) : (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Workflows</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-1/3">Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Updated</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((workflow) => {
                    const config = statusBadge[workflow.status];
                    return (
                      <TableRow key={workflow.id}>
                        <TableCell className="font-medium">{workflow.name}</TableCell>
                        <TableCell className="text-muted-foreground">{workflow.description}</TableCell>
                        <TableCell>
                          <Badge variant={config.variant}>{config.label}</Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{workflow.updated}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label={workflow.status === "active" ? `Disable ${workflow.name}` : `Enable ${workflow.name}`}
                              className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                              onClick={() => handleToggle(workflow.id)}
                            >
                              <Power className="size-4" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Edit ${workflow.name}`}
                              className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                              onClick={() => {
                                setEditing(workflow);
                                setFormOpen(true);
                              }}
                            >
                              <Pencil className="size-4" />
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${workflow.name}`}
                              className="rounded-md p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                              onClick={() => setDeleting(workflow)}
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
        <WorkflowForm
          key={editing?.id ?? "new"}
          open={formOpen}
          onOpenChange={setFormOpen}
          onSubmit={editing ? handleUpdate : handleCreate}
          initial={editing ?? undefined}
        />
        <DeleteWorkflowDialog
          open={deleting !== null}
          workflow={deleting ?? undefined}
          onOpenChange={(open) => {
            if (!open) setDeleting(null);
          }}
          onConfirm={handleDelete}
        />
      </main>
    </div>
  );
}
