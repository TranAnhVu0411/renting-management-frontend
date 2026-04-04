import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Flex, Form, Typography } from "antd";
import { toast } from "react-toastify";

import { ROUTES } from "../constant";
import authService from "../services/authService";
import ForgotPasswordForm from "../components/forms/ForgotPasswordForm";

const { Title, Text, Link } = Typography;

const ForgotPasswordPage = () => {
    const navigate = useNavigate();
    const [formAlertErrors, setFormAlertErrors] = useState([]);
    const [form] = Form.useForm();

    const passwordResetRequestMutationFn = async (body) => {
        try {
            await authService.requestPasswordReset(body);
        } catch (error) {
            if (error.response?.status === 401) {
                return;
            }
            throw error;
        }
    };

    const passwordResetRequestMutation = useMutation({
        mutationFn: passwordResetRequestMutationFn,
        onSuccess: () => {
            // Set the "First Attempt" timestamp BEFORE navigating to the verify screen
            localStorage.setItem(
                "verification_backoff",
                JSON.stringify({
                    lastSentAt: Date.now(),
                    attemptCount: 1,
                }),
            );
            navigate(ROUTES.AUTH_RESET_PASSWORD, {
                state: {
                    email: form.getFieldValue("email"),
                    fromAuth: true,
                },
            });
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
            } else {
                toast.error(
                    "Something went wrong. Please try again in a few moments.",
                );
            }
        },
    });

    const onSubmitPasswordResetRequest = (values) => {
        passwordResetRequestMutation.mutate(values);
    };

    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Reset Password
            </Title>
            <ForgotPasswordForm
                form={form}
                alertErrors={formAlertErrors}
                onSubmit={onSubmitPasswordResetRequest}
                disabled={passwordResetRequestMutation.isPending}
            />
            <Flex gap="5px" vertical style={{ width: "100%" }}>
                <Text>
                    Remember your password?{" "}
                    <Link href={ROUTES.LOGIN}>Login here</Link>
                </Text>
            </Flex>
        </>
    );
};

export default ForgotPasswordPage;
