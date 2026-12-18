import { useState } from "react";
import { evaluateSolution } from "../../../../services/api";

type Feedback = {
  score: number;
  strengths: string[];
  mistakes: string[];
  suggestions: string[];
};

type PracticeChallengeProps = {
  title: string;
  description: string;
  starterCode: string;
  learningObjectives: string[];
};
function PracticeChallenge({
  title,
  description,
  starterCode,
  learningObjectives,
}: PracticeChallengeProps) {
  const [solution, setSolution] = useState("");
  const [submissionMessage, setSubmissionMessage] = useState("");
const [feedback, setFeedback] = useState<Feedback | null>(null);
const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (solution.trim() === "") {
      setSubmissionMessage("Please enter soultion first");
    } else setSubmissionMessage("submitted successfully");
  };

 const handleEvaluate = async () => {
  if (!solution.trim()) return;

  try {
    setLoading(true);

    const feedback = await evaluateSolution({
      title,
      learningObjectives,
      description,
      starterCode,
      solution,
    });

    setFeedback(feedback);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div>
      <h1>Practice Challenge</h1>
      <h1>Title:{title}</h1>
      <p>{description}</p>
      <p>{starterCode}</p>
      <pre className="bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
  <code>{starterCode}</code>
</pre>
      <textarea
        value={solution}
       className="
    w-full
    h-80
    p-4
    font-mono
    bg-gray-900
    text-green-400
    rounded-lg
    resize-none
  "
        onChange={(e) => setSolution(e.target.value)}
      ></textarea>
      <div>Count:{solution.length}</div>
      <button
        onClick={handleSubmit}
        disabled={solution.trim() === " "}
        className="border-2 p-2 "
      >
        submit
      </button>
      <button
        onClick={() => {
          setSolution("");
          setSubmissionMessage("");
        }}
      >
        Reset
      </button>
         <button
  onClick={handleEvaluate}
  disabled={loading}
  className="border rounded px-4 py-2"
>
  {loading ? "Evaluating..." : "Evaluate with AI"}
</button>
      <p>{submissionMessage}</p>
   
{feedback && (
  <div className="mt-5 border rounded-lg p-4">
    <h2>AI Feedback</h2>

    <p>
      <strong>Score:</strong> {feedback.score}/100
    </p>

    <h3>Strengths</h3>
    <ul>
      {feedback.strengths.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>

    <h3>Mistakes</h3>
    <ul>
      {feedback.mistakes.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>

    <h3>Suggestions</h3>
    <ul>
      {feedback.suggestions.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
)}
    </div>
  );
}

export default PracticeChallenge;
