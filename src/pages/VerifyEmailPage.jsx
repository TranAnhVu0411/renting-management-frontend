import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Flex, Form, Typography, Statistic } from "antd";
import { toast } from "react-toastify";

import authService from "../services/authService";
import VerifyEmailForm from "../components/forms/VerifyEmailForm";
import { ROUTES } from "../constant";
import { useResendTimer } from "../hooks/useResendTimer";

const { Timer } = Statistic;
const { Title, Text, Link } = Typography;

const VerifyEmailPage = () => {
    const [formAlertErrors, setFormAlertErrors] = useState([]);
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const email = localStorage.getItem("verification_backoff")
        ? JSON.parse(localStorage.getItem("verification_backoff"))["email"]
        : "";

    const { targetTime, triggerResend, isTimerActive, setTargetTime } =
        useResendTimer({
            resendFn: () => authService.resendVerificationEmail(),
            email,
            onError: (error) => {
                if (error.response?.status === 401) {
                    toast.error(
                        "Session locked. Please log in again to get a new code.",
                    );
                    return true;
                }
            },
        });

    const verifyEmailMutationFn = async (body) => {
        try {
            const key = body.key;
            const processedKey = `${key.slice(0, 4)}-${key.slice(4)}`;
            await authService.verifyEmail({ key: processedKey });
        } catch (error) {
            if (error.response?.status === 401) {
                return;
            }
            throw error;
        }
    };

    const verifyEmailMutation = useMutation({
        mutationFn: verifyEmailMutationFn,
        onSuccess: () => {
            localStorage.removeItem("verification_backoff");
            toast.success("Your email has been successfully verified.");
            navigate(ROUTES.DASHBOARD, { replace: true });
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
                    "Session locked. Please log in again to get a new code.",
                );
            } else {
                toast.error(
                    "Something went wrong. Please try again in a few moments.",
                );
            }
        },
    });

    const onSubmitVerifyEmail = (value) => {
        setFormAlertErrors([]);
        verifyEmailMutation.mutate(value);
    };

    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Verify email
            </Title>
            <Text type="secondary">
                We sent a code to your email ({email}). Please check your inbox.
            </Text>
            <VerifyEmailForm
                form={form}
                alertErrors={formAlertErrors}
                onSubmit={onSubmitVerifyEmail}
                disabled={verifyEmailMutation.isPending}
            />
            <Flex gap="5px" vertical style={{ width: "100%" }}>
                <Text>
                    Didn't get the code? Check your spam folder or{" "}
                    <Link onClick={triggerResend} disabled={isTimerActive}>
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
                <Link onClick={() => navigate(ROUTES.LOGIN, { replace: true })}>
                    Go back to login
                </Link>
            </Flex>
        </>
    );
};

export default VerifyEmailPage;
