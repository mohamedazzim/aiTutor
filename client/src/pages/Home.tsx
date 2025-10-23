import { useState } from "react";
import { QuestionInput } from "@/components/QuestionInput";
import { AnswerCard } from "@/components/AnswerCard";
import { VideoProgress } from "@/components/VideoProgress";
import { VideoPlayer } from "@/components/VideoPlayer";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { History, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// TODO: remove mock functionality
interface QAPair {
  id: string;
  question: string;
  answer: string;
  wordCount: number;
  complexityScore: number;
  buttonPriority: "optional" | "recommended" | "essential";
  buttonCopy: string;
  videoStatus?: "none" | "generating" | "ready";
  videoProgress?: number;
  videoUrl?: string;
}

export default function Home() {
  const [qaHistory, setQaHistory] = useState<QAPair[]>([]);
  const [isAsking, setIsAsking] = useState(false);
  const { toast } = useToast();

  // TODO: remove mock functionality
  const analyzeComplexity = (answer: string): {
    score: number;
    priority: "optional" | "recommended" | "essential";
    copy: string;
  } => {
    const wordCount = answer.split(/\s+/).length;
    const hasCode = answer.includes("def ") || answer.includes("function") || answer.includes("{");
    const hasSteps = answer.toLowerCase().includes("step") || answer.toLowerCase().includes("first");
    
    let score = Math.min(100, wordCount);
    if (hasCode) score += 20;
    if (hasSteps) score += 15;

    if (score >= 70) {
      return {
        score,
        priority: "essential",
        copy: "⭐ Watch full walk-through",
      };
    } else if (score >= 40) {
      return {
        score,
        priority: "recommended",
        copy: "Best learned via video!",
      };
    } else {
      return {
        score,
        priority: "optional",
        copy: "Need a video explanation?",
      };
    }
  };

  // TODO: remove mock functionality - replace with actual API call
  const mockAnswers: { [key: string]: string } = {
    "reverse": "To reverse a string in Python, you can use slicing with a step of -1:\n\ndef reverse_string(s):\n    return s[::-1]\n\nThis works because s[::-1] creates a slice that starts from the end and moves backwards with a step of -1.",
    "binary": "A Binary Search Tree (BST) is a hierarchical data structure where each node has at most two children. The key property is that for any node, all values in its left subtree are smaller, and all values in its right subtree are larger. This property enables efficient searching, insertion, and deletion operations with O(log n) time complexity in balanced trees.",
    "default": "I understand your question! This is a demonstration answer. The actual implementation will connect to the Gemini AI API to provide intelligent, context-aware responses to any question you ask.",
  };

  const handleSubmitQuestion = async (question: string) => {
    setIsAsking(true);

    // TODO: remove mock functionality - replace with actual API call to /api/ask
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const questionLower = question.toLowerCase();
    let answer = mockAnswers.default;
    
    if (questionLower.includes("reverse") && questionLower.includes("string")) {
      answer = mockAnswers.reverse;
    } else if (questionLower.includes("binary") || questionLower.includes("bst")) {
      answer = mockAnswers.binary;
    }

    const wordCount = answer.split(/\s+/).length;
    const { score, priority, copy } = analyzeComplexity(answer);

    const newQA: QAPair = {
      id: Date.now().toString(),
      question,
      answer,
      wordCount,
      complexityScore: score,
      buttonPriority: priority,
      buttonCopy: copy,
      videoStatus: "none",
    };

    setQaHistory((prev) => [newQA, ...prev]);
    setIsAsking(false);

    toast({
      title: "Answer ready!",
      description: "Your question has been answered.",
    });
  };

  const handleGenerateVideo = (id: string) => {
    // TODO: remove mock functionality - replace with actual API call to /api/answers/:id/generate-video
    setQaHistory((prev) =>
      prev.map((qa) =>
        qa.id === id
          ? { ...qa, videoStatus: "generating", videoProgress: 0 }
          : qa
      )
    );

    // Simulate video generation progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setQaHistory((prev) =>
        prev.map((qa) =>
          qa.id === id ? { ...qa, videoProgress: progress } : qa
        )
      );

      if (progress >= 100) {
        clearInterval(interval);
        setQaHistory((prev) =>
          prev.map((qa) =>
            qa.id === id
              ? {
                  ...qa,
                  videoStatus: "ready",
                  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                }
              : qa
          )
        );
        toast({
          title: "Video ready!",
          description: "Your tutorial video has been generated.",
        });
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold" data-testid="text-app-title">
              EduTutor AI
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" data-testid="button-history">
              <History className="h-5 w-5" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <QuestionInput onSubmit={handleSubmitQuestion} isLoading={isAsking} />

          {qaHistory.length === 0 && !isAsking && (
            <EmptyState
              title="Ask your first question"
              description="Get instant text answers with optional video tutorials tailored to your learning needs"
            />
          )}

          <div className="space-y-6">
            {qaHistory.map((qa) => (
              <div key={qa.id} className="space-y-4">
                <AnswerCard
                  question={qa.question}
                  answer={qa.answer}
                  wordCount={qa.wordCount}
                  complexityScore={qa.complexityScore}
                  buttonPriority={qa.buttonPriority}
                  buttonCopy={qa.buttonCopy}
                  onGenerateVideo={() => handleGenerateVideo(qa.id)}
                  isGenerating={qa.videoStatus === "generating"}
                />

                {qa.videoStatus === "generating" && (
                  <VideoProgress
                    progress={qa.videoProgress || 0}
                    currentStep="Processing video generation..."
                  />
                )}

                {qa.videoStatus === "ready" && qa.videoUrl && (
                  <VideoPlayer
                    videoUrl={qa.videoUrl}
                    title={`Tutorial: ${qa.question}`}
                    onRegenerate={() => console.log("Regenerate video")}
                    onDownload={() => console.log("Download video")}
                    onShare={() => console.log("Share video")}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
