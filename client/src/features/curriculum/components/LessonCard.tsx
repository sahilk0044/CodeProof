import type { Lesson } from "../types/lesson";

type LessonCardProps = {
    lesson: Lesson;
};

function LessonCard({ lesson }: LessonCardProps) {
    return (
        <div>
            <h2>{lesson.title}</h2>
            
            
            
            
        </div>
    );
}

export default LessonCard;