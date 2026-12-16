import { getCompletedLessons } from "../../../utils/progress";
import LessonCard from "../components/LessonCard";
import { lessons } from "../data/lessons";

function CurriculumPage() {
    const completedLessons = getCompletedLessons();

    
const progress =
    Math.round(
        (completedLessons.length / lessons.length) * 100
    );
    return (
        <div>
            <h1 className="text-3xl font-bold">React Curriculum</h1>

<p className="mt-2">{progress}% Complete</p>

<div className="w-full h-3 bg-gray-200 rounded-full mt-2">
  <div
    className="h-3 bg-green-500 rounded-full"
    style={{ width: `${progress}%` }}
  />
</div>
            {lessons.map((lesson) => (
                <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    isCompleted={completedLessons.includes(lesson.id)}
                />
            ))}
        </div>
    );
}

export default CurriculumPage;