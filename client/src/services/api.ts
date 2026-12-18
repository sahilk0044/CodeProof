const API_URL = "http://localhost:5000";

type EvaluatePayload = {
  title: string;
  learningObjectives: string[];
  description: string;
  starterCode: string;
  solution: string;
};

export async function evaluateSolution(payload: EvaluatePayload) {

  const response = await fetch(`${API_URL}/api/evaluate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Failed to evaluate");
  }

  return response.json();
}