import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Share2, RefreshCw } from "lucide-react";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  onRegenerate?: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

export function VideoPlayer({
  videoUrl,
  title,
  onRegenerate,
  onDownload,
  onShare,
}: VideoPlayerProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">{title}</h3>

        <div className="aspect-video rounded-lg overflow-hidden bg-muted">
          <video
            controls
            className="w-full h-full"
            src={videoUrl}
            data-testid="video-player"
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={onDownload}
            data-testid="button-download-video"
          >
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onShare}
            data-testid="button-share-video"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onRegenerate}
            data-testid="button-regenerate-video"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Regenerate
          </Button>
        </div>
      </div>
    </Card>
  );
}
