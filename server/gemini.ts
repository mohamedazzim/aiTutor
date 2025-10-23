// Using Gemini AI blueprint for text generation
// Reference: blueprint:javascript_gemini
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function answerQuestion(question: string): Promise<string> {
  const prompt = `You are an intelligent teaching assistant. Answer the following question clearly and concisely. 
If the answer involves code, provide examples. If it's a complex topic, break it down into understandable parts.

Question: ${question}

Provide a helpful, educational answer:`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  return response.text || "I couldn't generate an answer. Please try again.";
}

export interface ComplexityAnalysis {
  wordCount: number;
  complexityScore: number;
  buttonPriority: "optional" | "recommended" | "essential";
  buttonCopy: string;
  estimatedLength: string;
}

export function analyzeComplexity(answer: string): ComplexityAnalysis {
  const words = answer.split(/\s+/);
  const wordCount = words.length;
  
  // Complexity factors
  const hasCode = /```|`[^`]+`|def |function |class |import |const |let |var /.test(answer);
  const hasSteps = /step|first|second|third|then|next|finally/i.test(answer);
  const hasLists = /\n[-*•]\s|\n\d+\.\s/.test(answer);
  const technicalTerms = /algorithm|complexity|data structure|optimization|recursion|iteration/i.test(answer);
  const hasMath = /\+|\-|\*|\/|=|∑|∫|√/.test(answer);
  
  // Calculate base score from word count (0-100 scale)
  let score = Math.min(50, Math.floor(wordCount / 2));
  
  // Add complexity modifiers
  if (hasCode) score += 25;
  if (hasSteps) score += 15;
  if (hasLists) score += 10;
  if (technicalTerms) score += 15;
  if (hasMath) score += 10;
  
  // Cap at 100
  score = Math.min(100, score);
  
  // Determine priority and messaging
  let buttonPriority: "optional" | "recommended" | "essential";
  let buttonCopy: string;
  let estimatedLength: string;
  
  if (score >= 70) {
    buttonPriority = "essential";
    buttonCopy = "⭐ Watch full walk-through";
    estimatedLength = "5-7 min";
  } else if (score >= 40) {
    buttonPriority = "recommended";
    buttonCopy = "Best learned via video!";
    estimatedLength = "3-5 min";
  } else {
    buttonPriority = "optional";
    buttonCopy = "Need a video explanation?";
    estimatedLength = "2-3 min";
  }
  
  return {
    wordCount,
    complexityScore: score,
    buttonPriority,
    buttonCopy,
    estimatedLength,
  };
}
