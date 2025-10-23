import { VideoPlayer } from "../VideoPlayer";

export default function VideoPlayerExample() {
  return (
    <div className="max-w-4xl mx-auto">
      <VideoPlayer
        videoUrl="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        title="Binary Search Trees Explained"
        onRegenerate={() => console.log("Regenerate clicked")}
        onDownload={() => console.log("Download clicked")}
        onShare={() => console.log("Share clicked")}
      />
    </div>
  );
}
