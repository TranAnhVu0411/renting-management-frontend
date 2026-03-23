import { useMutation } from "@tanstack/react-query";
import { Flex, Typography } from "antd";
import { toast } from "react-toastify";

import { ROUTES } from "../constant";
import authService from "../services/authService";
import SignupForm from "../components/forms/SignupForm";

const { Text, Title, Link } = Typography;

const SignupPage = () => {
    const signupMutationFn = async (body) => {
        try {
            await authService.signup(body);
        } catch (error) {
            if (error.response?.status === 401) {
                const responseData = error.response.data;
                const flows = responseData?.data?.flows || [];
                const pendingVerification = flows.find(
                    (f) => f.id === "verify_email" && f.is_pending,
                );
                if (pendingVerification) {
                    return;
                }
            }
            throw error;
        }
    };

    const signupMutation = useMutation({
        mutationFn: signupMutationFn,
        onSuccess: () => {
            toast.info("A verification email is sent");
        },
    });

    const onSubmitSignup = (value) => {
        signupMutation.mutate(value);
    };

    return (
        <>
            <Title level={3}>Sign Up</Title>
            <SignupForm
                onSubmit={onSubmitSignup}
                disabled={signupMutation.isPending}
            />
            <Flex gap="5px" vertical align="center">
                <Text>
                    Already have account.{" "}
                    <Link href={ROUTES.LOGIN}>Go back to login</Link>
                </Text>
            </Flex>
        </>
    );
};

export default SignupPage;
