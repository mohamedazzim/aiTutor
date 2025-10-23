import { QuestionInput } from "../QuestionInput";

export default function QuestionInputExample() {
  return (
    <div className="max-w-4xl mx-auto">
      <QuestionInput
        onSubmit={(q) => console.log("Question submitted:", q)}
        isLoading={false}
      />
    </div>
  );
}
