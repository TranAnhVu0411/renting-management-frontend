import { lazy } from "react";

import AuthLayout from "./layouts/AuthLayout";

// lazy load pages for code splitting
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));

export const routes = [
    {
        path: "/auth",
        children: [
            {
                element: <AuthLayout />,
                children: [
                    { path: "login", element: <LoginPage /> },
                    { path: "signup", element: <SignupPage /> },
                ],
            },
        ],
    },
];
