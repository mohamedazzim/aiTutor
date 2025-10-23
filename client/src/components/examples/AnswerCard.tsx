import { AnswerCard } from "../AnswerCard";

export default function AnswerCardExample() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <AnswerCard
        question="How do I reverse a string in Python?"
        answer="To reverse a string in Python, you can use slicing with a step of -1:\n\ndef reverse_string(s):\n    return s[::-1]\n\nThis works because s[::-1] creates a slice that starts from the end and moves backwards with a step of -1."
        wordCount={42}
        complexityScore={25}
        buttonPriority="optional"
        buttonCopy="Need a video explanation?"
        onGenerateVideo={() => console.log("Generate video clicked")}
      />

      <AnswerCard
        question="Explain how binary search trees work"
        answer="A Binary Search Tree (BST) is a hierarchical data structure where each node has at most two children. The key property is that for any node, all values in its left subtree are smaller, and all values in its right subtree are larger. This property enables efficient searching, insertion, and deletion operations with O(log n) time complexity in balanced trees."
        wordCount={68}
        complexityScore={65}
        buttonPriority="recommended"
        buttonCopy="Best learned via video!"
        onGenerateVideo={() => console.log("Generate video clicked")}
      />

      <AnswerCard
        question="Implement quicksort algorithm with explanation"
        answer="Quicksort is a divide-and-conquer sorting algorithm. It works by selecting a 'pivot' element and partitioning the array so that elements smaller than the pivot come before it, and elements larger come after. The algorithm then recursively sorts the sub-arrays. This process continues until the base case of arrays with 0 or 1 elements is reached."
        wordCount={85}
        complexityScore={88}
        buttonPriority="essential"
        buttonCopy="⭐ Watch full walk-through"
        estimatedLength="5-7 min"
        onGenerateVideo={() => console.log("Generate video clicked")}
      />
    </div>
  );
}
