import { Flex, Typography } from "antd";

import { ROUTES } from "../constant";
import LoginForm from "../components/forms/LoginForm";

const { Text, Title, Link } = Typography;

const LoginPage = () => {
    return (
        <>
            <Title level={3} style={{ margin: "0px" }}>
                Login
            </Title>
            <LoginForm />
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
