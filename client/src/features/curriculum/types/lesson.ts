


export type Lesson = {
  id: number;
  title: string;
  learningObjectives: string[];
  explanation: string;
  codeExamples: string[];
commonMistakes: string[];
summary: string;
microChallenge: {
    title: string;
    description: string;
};
mainChallenge: string;
};