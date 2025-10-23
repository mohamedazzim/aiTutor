import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles } from "lucide-react";

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  isLoading?: boolean;
}

export function QuestionInput({ onSubmit, isLoading }: QuestionInputProps) {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim() && !isLoading) {
      onSubmit(question.trim());
      setQuestion("");
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask me anything... e.g., How do I reverse a string in Python?"
            className="resize-none min-h-[120px] pr-12 text-base"
            data-testid="input-question"
            disabled={isLoading}
          />
          <Sparkles className="absolute top-4 right-4 h-5 w-5 text-muted-foreground" />
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {question.length} characters
          </p>
          <Button
            type="submit"
            disabled={!question.trim() || isLoading}
            data-testid="button-submit-question"
          >
            {isLoading ? (
              <>Processing...</>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Ask Question
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
