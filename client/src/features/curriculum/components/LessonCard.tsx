import type { Lesson } from "../types/lesson";

type LessonCardProps = {
    lesson: Lesson;
    isCompleted: boolean;
};

function LessonCard({ lesson ,isCompleted }: LessonCardProps) {
    return (
        <div className="flex justify-between items-center mt-4">
  <span className="font-semibold">{lesson.title}</span>
  <p className="text-sm text-gray-500">
  {lesson.difficulty}
</p>
<span className=" font-semibold">{lesson.duration}</span>

  {isCompleted ? (
    <span className="text-green-600 font-medium">
      ✔ Completed
    </span>
  ) : (
    <span className="text-gray-500">
      Not Started
    </span>
  )}
</div>
    );
}

export default LessonCard;