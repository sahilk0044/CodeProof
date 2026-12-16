import { useState } from "react";

type PracticeChallengeProps = {
  title: string;
  description: string;
  starterCode: string;
};
function PracticeChallenge({
  title,
  description,
  starterCode,
}: PracticeChallengeProps) {
  const [solution, setSolution] = useState("");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const handleSubmit = () => {
    if (solution.trim() === "") {
      setSubmissionMessage("Please enter soultion first");
    } else setSubmissionMessage("submitted successfully");
  };
  return (
    <div>
      <h1>Practice Challenge</h1>
      <h1>Title:{title}</h1>
      <p>{description}</p>
      <p>{starterCode}</p>
      <pre>
        <code>{}</code>
      </pre>
      <textarea
        value={solution}
        className="border-2 w-full p-1"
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
      <p>{submissionMessage}</p>
    </div>
  );
}

export default PracticeChallenge;
