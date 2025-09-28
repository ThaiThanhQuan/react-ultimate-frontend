import { Button, Input, InputNumber, Modal, notification, Select } from "antd"
import { useState } from "react"
import { createBookAPI, handleUploadFile } from "../../services/api.services"

const BookForm = ({ loadBook }) => {

    const [mainText, setMainText] = useState('')
    const [author, setAuthor] = useState('')
    const [price, setPrice] = useState('')
    const [quantity, setQuantity] = useState('')
    const [category, setCategory] = useState('')

    const [thumbnail, setThumbnail] = useState(null)
    const [selectedFile, setSelectedFile] = useState(null)


    const [openModal, setOpenModal] = useState(false)

    const resetAndCloseModal = () => {
        setOpenModal(false)
        setMainText('')
        setAuthor('')
        setPrice('')
        setQuantity('')
        setCategory('')
        setThumbnail(null)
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

    const handleSubmitBtn = async () => {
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
            const resUpdateAvatar = await createBookAPI(newAvatar, mainText, author, price, quantity, category)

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
                onOk={() => handleSubmitBtn()}
                onCancel={() => resetAndCloseModal()}
                okText="Create"
            >
                <div style={{ display: 'flex', gap: '15px', flexDirection: 'column' }}>
                    <div>
                        <span>Tiêu đề</span>
                        <Input
                            value={mainText}
                            onChange={(e) => setMainText(e.target.value)}
                        />
                    </div>
                    <div>
                        <span>Tác giả</span>
                        <Input
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                        />
                    </div>
                    <div>
                        <span>Giá tiền</span>
                        <InputNumber
                            style={{ width: '100%' }}
                            addonAfter={' đ'}
                            value={price}
                            onChange={(e) => setPrice(e)}
                        />
                    </div>
                    <div>
                        <span>Số lượng</span>
                        <InputNumber
                            style={{ width: '100%' }}
                            value={quantity}
                            onChange={(e) => setQuantity(e)}
                        />
                    </div>
                    <div>
                        <span>Thể loại</span>
                        <Select
                            style={{ width: '100%' }}
                            value={category}
                            onChange={(e) => setCategory(e)}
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
                    </div>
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
            </Modal>
        </div>
    )
}

export default BookForm