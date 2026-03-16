import { Flex, Typography } from "antd";

import LoginForm from "../components/forms/LoginForm";

const { Text, Title, Link } = Typography;

const LoginPage = () => {
    return (
        <>
            <Title level={3}>Login</Title>
            <LoginForm />
            <Flex gap="5px">
                <Text>Forgot</Text>
                <Link>Username / Password ?</Link>
            </Flex>
        </>
    );
};

export default LoginPage;
