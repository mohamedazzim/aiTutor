import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { QuestionInput } from "@/components/QuestionInput";
import { AnswerCard } from "@/components/AnswerCard";
import { VideoProgress } from "@/components/VideoProgress";
import { VideoPlayer } from "@/components/VideoPlayer";
import { EmptyState } from "@/components/EmptyState";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { History, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import type { Question, Answer } from "@shared/schema";

interface QAPair {
  question: Question;
  answer: Answer & { estimatedLength?: string };
  videoStatus?: "none" | "generating" | "ready";
  videoProgress?: number;
  videoUrl?: string;
}

export default function Home() {
  const [videoStates, setVideoStates] = useState<Record<string, { status: string; progress: number; url?: string }>>({});
  const { toast } = useToast();

  const { data: qaHistory = [], isLoading: isLoadingHistory } = useQuery<QAPair[]>({
    queryKey: ["/api/questions"],
  });

  const askMutation = useMutation({
    mutationFn: async (questionText: string) => {
      const res = await apiRequest("POST", "/api/ask", { text: questionText });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/questions"] });
      toast({
        title: "Answer ready!",
        description: "Your question has been answered.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to get answer. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmitQuestion = async (question: string) => {
    askMutation.mutate(question);
  };

  const handleGenerateVideo = (answerId: string) => {
    // Set video generating state
    setVideoStates((prev) => ({
      ...prev,
      [answerId]: { status: "generating", progress: 0 },
    }));

    // Simulate video generation progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setVideoStates((prev) => ({
        ...prev,
        [answerId]: { ...prev[answerId], progress },
      }));

      if (progress >= 100) {
        clearInterval(interval);
        setVideoStates((prev) => ({
          ...prev,
          [answerId]: {
            status: "ready",
            progress: 100,
            url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          },
        }));
        toast({
          title: "Video ready!",
          description: "Your tutorial video has been generated.",
        });
      }
    }, 800);
  };

  // Filter out any QA pairs without answers (defensive programming)
  const displayedQA = qaHistory
    .filter((qa) => qa.answer !== null)
    .map((qa) => ({
      ...qa,
      videoStatus: videoStates[qa.answer!.id]?.status as "none" | "generating" | "ready" || "none",
      videoProgress: videoStates[qa.answer!.id]?.progress,
      videoUrl: videoStates[qa.answer!.id]?.url,
    }));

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
            <Link href="/history">
              <Button variant="ghost" size="icon" data-testid="button-history">
                <History className="h-5 w-5" />
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <QuestionInput
            onSubmit={handleSubmitQuestion}
            isLoading={askMutation.isPending}
          />

          {displayedQA.length === 0 && !askMutation.isPending && !isLoadingHistory && (
            <EmptyState
              title="Ask your first question"
              description="Get instant text answers with optional video tutorials tailored to your learning needs"
            />
          )}

          <div className="space-y-6">
            {displayedQA.map((qa) => (
              <div key={qa.question.id} className="space-y-4">
                <AnswerCard
                  question={qa.question.text}
                  answer={qa.answer.text}
                  wordCount={qa.answer.wordCount}
                  complexityScore={qa.answer.complexityScore}
                  buttonPriority={qa.answer.buttonPriority}
                  buttonCopy={qa.answer.buttonCopy}
                  estimatedLength={qa.answer.estimatedLength}
                  onGenerateVideo={() => handleGenerateVideo(qa.answer.id)}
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
                    title={`Tutorial: ${qa.question.text}`}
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
