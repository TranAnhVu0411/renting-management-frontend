import { Flex, Form, Alert, Button, Typography } from "antd";

const { Paragraph } = Typography;

const BaseForm = ({ children, form, alertErrors, onSubmit, disabled }) => {
    return (
        <Flex vertical style={{ width: "100%" }}>
            {alertErrors.length ? (
                <Alert
                    type="error"
                    title={
                        <Paragraph>
                            <ul>
                                {alertErrors.map((error) => {
                                    error.param ? (
                                        <li>
                                            {error.param}: {error.message}
                                        </li>
                                    ) : (
                                        <li>{error.message}</li>
                                    );
                                })}
                            </ul>
                        </Paragraph>
                    }
                    closable
                ></Alert>
            ) : (
                <></>
            )}
            <Form
                layout="vertical"
                form={form}
                onFinish={onSubmit}
                autoComplete="off"
                disabled={disabled}
            >
                {children}
                <Form.Item style={{ float: "right" }}>
                    <Button type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>
        </Flex>
    );
};

export default BaseForm;
