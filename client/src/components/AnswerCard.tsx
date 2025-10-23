import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlayCircle, Sparkles, Clock } from "lucide-react";
import type { ButtonPriority } from "@shared/schema";

interface AnswerCardProps {
  question: string;
  answer: string;
  wordCount: number;
  complexityScore: number;
  buttonPriority: ButtonPriority;
  buttonCopy: string;
  estimatedLength?: string;
  onGenerateVideo?: () => void;
  isGenerating?: boolean;
}

export function AnswerCard({
  question,
  answer,
  wordCount,
  complexityScore,
  buttonPriority,
  buttonCopy,
  estimatedLength = "2-3 min",
  onGenerateVideo,
  isGenerating,
}: AnswerCardProps) {
  const getButtonVariant = () => {
    switch (buttonPriority) {
      case "essential":
        return "default";
      case "recommended":
        return "default";
      case "optional":
        return "outline";
      default:
        return "outline";
    }
  };

  const getComplexityLabel = () => {
    if (complexityScore >= 70) return "Complex";
    if (complexityScore >= 40) return "Moderate";
    return "Simple";
  };

  const getComplexityColor = () => {
    if (complexityScore >= 70) return "bg-chart-3 text-white";
    if (complexityScore >= 40) return "bg-chart-1 text-white";
    return "bg-muted text-muted-foreground";
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold leading-snug">{question}</h3>
            <Badge className={getComplexityColor()} data-testid="badge-complexity">
              {getComplexityLabel()}
            </Badge>
          </div>
        </div>

        <div className="prose prose-sm max-w-none">
          <div className="text-foreground leading-relaxed whitespace-pre-wrap">
            {answer}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span data-testid="text-word-count">{wordCount} words</span>
            {estimatedLength && (
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {estimatedLength}
              </span>
            )}
          </div>

          <Button
            variant={getButtonVariant()}
            onClick={onGenerateVideo}
            disabled={isGenerating}
            data-testid="button-generate-video"
            className={buttonPriority === "essential" ? "animate-pulse" : ""}
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            {isGenerating ? "Generating..." : buttonCopy}
          </Button>
        </div>
      </div>
    </Card>
  );
}
