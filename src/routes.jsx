import { lazy } from "react";

import AuthLayout from "./layouts/AuthLayout";
import Initializer from "./middlewares/Initializer";
import PublicOnlyRoute from "./middlewares/PublicOnlyRoute";
import MainLayout from "./layouts/MainLayout";

// lazy load pages for code splitting
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));
const TestPage = lazy(() => import("./pages/TestPage"));

export const routes = [
    {
        element: <Initializer />,
        children: [
            {
                element: <PublicOnlyRoute />,
                children: [
                    {
                        path: "/auth",
                        element: <AuthLayout />,
                        children: [
                            { path: "login", element: <LoginPage /> },
                            { path: "signup", element: <SignupPage /> },
                        ],
                    },
                    {
                        path: "/public",
                        element: <MainLayout />,
                        children: [{ path: "", element: <TestPage /> }],
                    },
                ],
            },
        ],
    },
];
