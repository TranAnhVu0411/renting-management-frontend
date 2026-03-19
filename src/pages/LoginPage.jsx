import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Flex, Typography } from "antd";

import { ROUTES } from "../constant";
import authService from "../services/authService";
import LoginForm from "../components/forms/LoginForm";

const { Text, Title, Link } = Typography;

const LoginPage = () => {
    const queryClient = useQueryClient();
    const loginMutation = useMutation({
        mutationFn: async (body) => {
            await authService.login(body);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["authSession"] });
        },
    });

    const onSubmitLogin = (value) => {
        loginMutation.mutate(value);
    };

    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Login
            </Title>
            <LoginForm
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
