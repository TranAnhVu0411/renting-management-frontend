import { lazy } from "react";

import AuthLayout from "./layouts/AuthLayout";
import Initializer from "./middlewares/Initializer";
import PublicOnlyRoute from "./middlewares/PublicOnlyRoute";
import PrivateRoute from "./middlewares/PrivateRoute";
import VerificationRoute from "./middlewares/VerificationRoute";
import MainLayout from "./layouts/MainLayout";

// lazy load pages for code splitting
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));
const VerifyEmailPage = lazy(() => import("./pages/VerifyEmailPage"));
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage"));
const AuthResetPasswordPage = lazy(
    () => import("./pages/AuthResetPasswordPage"),
);
const TestPage = lazy(() => import("./pages/TestPage"));
const PrivateTestPage = lazy(() => import("./pages/PrivateTestPage"));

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
                            {
                                path: "forgot-password",
                                element: <ForgotPasswordPage />,
                            },
                            {
                                element: <VerificationRoute />,
                                children: [
                                    {
                                        path: "password/reset",
                                        element: <AuthResetPasswordPage />,
                                    },
                                    {
                                        path: "verify-email",
                                        element: <VerifyEmailPage />,
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                element: <MainLayout />,
                path: "/",
                children: [
                    { path: "dashboard", element: <TestPage /> },
                    {
                        element: <PrivateRoute />,
                        children: [
                            { path: "private", element: <PrivateTestPage /> },
                        ],
                    },
                ],
            },
        ],
    },
];
