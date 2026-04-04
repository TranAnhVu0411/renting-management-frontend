import { Typography } from "antd";

const { Paragraph, Title } = Typography;

const PrivateTestPage = () => {
    return (
        <>
            <Title>App Testing page</Title>
            <Paragraph>
                This is a message from Backend (for development purposes)
            </Paragraph>
        </>
    );
};

export default PrivateTestPage;
