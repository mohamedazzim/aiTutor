import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, Video, FileText } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface HistoryCardProps {
  question: string;
  hasVideo: boolean;
  videoStatus?: "completed" | "processing" | "failed";
  createdAt: Date;
  onClick?: () => void;
}

export function HistoryCard({
  question,
  hasVideo,
  videoStatus,
  createdAt,
  onClick,
}: HistoryCardProps) {
  const getStatusBadge = () => {
    if (!hasVideo) {
      return (
        <Badge variant="secondary" className="gap-1">
          <FileText className="h-3 w-3" />
          Text Only
        </Badge>
      );
    }

    switch (videoStatus) {
      case "completed":
        return (
          <Badge className="bg-chart-2 text-white gap-1">
            <CheckCircle className="h-3 w-3" />
            Video Ready
          </Badge>
        );
      case "processing":
        return (
          <Badge className="bg-chart-3 text-white gap-1">
            <Clock className="h-3 w-3 animate-spin" />
            Generating...
          </Badge>
        );
      case "failed":
        return (
          <Badge variant="destructive" className="gap-1">
            Failed
          </Badge>
        );
    }
  };

  return (
    <Card
      className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-shadow"
      onClick={onClick}
      data-testid="card-history-item"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium line-clamp-2 flex-1">{question}</p>
          {hasVideo && videoStatus === "completed" && (
            <Video className="h-4 w-4 text-primary flex-shrink-0" />
          )}
        </div>

        <div className="flex items-center justify-between">
          {getStatusBadge()}
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(createdAt, { addSuffix: true })}
          </span>
        </div>
      </div>
    </Card>
  );
}
