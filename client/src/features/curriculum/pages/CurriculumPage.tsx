import LessonCard from "../components/LessonCard";
import { lessons } from "../data/lessons";

function CurriculumPage() {
    return (
        <div>
            {lessons.map((lesson) => (
                <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                />
            ))}
        </div>
    );
}

export default CurriculumPage;