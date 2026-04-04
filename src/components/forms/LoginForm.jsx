import { Form, Input } from "antd";

import BaseForm from "./BaseForm";

const LoginForm = ({ form, alertErrors, onSubmit, disabled }) => {
    return (
        <BaseForm
            form={form}
            alertErrors={alertErrors}
            onSubmit={onSubmit}
            disabled={disabled}
        >
            <Form.Item
                label="Email"
                name="email"
                rules={[
                    { required: true, message: "Please input your email!" },
                ]}
            >
                <Input />
            </Form.Item>
            <Form.Item
                label="Password"
                name="password"
                rules={[
                    { required: true, message: "Please input your password!" },
                ]}
            >
                <Input.Password />
            </Form.Item>
        </BaseForm>
    );
};

export default LoginForm;
