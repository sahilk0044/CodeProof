import { useNavigate, useParams } from "react-router-dom";
import { lessons } from "../data/lessons";
import LessonHeader from "../components/lesson/LessonHeader";
import LearningObjectives from "../components/lesson/LearningObjectives";
import LessonExplanation from "../components/lesson/LessonExplanation";
import CommonMistakes from "../components/lesson/CommonMistakes";
import LessonSummary from "../components/lesson/LessonSummary";
import PracticeChallenge from "../components/lesson/PracticeChallenge";
import { useEffect, useState } from "react";
import { saveCompletedLesson } from "../../../utils/progress";


function LessonPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const [isCompleted, setIsCompleted] = useState(false);

  

  const lesson = lessons.find((lesson) => lesson.id === Number(lessonId));
  if (!lesson) {
    return <h1>lesson not found</h1>;
  }
  const currentLesson = lesson.id;
  const previousLesson = currentLesson - 1;
const nextLesson = currentLesson + 1;


useEffect(() => {
  if (!lesson) return;

  const completedLessons: number[] = JSON.parse(
    localStorage.getItem("completedLessons") || "[]"
  );

  setIsCompleted(completedLessons.includes(lesson.id));
}, [lesson]);

const handleComplete = () => {
  if (!lesson) return;

  saveCompletedLesson(lesson.id);
}


  

  return (
    <div>
      <div>Lesson {lesson.id} / {lessons.length}</div>
      <button
  onClick={handleComplete}
  disabled={isCompleted}
  className="px-4 py-2 rounded bg-green-600 text-white disabled:bg-gray-400"
>
  {isCompleted ? "Completed ✓" : "Mark as Completed"}
</button>
      <LessonHeader />
      <LearningObjectives />
      <LessonExplanation />
      <CommonMistakes />
      <PracticeChallenge
        title={lesson.practiceChallenge.title}
        description={lesson.practiceChallenge.description}
        starterCode={lesson.practiceChallenge.starterCode}
        learningObjectives={lesson.learningObjectives}
      />
      <LessonSummary />
     
      <div className="flex gap-6">
      {currentLesson > 1 && (
  <button onClick={() => navigate(`/lesson/${previousLesson}`)}>
    Previous
  </button>
)}
   {currentLesson < lessons.length && (
  <button onClick={() => navigate(`/lesson/${nextLesson}`)}>
    Next
  </button>
)}
      </div>
    </div>
  );
}


export default LessonPage;
