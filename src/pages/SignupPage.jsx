import { Flex, Typography } from "antd";

import { ROUTES } from "../constant";
import SignupForm from "../components/forms/SignupForm";

const { Text, Title, Link } = Typography;

const SignupPage = () => {
    return (
        <>
            <Title level={3}>Sign Up</Title>
            <SignupForm />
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
