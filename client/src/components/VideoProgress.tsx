import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, Loader2, XCircle } from "lucide-react";

interface Step {
  label: string;
  status: "completed" | "in-progress" | "pending" | "failed";
}

interface VideoProgressProps {
  progress: number;
  currentStep?: string;
  steps?: Step[];
}

const defaultSteps: Step[] = [
  { label: "Analyzing question", status: "completed" },
  { label: "Generating script", status: "in-progress" },
  { label: "Creating audio", status: "pending" },
  { label: "Rendering video", status: "pending" },
];

export function VideoProgress({
  progress,
  currentStep,
  steps = defaultSteps,
}: VideoProgressProps) {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Generating Video Tutorial</h3>
            <Badge variant="secondary" data-testid="text-progress-percent">
              {progress}%
            </Badge>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-3">
              {step.status === "completed" && (
                <CheckCircle2 className="h-5 w-5 text-chart-2 flex-shrink-0" />
              )}
              {step.status === "in-progress" && (
                <Loader2 className="h-5 w-5 text-primary animate-spin flex-shrink-0" />
              )}
              {step.status === "pending" && (
                <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              )}
              {step.status === "failed" && (
                <XCircle className="h-5 w-5 text-destructive flex-shrink-0" />
              )}
              <span
                className={
                  step.status === "in-progress"
                    ? "font-medium"
                    : step.status === "completed"
                    ? "text-muted-foreground"
                    : "text-muted-foreground"
                }
                data-testid={`text-step-${index}`}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {currentStep && (
          <p className="text-sm text-muted-foreground" data-testid="text-current-step">
            {currentStep}
          </p>
        )}
      </div>
    </Card>
  );
}
