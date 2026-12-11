import { createBrowserRouter } from "react-router";
import RootLayout from "../../layouts/RootLayout";
import HomePage from "../../pages/home/HomePage";
import CurriculumPage from "../../features/curriculum/pages/CurriculumPage";
import ProgressPage from "../../pages/progress/ProgressPage";

const router=createBrowserRouter([
    {
        path:"/",
        element:<RootLayout/>,
        children:[
            {
                index:true,
                element:<HomePage/>
                
            },
            {
                path:'/curriculum',
                element:<CurriculumPage/>
            },
            {
                path:'/progress',
                element:<ProgressPage/>
            }
        ]
    
    },
    {
        path:'/curriculum',
        element:<CurriculumPage/>
    }

])
export default router