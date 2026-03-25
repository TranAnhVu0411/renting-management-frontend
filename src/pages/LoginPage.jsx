import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Flex, Form, Typography } from "antd";
import { toast } from "react-toastify";

import { ROUTES } from "../constant";
import authService from "../services/authService";
import LoginForm from "../components/forms/LoginForm";

const { Text, Title, Link, Paragraph } = Typography;

const LoginPage = () => {
    const navigate = useNavigate();
    const [formAlertErrors, setFormAlertErrors] = useState([]);
    const [form] = Form.useForm();

    const queryClient = useQueryClient();
    const loginMutation = useMutation({
        mutationFn: async (body) => {
            await authService.login(body);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["authSession"] });
        },
        onError: (error) => {
            if (error.response?.status == 400) {
                const responseData = error.response.data;
                const validationErrors = responseData.errors;
                // Extract form field errors (will display under form input)
                const formFields = Object.keys(form.getFieldsValue());
                const fieldErrors = validationErrors.filter(
                    (e) => e.param && formFields.includes(e.param),
                );
                // Group errors by param
                const groupedFieldErrors = Object.values(
                    fieldErrors.reduce((acc, item) => {
                        const key = item.param;
                        if (!acc[key]) {
                            acc[key] = { name: key, errors: [] };
                        }
                        acc[key].errors.push(item.message);
                        return acc;
                    }, {}),
                );
                form.setFields(groupedFieldErrors);
                // Extract cross field errors (will display in alert)
                const alertErrors = validationErrors.filter(
                    (e) => !e.param || !formFields.includes(e.param),
                );
                setFormAlertErrors(alertErrors);
            } else if (error.response?.status == 401) {
                toast.warning(
                    <Typography>
                        <Title level={5} style={{ margin: "0px" }}>
                            Your email address hasn't been verified yet.
                        </Title>
                        <Paragraph style={{ margin: "0px" }}>
                            Please check your inbox (and spam folder) for a
                            verification link.{" "}
                            <Link>Resend Verification Email</Link>
                        </Paragraph>
                    </Typography>,
                );
            } else if (error.response?.status == 409) {
                // User is already logged in => navigate to dashboard
                navigate(ROUTES.DASHBOARD, { replace: true });
            } else {
                toast.error(
                    "Something went wrong. Please try again in a few moments.",
                );
            }
        },
    });

    const onSubmitLogin = (value) => {
        setFormAlertErrors([]);
        loginMutation.mutate(value);
    };

    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Login
            </Title>
            <LoginForm
                form={form}
                alertErrors={formAlertErrors}
                onSubmit={onSubmitLogin}
                disabled={loginMutation.isPending}
            />
            <Flex gap="5px" vertical align="center">
                <Link>Forgot Username / Password ?</Link>
                <Text>
                    Don't have account.{" "}
                    <Link href={ROUTES.SIGNUP}>Sign up here</Link>
                </Text>
            </Flex>
        </>
    );
};

export default LoginPage;
