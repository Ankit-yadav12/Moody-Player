import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Favourites from "../pages/Favourites";
import Settings from "../pages/Settings";

const router = createBrowserRouter([
    { //home page
        path: "/",
        element: <MainLayout>
                    <Home />
                </MainLayout>
    },
    {// favourites page
        path: "/favourites",
        element: <MainLayout>
                    <Favourites />
                </MainLayout>
    },
    {//login page
        path: "/login",
        element: <MainLayout>
                    <Login />
                </MainLayout>
    },
    {//settings page
        path: "/settings",
        element: <MainLayout>
                    <Settings />
                </MainLayout>
    },

])

export default router;
