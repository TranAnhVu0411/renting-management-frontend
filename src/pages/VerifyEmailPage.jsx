import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Button, Checkbox, Flex, Typography, Result, Statistic } from "antd";

import authService from "../services/authService";
import PageLoading from "../components/PageLoading";
import { ROUTES } from "../constant";

const { Timer } = Statistic;
const { Text } = Typography;

const VerifyEmailPage = () => {
    const [confirmResend, setConfirmResend] = useState(false);
    const navigate = useNavigate();
    const { key } = useParams();

    const verifyEmailMutationFn = async (body) => {
        try {
            await authService.verifyEmail(body);
        } catch (error) {
            if (error.response?.status === 401) {
                const responseData = error.response.data;
                if (responseData?.data.flows) {
                    return;
                }
            }
            throw error;
        }
    };

    const verifyEmailMutation = useMutation({
        mutationFn: verifyEmailMutationFn,
    });

    useEffect(() => {
        verifyEmailMutation.mutate({ key: key });
    }, [key]);

    useEffect(() => {
        if (!verifyEmailMutation.isSuccess) return;

        const timer = setTimeout(
            () => navigate(ROUTES.LOGIN, { replace: true }),
            5000,
        );
        return () => clearTimeout(timer);
    }, [verifyEmailMutation.isSuccess]);

    const handleConfirmResendVerificationEmail = (e) => {
        setConfirmResend(e.target.checked);
    };

    if (verifyEmailMutation.isPending) {
        return <PageLoading text="Verify email in progress" />;
    }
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
    if (verifyEmailMutation.isError) {
        const error = verifyEmailMutation.error;
        let status = "error";
        let title =
            "Something is wrong, please contact to administrator for more detail";
        let extra = <Button type="primary">Report to Administrator</Button>;
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 400) {
                status = "warning";
                title =
                    "The redirect url is invalid or expire, please check your email or resend verification email";
                extra = (
                    <Flex vertical align="center">
                        <Checkbox
                            onChange={handleConfirmResendVerificationEmail}
                        >
                            I have check the email
                        </Checkbox>
                        <Flex gap={20}>
                            <Button type="primary" disabled={!confirmResend}>
                                Resend verification email
                            </Button>
                            <Button
                                onClick={() =>
                                    navigate(ROUTES.LOGIN, { replace: true })
                                }
                            >
                                Go back to Login
                            </Button>
                        </Flex>
                    </Flex>
                );
            }
        }

        return (
            <Result
                style={{ padding: "0" }}
                status={status}
                title={title}
                extra={extra}
            />
        );
    }
    return <></>;
};

export default VerifyEmailPage;
