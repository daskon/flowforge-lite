import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Workflow } from "@/lib/data";

interface DeleteWorkflowDialogProps {
  open: boolean;
  workflow?: Workflow;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function DeleteWorkflowDialog({ open, workflow, onOpenChange, onConfirm }: DeleteWorkflowDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Workflow</DialogTitle>
          <DialogDescription>
            {workflow
              ? `Are you sure you want to delete '${workflow.name}'? This action cannot be undone.`
              : "Are you sure you want to delete this workflow? This action cannot be undone."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
