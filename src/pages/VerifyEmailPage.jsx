import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Button, Flex, Form, Typography, Result, Statistic } from "antd";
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
    const { targetTime, triggerResend, isTimerActive, setTargetTime } =
        useResendTimer();

    const verifyEmailMutationFn = async (body) => {
        try {
            const key = body.key;
            const processedKey = `${key.slice(0, 4)}-${key.slice(4)}`;
            await authService.verifyEmail({ key: processedKey });
        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.removeItem("verification_backoff");
                return;
            }
            throw error;
        }
    };

    const verifyEmailMutation = useMutation({
        mutationFn: verifyEmailMutationFn,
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
                    "Your verification session has expired. Please log in again to continue verifying your email.",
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

    useEffect(() => {
        if (!verifyEmailMutation.isSuccess) return;

        const timer = setTimeout(
            () => navigate(ROUTES.LOGIN, { replace: true }),
            5000,
        );
        return () => clearTimeout(timer);
    }, [verifyEmailMutation.isSuccess]);

    if (verifyEmailMutation.isSuccess) {
        return (
            <Result
                status="success"
                title="Successfully verify email"
                subTitle={
                    <>
                        <Text>You will redirect to login page in</Text>{" "}
                        <Timer
                            type="countdown"
                            value={Date.now() + 5 * 1000}
                            style={{ display: "inline-block" }}
                            valueStyle={{ fontSize: "14px" }}
                        />
                    </>
                }
                extra={[
                    <Button
                        type="primary"
                        onClick={() =>
                            navigate(ROUTES.LOGIN, { replace: true })
                        }
                    >
                        Go back to Login
                    </Button>,
                ]}
            />
        );
    }

    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Verify email
            </Title>
            <VerifyEmailForm
                form={form}
                alertErrors={formAlertErrors}
                onSubmit={onSubmitVerifyEmail}
                disabled={verifyEmailMutation.isPending}
            />
            <Flex gap="5px" vertical align="center">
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
                <Link href={ROUTES.LOGIN}>Go back to login</Link>
            </Flex>
        </>
    );
};

export default VerifyEmailPage;
