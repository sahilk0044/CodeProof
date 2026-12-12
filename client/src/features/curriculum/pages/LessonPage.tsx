import { useParams } from "react-router-dom";
import { lessons } from "../data/lessons";


function LessonPage() {
    const { lessonId  } = useParams();
    
      const lesson = lessons.find(
  (lesson) => lesson.id === Number(lessonId)
);
if(!lesson){
    return <h1>lesson not found</h1>
}

    return (
        <div>
          
            <h1>{lesson.title}</h1>
            <ul>
                {lesson.learningObjectives.map((objective,idx)=>(
                    <li key={idx}>{objective}</li>
                ))}
            </ul>
        </div>
    );
}

export default LessonPage;





