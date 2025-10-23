import { HistoryCard } from "../HistoryCard";

export default function HistoryCardExample() {
  return (
    <div className="max-w-md mx-auto space-y-4">
      <HistoryCard
        question="How do I reverse a string in Python?"
        hasVideo={false}
        createdAt={new Date(Date.now() - 1000 * 60 * 15)}
        onClick={() => console.log("Card clicked")}
      />

      <HistoryCard
        question="Explain how binary search trees work with examples"
        hasVideo={true}
        videoStatus="completed"
        createdAt={new Date(Date.now() - 1000 * 60 * 60 * 2)}
        onClick={() => console.log("Card clicked")}
      />

      <HistoryCard
        question="What is the difference between async and await in JavaScript?"
        hasVideo={true}
        videoStatus="processing"
        createdAt={new Date(Date.now() - 1000 * 60 * 5)}
        onClick={() => console.log("Card clicked")}
      />
    </div>
  );
}
