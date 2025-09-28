import { Form, Input, InputNumber, Modal, notification, Select } from "antd"
import { useEffect, useState } from "react"
import { handleUploadFile, updateBookAPI } from "../../services/api.services"

const UpdateBookModalUncontrolled = ({
    isModalUpdateOpen,
    setIsModalUpdateOpen,
    bookUpdate,
    setBookUpdate,
    loadBook
}) => {

    const [form] = Form.useForm();

    const [thumbnail, setThumbnail] = useState(null)
    const [selectedFile, setSelectedFile] = useState(null)

    useEffect(() => {
        if (bookUpdate && bookUpdate._id) {
            form.setFieldsValue({
                id: bookUpdate._id,
                mainText: bookUpdate.mainText,
                author: bookUpdate.author,
                price: bookUpdate.price,
                quantity: bookUpdate.quantity,
                category: bookUpdate.category,
            })
            setThumbnail(`${import.meta.env.VITE_BACKEND_URL}/images/book/${bookUpdate.thumbnail}`)
        }
    }, [bookUpdate])

    const resetAndCloseModal = () => {
        form.resetFields()
        setIsModalUpdateOpen(false)
        setBookUpdate(null)
    }

    const updateBook = async (newThumbnail, values) => {
        const resBook = await updateBookAPI(values.id, newThumbnail, values.mainText, values.author, values.price, values.quantity, values.category)
        if (resBook.data) {
            resetAndCloseModal()
            await loadBook()
            notification.success({
                message: 'Update book',
                description: 'Cập nhật book thành công'
            })
        } else {
            notification.error({
                message: 'Error book',
                description: JSON.stringify(resBook.message)
            })
        }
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
                message: 'Error update book',
                description: 'Vui lòng upload ảnh thumbnail'
            })

            return
        }

        let newThumbnail = ''
        // Có ảnh preview và không có file => không upload file
        if (!selectedFile && thumbnail) {
            newThumbnail = bookUpdate.thumbnail
        } else {
            // có ảnh preview và có file => upload file
            const resUpload = await handleUploadFile(selectedFile, 'book')
            if (resUpload.data) {
                newThumbnail = resUpload.data.fileUploaded
            } else {
                // failed
                notification.error({
                    message: 'Error upload file',
                    description: JSON.stringify(resUpload.message)
                })
                return
            }
        }

        await updateBook(newThumbnail, values)
    }

    return (
        <Modal
            title="Update book"
            maskClosable={false}
            open={isModalUpdateOpen}
            onOk={() => form.submit()}
            onCancel={() => resetAndCloseModal()}
            okText="Save"
        >
            <div style={{ display: 'flex', gap: '15px', flexDirection: 'column' }}>
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmitBtn}
                >
                    <Form.Item
                        label="Id"
                        name='id'
                    >
                        <Input disabled />
                    </Form.Item>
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
                </Form>

            </div>
        </Modal>
    )
}

export default UpdateBookModalUncontrolled