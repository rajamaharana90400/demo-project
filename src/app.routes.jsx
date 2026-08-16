import Login from "./auth/pages/login";
import Register from "./auth/pages/register";
import ErrorPage from "./error/ErrorPage";
import Home from "./auth/pages/Home";

export const routes = [
    {
        path: "/",
        element: <Home />,
        errorElement: <ErrorPage />,
    },
    {
        path: "/login",
        element: <Login />,
        errorElement: <ErrorPage />,
    },
    {
        path: "/register",
        element: <Register />,
        errorElement: <ErrorPage />,
    },
    {
        path: "*",
        element: <ErrorPage />,
    },
];