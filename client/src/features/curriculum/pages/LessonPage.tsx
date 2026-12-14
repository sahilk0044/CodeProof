import { useParams } from "react-router-dom";
import { lessons } from "../data/lessons";
import LessonHeader from "../components/lesson/LessonHeader";
import LearningObjectives from "../components/lesson/LearningObjectives";
import LessonExplanation from "../components/lesson/LessonExplanation";
import CommonMistakes from "../components/lesson/CommonMistakes";
import MicroChallenge from "../components/lesson/MicroChallenge";
import MainChallenge from "../components/lesson/MainChallenge";
import LessonSummary from "../components/lesson/LessonSummary";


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
          
            {/* <h1>{lesson.title}</h1>
            <ul>
                {lesson.learningObjectives.map((objective,idx)=>(
                    <li key={idx}>{objective}</li>
                ))}
            </ul> */}

            <LessonHeader/>
            <LearningObjectives/>
            <LessonExplanation/>
            <CommonMistakes/>
            <MicroChallenge/>
            <MainChallenge/>
            <LessonSummary/>
        </div>
    );
}

export default LessonPage;





