import { Form, Input } from "antd";

import BaseForm from "./BaseForm";

const LoginForm = ({ onSubmit, disabled }) => {
    return (
        <BaseForm onSubmit={onSubmit} disabled={disabled}>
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
