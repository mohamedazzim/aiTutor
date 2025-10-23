import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { answerQuestion, analyzeComplexity } from "./gemini";
import { insertQuestionSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/ask - Submit a question and get an AI-generated answer
  app.post("/api/ask", async (req, res) => {
    try {
      // Validate request body
      const result = insertQuestionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({
          error: fromZodError(result.error).toString(),
        });
      }

      const { text } = result.data;

      // Generate AI answer first (before persisting) to avoid orphaned questions
      const answerText = await answerQuestion(text);

      // Analyze complexity
      const analysis = analyzeComplexity(answerText);

      // Only persist after successful generation
      const question = await storage.createQuestion({ text });

      const answer = await storage.createAnswer({
        questionId: question.id,
        text: answerText,
        wordCount: analysis.wordCount,
        complexityScore: analysis.complexityScore,
        buttonPriority: analysis.buttonPriority,
        buttonCopy: analysis.buttonCopy,
        videoJobId: null,
      });

      // Return combined response
      res.json({
        question,
        answer: {
          ...answer,
          estimatedLength: analysis.estimatedLength,
        },
      });
    } catch (error) {
      console.error("Error in /api/ask:", error);
      res.status(500).json({
        error: "Failed to process question. Please try again.",
      });
    }
  });

  // GET /api/questions - Get all questions with their answers
  app.get("/api/questions", async (req, res) => {
    try {
      const questions = await storage.getAllQuestions();

      // Get answers for each question and filter out any without answers
      const questionsWithAnswers = await Promise.all(
        questions.map(async (question) => {
          const answer = await storage.getAnswerByQuestionId(question.id);
          return answer ? { question, answer } : null;
        })
      );

      // Filter out null entries (questions without answers)
      const validQA = questionsWithAnswers.filter((qa) => qa !== null);

      res.json(validQA);
    } catch (error) {
      console.error("Error in /api/questions:", error);
      res.status(500).json({
        error: "Failed to retrieve questions.",
      });
    }
  });

  // POST /api/answers/:id/generate-video - Request video generation (stub for future)
  app.post("/api/answers/:id/generate-video", async (req, res) => {
    try {
      const { id } = req.params;
      const answer = await storage.getAnswer(id);

      if (!answer) {
        return res.status(404).json({ error: "Answer not found" });
      }

      // Create video job (stub - actual implementation in Phase 2)
      const videoJob = await storage.createVideoJob({
        answerId: id,
        status: "pending",
        progress: 0,
        outputUrl: null,
        error: null,
      });

      // TODO: Implement actual video generation pipeline in Phase 2
      // This would integrate with Remotion, Coqui TTS, and Cloudflare R2

      res.json({
        videoJobId: videoJob.id,
        status: videoJob.status,
        message: "Video generation feature coming in Phase 2",
      });
    } catch (error) {
      console.error("Error in /api/answers/:id/generate-video:", error);
      res.status(500).json({
        error: "Failed to create video job.",
      });
    }
  });

  // GET /api/video-jobs/:id/status - Check video generation status (stub for future)
  app.get("/api/video-jobs/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const videoJob = await storage.getVideoJob(id);

      if (!videoJob) {
        return res.status(404).json({ error: "Video job not found" });
      }

      res.json(videoJob);
    } catch (error) {
      console.error("Error in /api/video-jobs/:id/status:", error);
      res.status(500).json({
        error: "Failed to retrieve video job status.",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
