import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HistoryCard } from "@/components/HistoryCard";
import { AnswerCard } from "@/components/AnswerCard";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap } from "lucide-react";
import { Link } from "wouter";
import type { Question, Answer } from "@shared/schema";

interface QAPair {
  question: Question;
  answer: Answer & { estimatedLength?: string } | null;
}

export default function History() {
  const [selectedQA, setSelectedQA] = useState<QAPair | null>(null);

  const { data: qaHistory = [], isLoading } = useQuery<QAPair[]>({
    queryKey: ["/api/questions"],
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold" data-testid="text-page-title">
                Question History
              </h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading history...</p>
          </div>
        )}

        {!isLoading && qaHistory.length === 0 && (
          <div className="max-w-4xl mx-auto">
            <EmptyState
              title="No questions yet"
              description="Your question history will appear here once you start asking questions"
              actionLabel="Ask a Question"
              onAction={() => (window.location.href = "/")}
              icon="message"
            />
          </div>
        )}

        {!isLoading && qaHistory.length > 0 && !selectedQA && (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">All Questions</h2>
              <p className="text-muted-foreground">
                {qaHistory.length} {qaHistory.length === 1 ? "question" : "questions"} asked
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {qaHistory.map((qa) => (
                <HistoryCard
                  key={qa.question.id}
                  question={qa.question.text}
                  hasVideo={false}
                  createdAt={new Date(qa.question.createdAt)}
                  onClick={() => setSelectedQA(qa)}
                />
              ))}
            </div>
          </div>
        )}

        {selectedQA && selectedQA.answer && (
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              onClick={() => setSelectedQA(null)}
              className="mb-4"
              data-testid="button-back-to-list"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to all questions
            </Button>

            <AnswerCard
              question={selectedQA.question.text}
              answer={selectedQA.answer.text}
              wordCount={selectedQA.answer.wordCount}
              complexityScore={selectedQA.answer.complexityScore}
              buttonPriority={selectedQA.answer.buttonPriority}
              buttonCopy={selectedQA.answer.buttonCopy}
              estimatedLength={selectedQA.answer.estimatedLength}
              onGenerateVideo={() => console.log("Generate video from history")}
            />
          </div>
        )}
      </main>
    </div>
  );
}
