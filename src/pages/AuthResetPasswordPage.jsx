import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Flex, Form, Typography, Statistic } from "antd";
import { toast } from "react-toastify";

import { ROUTES } from "../constant";
import authService from "../services/authService";
import ResetPasswordForm from "../components/forms/ResetPasswordForm";
import { useResendTimer } from "../hooks/useResendTimer";

const { Timer } = Statistic;
const { Title, Text, Link } = Typography;

const AuthResetPasswordPage = () => {
    const navigate = useNavigate();
    const email = localStorage.getItem("verification_backoff")
        ? JSON.parse(localStorage.getItem("verification_backoff"))["email"]
        : "";
    const [formAlertErrors, setFormAlertErrors] = useState([]);
    const [form] = Form.useForm();

    const passwordResetRequestFn = async (body) => {
        try {
            console.log("resend request");
            await authService.requestPasswordReset(body);
        } catch (error) {
            if (error.response?.status === 401) {
                return;
            }
            throw error;
        }
    };

    const { targetTime, triggerResend, isTimerActive, setTargetTime } =
        useResendTimer({
            resendFn: async (body) => await passwordResetRequestFn(body),
            email,
        });

    const passwordResetMutationFn = async (body) => {
        try {
            await authService.passwordReset(body);
        } catch (error) {
            if (error.response?.status === 401) {
                return;
            }
            throw error;
        }
    };

    const passwordResetMutation = useMutation({
        mutationFn: passwordResetMutationFn,
        onSuccess: () => {
            localStorage.removeItem("verification_backoff");
            toast.success("Reset password successfully.");
            navigate(ROUTES.LOGIN, { replace: true });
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
            } else if (error.response?.status == 409) {
                toast.error(
                    "Too many failed attempts. Click Resend to get a new code.",
                );
            } else {
                toast.error(
                    "Something went wrong. Please try again in a few moments.",
                );
            }
        },
    });

    const onSubmitPasswordReset = (values) => {
        passwordResetMutation.mutate(values);
    };

    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Reset Password
            </Title>
            <Text type="secondary">
                We sent a code to your email ({email}). Please check your inbox.
            </Text>
            <ResetPasswordForm
                form={form}
                alertErrors={formAlertErrors}
                onSubmit={onSubmitPasswordReset}
                disabled={passwordResetMutation.isPending}
            />
            <Flex gap="5px" vertical style={{ width: "100%" }}>
                <Text>
                    Didn't get the code? Check your spam folder or{" "}
                    <Link
                        onClick={() => triggerResend({ email })}
                        disabled={isTimerActive}
                    >
                        {isTimerActive ? (
                            <Text>
                                Resend in{" "}
                                <Timer
                                    type="countdown"
                                    value={targetTime}
                                    onFinish={() => setTargetTime(0)}
                                    format="mm:ss"
                                    valueStyle={{
                                        fontSize: "14px",
                                        color: "inherit",
                                        lineHeight: "normal",
                                    }}
                                />
                            </Text>
                        ) : (
                            "Resend code"
                        )}
                    </Link>
                </Text>
                <Text>
                    Didn't receive it?{" "}
                    <Link
                        onClick={() => {
                            localStorage.removeItem("verification_backoff");
                            navigate(ROUTES.FORGOT_PASSWORD, { replace: true });
                        }}
                    >
                        Change email address
                    </Link>
                </Text>
                <Text>
                    Remember your password?{" "}
                    <Link
                        onClick={() =>
                            navigate(ROUTES.LOGIN, { replace: true })
                        }
                    >
                        Login here
                    </Link>
                </Text>
            </Flex>
        </>
    );
};

export default AuthResetPasswordPage;
