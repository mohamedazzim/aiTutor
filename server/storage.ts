import {
  type User,
  type InsertUser,
  type Question,
  type InsertQuestion,
  type Answer,
  type InsertAnswer,
  type VideoJob,
  type InsertVideoJob,
  users,
  questions,
  answers,
  videoJobs,
} from "@shared/schema";
import { randomUUID } from "crypto";
import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool } from "@neondatabase/serverless";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Question methods
  createQuestion(question: InsertQuestion): Promise<Question>;
  getQuestion(id: string): Promise<Question | undefined>;
  getAllQuestions(): Promise<Question[]>;

  // Answer methods
  createAnswer(answer: InsertAnswer): Promise<Answer>;
  getAnswer(id: string): Promise<Answer | undefined>;
  getAnswerByQuestionId(questionId: string): Promise<Answer | undefined>;

  // Video job methods
  createVideoJob(job: InsertVideoJob): Promise<VideoJob>;
  getVideoJob(id: string): Promise<VideoJob | undefined>;
  updateVideoJob(id: string, updates: Partial<VideoJob>): Promise<VideoJob | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private questions: Map<string, Question>;
  private answers: Map<string, Answer>;
  private videoJobs: Map<string, VideoJob>;

  constructor() {
    this.users = new Map();
    this.questions = new Map();
    this.answers = new Map();
    this.videoJobs = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Question methods
  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const question: Question = {
      ...insertQuestion,
      id,
      userId: null,
      createdAt: new Date(),
    };
    this.questions.set(id, question);
    return question;
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    return this.questions.get(id);
  }

  async getAllQuestions(): Promise<Question[]> {
    return Array.from(this.questions.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  // Answer methods
  async createAnswer(insertAnswer: InsertAnswer): Promise<Answer> {
    const id = randomUUID();
    const answer: Answer = {
      id,
      questionId: insertAnswer.questionId,
      text: insertAnswer.text,
      wordCount: insertAnswer.wordCount,
      complexityScore: insertAnswer.complexityScore,
      buttonPriority: insertAnswer.buttonPriority as "optional" | "recommended" | "essential",
      buttonCopy: insertAnswer.buttonCopy,
      videoJobId: insertAnswer.videoJobId ?? null,
      createdAt: new Date(),
    };
    this.answers.set(id, answer);
    return answer;
  }

  async getAnswer(id: string): Promise<Answer | undefined> {
    return this.answers.get(id);
  }

  async getAnswerByQuestionId(questionId: string): Promise<Answer | undefined> {
    return Array.from(this.answers.values()).find(
      (answer) => answer.questionId === questionId
    );
  }

  // Video job methods
  async createVideoJob(insertJob: InsertVideoJob): Promise<VideoJob> {
    const id = randomUUID();
    const job: VideoJob = {
      id,
      answerId: insertJob.answerId,
      status: insertJob.status as "pending" | "processing" | "completed" | "failed",
      progress: insertJob.progress ?? 0,
      outputUrl: insertJob.outputUrl ?? null,
      error: insertJob.error ?? null,
      startedAt: null,
      finishedAt: null,
    };
    this.videoJobs.set(id, job);
    return job;
  }

  async getVideoJob(id: string): Promise<VideoJob | undefined> {
    return this.videoJobs.get(id);
  }

  async updateVideoJob(
    id: string,
    updates: Partial<VideoJob>
  ): Promise<VideoJob | undefined> {
    const job = this.videoJobs.get(id);
    if (!job) return undefined;

    const updatedJob = { ...job, ...updates };
    this.videoJobs.set(id, updatedJob);
    return updatedJob;
  }
}

export class DbStorage implements IStorage {
  private db;

  constructor() {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    this.db = drizzle(pool);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values([insertUser]).returning();
    return result[0];
  }

  // Question methods
  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const result = await this.db.insert(questions).values([{
      ...insertQuestion,
      userId: null,
    }]).returning();
    return result[0];
  }

  async getQuestion(id: string): Promise<Question | undefined> {
    const result = await this.db.select().from(questions).where(eq(questions.id, id));
    return result[0];
  }

  async getAllQuestions(): Promise<Question[]> {
    const result = await this.db.select().from(questions).orderBy(desc(questions.createdAt));
    return result;
  }

  // Answer methods
  async createAnswer(insertAnswer: InsertAnswer): Promise<Answer> {
    const result = await this.db.insert(answers).values([{
      ...insertAnswer,
      buttonPriority: insertAnswer.buttonPriority as "optional" | "recommended" | "essential",
    }]).returning();
    return result[0];
  }

  async getAnswer(id: string): Promise<Answer | undefined> {
    const result = await this.db.select().from(answers).where(eq(answers.id, id));
    return result[0];
  }

  async getAnswerByQuestionId(questionId: string): Promise<Answer | undefined> {
    const result = await this.db.select().from(answers).where(eq(answers.questionId, questionId));
    return result[0];
  }

  // Video job methods
  async createVideoJob(insertJob: InsertVideoJob): Promise<VideoJob> {
    const result = await this.db.insert(videoJobs).values([{
      ...insertJob,
      status: insertJob.status as "pending" | "processing" | "completed" | "failed",
    }]).returning();
    return result[0];
  }

  async getVideoJob(id: string): Promise<VideoJob | undefined> {
    const result = await this.db.select().from(videoJobs).where(eq(videoJobs.id, id));
    return result[0];
  }

  async updateVideoJob(
    id: string,
    updates: Partial<VideoJob>
  ): Promise<VideoJob | undefined> {
    const result = await this.db
      .update(videoJobs)
      .set(updates)
      .where(eq(videoJobs.id, id))
      .returning();
    return result[0];
  }
}

export const storage = new DbStorage();
