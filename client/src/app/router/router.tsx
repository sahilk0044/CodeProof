import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../../layouts/RootLayout";
import HomePage from "../../pages/home/HomePage";
import CurriculumPage from "../../features/curriculum/pages/CurriculumPage";
import ProgressPage from "../../pages/progress/ProgressPage";
import LessonPage from "../../features/curriculum/pages/LessonPage";


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "curriculum",
        element: <CurriculumPage />,
      },
      {
        path: "progress",
        element: <ProgressPage />,
      },
      {
        path: "lesson/:lessonId",
        element: <LessonPage />,
      },
    ],
  },
]);
export default router