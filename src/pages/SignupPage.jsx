import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Flex, Form, Typography } from "antd";
import { toast } from "react-toastify";

import { ROUTES } from "../constant";
import authService from "../services/authService";
import SignupForm from "../components/forms/SignupForm";

const { Text, Title, Link } = Typography;

const SignupPage = () => {
    const [formAlertErrors, setFormAlertErrors] = useState([]);
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const signupMutationFn = async (body) => {
        try {
            await authService.signup(body);
        } catch (error) {
            if (error.response?.status === 401) {
                return;
            }
            throw error;
        }
    };

    const signupMutation = useMutation({
        mutationFn: signupMutationFn,
        onSuccess: () => {
            // Set the "First Attempt" timestamp BEFORE navigating to the verify screen
            localStorage.setItem(
                "verification_backoff",
                JSON.stringify({
                    lastSentAt: Date.now(),
                    attemptCount: 1,
                }),
            );
            navigate(ROUTES.VERIFY_EMAIL, {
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

    const onSubmitSignup = (value) => {
        setFormAlertErrors([]);
        signupMutation.mutate(value);
    };

    return (
        <>
            <Title level={3}>Sign Up</Title>
            <SignupForm
                form={form}
                alertErrors={formAlertErrors}
                onSubmit={onSubmitSignup}
                disabled={signupMutation.isPending}
            />
            <Flex gap="5px" vertical style={{ width: "100%" }}>
                <Text>
                    Already have account.{" "}
                    <Link href={ROUTES.LOGIN}>Go back to login</Link>
                </Text>
            </Flex>
        </>
    );
};

export default SignupPage;
