


export type Lesson = {
  id: number;
  title: string;
  learningObjectives: string[];
  explanation: string;
  codeExamples: string[];
commonMistakes: string[];
summary: string;
difficulty: "Beginner" | "Intermediate" | "Advanced";
duration:string;
practiceChallenge: {
    title: string;
    description: string;
    starterCode: string;
}
};