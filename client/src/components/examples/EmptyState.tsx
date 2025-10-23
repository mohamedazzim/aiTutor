import { EmptyState } from "../EmptyState";

export default function EmptyStateExample() {
  return (
    <div className="max-w-4xl mx-auto">
      <EmptyState
        title="Ask your first question"
        description="Get instant text answers with optional video tutorials tailored to your learning needs"
        actionLabel="Start Learning"
        onAction={() => console.log("Action clicked")}
      />
    </div>
  );
}
