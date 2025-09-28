import { Button, Form, Input, InputNumber, Modal, notification, Select } from "antd"
import { useState } from "react"
import { createBookAPI, handleUploadFile } from "../../services/api.services"

const BookFormUncontrolled = ({ loadBook }) => {
    const [selectedFile, setSelectedFile] = useState(null)
    const [thumbnail, setThumbnail] = useState(null)

    const [openModal, setOpenModal] = useState(false)
    const [form] = Form.useForm();

    const resetAndCloseModal = () => {
        form.resetFields()
        setOpenModal(false)
        setSelectedFile(null)
    }

    const handleOnChangeFile = (e) => {
        if (!e.target.files || e.target.files.length === 0) {
            setSelectedFile(null)
            setThumbnail(null)
            return
        }

        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setThumbnail(URL.createObjectURL(file))
        }
    }

    const handleSubmitBtn = async (values) => {
        if (!selectedFile) {
            notification.error({
                message: 'Error create book',
                description: 'Vui lòng upload ảnh thumbnail'
            })

            return
        }

        const resUpload = await handleUploadFile(selectedFile, "book")
        if (resUpload.data) {
            const newAvatar = resUpload.data.fileUploaded
            const resUpdateAvatar = await createBookAPI(newAvatar, values.mainText, values.author, values.price, values.quantity, values.category)

            if (resUpdateAvatar.data) {
                resetAndCloseModal()
                await loadBook()

                notification.success({
                    message: 'Create book ',
                    description: 'Tạo book thành công'
                })
            } else {
                notification.error({
                    message: 'Error book',
                    description: JSON.stringify(resUpdateAvatar.message)
                })
            }

        } else {
            notification.error({
                message: 'Error upload file',
                description: JSON.stringify(resUpload.message)
            })
        }

    }

    return (
        <div className="user-form" style={{ margin: '10px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3>Table Books</h3>
                <Button type="primary" onClick={() => { setOpenModal(true) }}> Create Book</Button>
            </div>

            <Modal
                title="Create book"
                maskClosable={false}
                open={openModal}
                onOk={() => form.submit()}
                onCancel={() => resetAndCloseModal()}
                okText="Create"
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmitBtn}
                >
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <Form.Item
                            label="Tiêu đề"
                            name="mainText"
                            rules={[
                                {
                                    required: true,
                                    message: 'Tiêu đề không được để trống'
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Tác giả"
                            name="author"
                            rules={[
                                {
                                    required: true,
                                    message: 'Tác giả không được để trống'
                                },
                            ]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Giá tiền"
                            name="price"
                            rules={[
                                {
                                    required: true,
                                    message: 'Giá tiền không được để trống'
                                },
                            ]}
                        >
                            <InputNumber
                                style={{ width: '100%' }}
                                addonAfter={' đ'}
                            />
                        </Form.Item>

                        <Form.Item
                            label="Số lượng"
                            name="quantity"
                            rules={[
                                {
                                    required: true,
                                    message: 'Số lượng không được để trống'
                                },
                            ]}
                        >
                            <InputNumber
                                style={{ width: '100%' }}
                            />
                        </Form.Item>

                        <Form.Item
                            label="Thể loại"
                            name="category"
                            rules={[
                                {
                                    required: true,
                                    message: 'Thể loại không được để trống'
                                },
                            ]}
                        >
                            <Select
                                style={{ width: '100%' }}

                                options={[
                                    { value: 'Arts', label: 'Arts' },
                                    { value: 'Business', label: 'Business' },
                                    { value: 'Comics', label: 'Comics' },

                                    { value: 'Cooking', label: 'Cooking' },
                                    { value: 'Entertainment', label: 'Entertainment' },
                                    { value: 'History', label: 'History' },

                                    { value: 'Music', label: 'Music' },
                                    { value: 'Sports', label: 'Sports' },
                                    { value: 'Teen', label: 'Teen' },
                                    { value: 'Travel', label: 'Travel' },

                                ]}

                            />
                        </Form.Item>

                        <div>
                            <span>Ảnh thumbnail</span>
                            <div>
                                <label htmlFor="btnUpload" style={{
                                    display: 'block',
                                    width: 'fit-content',
                                    marginTop: '15px',
                                    padding: '5px 10px',
                                    background: 'orange',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                }}>
                                    Upload
                                </label>
                                <input
                                    type="file" hidden id="btnUpload"
                                    onChange={(e) => handleOnChangeFile(e)}
                                    onClick={(e) => e.target.value = null}
                                    style={{ display: 'none' }}
                                />
                            </div>
                            {thumbnail &&
                                <div style={{
                                    width: 150,
                                    height: 150,
                                    margin: 15,
                                    borderRadius: 8,
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                                    backgroundColor: '#f0f0f0'
                                }} >
                                    <img style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={thumbnail} />
                                </div>
                            }
                        </div>
                    </div>

                </Form>


            </Modal>
        </div>
    )
}

export default BookFormUncontrolled