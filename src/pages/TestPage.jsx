import { Typography } from "antd";

const { Paragraph, Title } = Typography;

const TestPage = () => {
    return (
        <>
            <Title>Testing page</Title>
            <Paragraph>
                This is a message from Backend (for development purposes)
            </Paragraph>
        </>
    );
};

export default TestPage;
