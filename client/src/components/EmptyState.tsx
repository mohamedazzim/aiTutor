import { Button } from "@/components/ui/button";
import { Sparkles, MessageSquare } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: "sparkles" | "message";
}

export function EmptyState({
  title = "Ask your first question",
  description = "Get instant text answers with optional video tutorials tailored to your learning needs",
  actionLabel,
  onAction,
  icon = "sparkles",
}: EmptyStateProps) {
  const Icon = icon === "sparkles" ? Sparkles : MessageSquare;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="rounded-full bg-primary/10 p-6 mb-4">
        <Icon className="h-12 w-12 text-primary" />
      </div>
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      <p className="text-muted-foreground max-w-md mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} data-testid="button-empty-state-action">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
