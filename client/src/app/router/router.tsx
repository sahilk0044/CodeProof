import { createBrowserRouter } from "react-router";
import RootLayout from "../../layouts/RootLayout";
import HomePage from "../../pages/home/HomePage";
import CurriculumPage from "../../pages/curriculum/CurriculumPage";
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
    
    }
])
export default router