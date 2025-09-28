import { Button, Col, Divider, Form, Input, notification, Row } from "antd"
import { registerUserAPI } from "../services/api.services";
import { Link, useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate()

    const onFinish = async (values) => {

        const res = await registerUserAPI(values.fullName, values.email, values.phone, values.password)

        if (res.data) {
            notification.success({
                message: 'Register user success',
                description: 'Đăng ký user thành công'
            })
            navigate('/login')
        } else {
            notification.error({
                message: 'Register user error',
                description: JSON.stringify(res.message)
            })

        }
    }

    return (
        <Form
            layout="vertical"
            form={form}
            style={{ margin: '10px' }}
            onFinish={onFinish}
        // onFinishFailed={onFinishFailed}
        >
            <h3 style={{ textAlign: 'center' }}>Đăng ký tài khoản</h3>
            <Row justify={"center"}>
                <Col xs={24} md={8}>
                    <div>
                        <Form.Item
                            label="Full Name"
                            name="fullName"
                            rules={[{ required: true, message: 'Please input your username!' }]}
                        >
                            <Input />
                        </Form.Item>
                    </div>
                </Col>
            </Row>

            <Row justify={"center"}>
                <Col xs={24} md={8}>
                    <div>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[{ required: true, message: 'Please input your email!' }]}
                        >
                            <Input />
                        </Form.Item>
                    </div>
                </Col>
            </Row>

            <Row justify={"center"}>
                <Col xs={24} md={8}>
                    <div>
                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password />
                        </Form.Item>
                    </div>
                </Col>
            </Row>

            <Row justify={"center"}>
                <Col xs={24} md={8}>
                    <div>
                        <Form.Item
                            label="Phone number"
                            name="phone"
                            rules={[{
                                required: true, pattern: new RegExp(/\d+/g),
                                message: "Wrong format!"
                            }]}
                        >
                            <Input />
                        </Form.Item>
                    </div>
                </Col>
            </Row>

            <Row justify={"center"}>
                <Col xs={24} md={8}>
                    <div>
                        <Button type="primary" onClick={() => form.submit()}>Register</Button>
                    </div>
                    <Divider />
                    <div>Đã có tài khoản? <Link to={'/login'}>Đăng nhập tại đây</Link></div>
                </Col>
            </Row>


        </Form >
    )
}

export default RegisterPage