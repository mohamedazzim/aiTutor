import { VideoProgress } from "../VideoProgress";

export default function VideoProgressExample() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <VideoProgress
        progress={45}
        currentStep="Processing audio narration for step 3 of 5..."
        steps={[
          { label: "Analyzing question", status: "completed" },
          { label: "Generating script", status: "completed" },
          { label: "Creating audio", status: "in-progress" },
          { label: "Rendering video", status: "pending" },
        ]}
      />
    </div>
  );
}
