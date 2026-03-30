import { Flex, Form, Input, Typography } from "antd";

import BaseForm from "./BaseForm";

const { Text } = Typography;

const VerifyEmailForm = ({ form, alertErrors, onSubmit, disabled }) => {
    return (
        <BaseForm
            form={form}
            alertErrors={alertErrors}
            onSubmit={onSubmit}
            disabled={disabled}
        >
            <Flex
                vertical
                style={{ width: "100%" }}
                justify="center"
                align="center"
                gap={10}
            >
                <Text type="secondary">
                    We sent a code to your email. Please check your inbox.
                </Text>
                <Form.Item
                    name="key"
                    rules={[
                        {
                            required: true,
                            message: "Please input your verification code",
                        },
                    ]}
                >
                    <Input.OTP
                        formatter={(str) => str.replace(/[^0-9]/g, "")}
                    />
                </Form.Item>
            </Flex>
        </BaseForm>
    );
};

export default VerifyEmailForm;
