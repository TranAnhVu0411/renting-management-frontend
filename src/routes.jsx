import { lazy } from "react";

import AuthLayout from "./layouts/AuthLayout";

// lazy load pages for code splitting
const LoginPage = lazy(() => import("./pages/LoginPage"));

export const routes = [
    {
        path: "/auth",
        children: [
            {
                element: <AuthLayout />,
                children: [{ path: "login", element: <LoginPage /> }],
            },
        ],
    },
];
