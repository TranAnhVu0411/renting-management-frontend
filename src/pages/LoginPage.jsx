import { Flex, Typography } from "antd";

import UsernamePasswordForm from "../components/forms/UsernamePasswordForm";

const { Text, Title, Link } = Typography;

const LoginPage = () => {
    return (
        <>
            <Title level={3}>Login</Title>
            <UsernamePasswordForm />
            <Flex gap="5px">
                <Text>Forgot</Text>
                <Link>Username / Password ?</Link>
            </Flex>
        </>
    );
};

export default LoginPage;
