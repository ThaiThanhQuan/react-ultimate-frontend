import { Input, InputNumber, Modal, notification, Select } from "antd"
import { useEffect, useState } from "react"
import { handleUploadFile, updateBookAPI } from "../../services/api.services"

const UpdateBookModal = ({
    isModalUpdateOpen,
    setIsModalUpdateOpen,
    bookUpdate,
    setBookUpdate,
    loadBook
}) => {

    const [id, setId] = useState('')
    const [mainText, setMainText] = useState('')
    const [author, setAuthor] = useState('')
    const [price, setPrice] = useState('')
    const [quantity, setQuantity] = useState('')
    const [category, setCategory] = useState('')

    const [thumbnail, setThumbnail] = useState(null)
    const [selectedFile, setSelectedFile] = useState(null)

    useEffect(() => {
        if (bookUpdate && bookUpdate._id) {
            setId(bookUpdate._id)
            setMainText(bookUpdate.mainText)
            setAuthor(bookUpdate.author)
            setPrice(bookUpdate.price)
            setQuantity(bookUpdate.quantity)
            setCategory(bookUpdate.category)
            setThumbnail(`${import.meta.env.VITE_BACKEND_URL}/images/book/${bookUpdate.thumbnail}`)
        }
    }, [bookUpdate])

    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false)
        setId('')
        setMainText('')
        setAuthor('')
        setPrice('')
        setQuantity('')
        setCategory('')
        setThumbnail(null)
        setSelectedFile(null)
        setBookUpdate(null)
    }

    const updateBook = async (newThumbnail) => {
        const resBook = await updateBookAPI(id, newThumbnail, mainText, author, price, quantity, category)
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

    const handleSubmitBtn = async () => {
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

        await updateBook(newThumbnail)



    }
    return (
        <Modal
            title="Update book"
            maskClosable={false}
            open={isModalUpdateOpen}
            onOk={() => handleSubmitBtn()}
            onCancel={() => resetAndCloseModal()}
            okText="Save"
        >
            <div style={{ display: 'flex', gap: '15px', flexDirection: 'column' }}>
                <div>
                    <span>Id</span>
                    <Input
                        value={id}
                        disabled
                    />
                </div>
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
    )
}

export default UpdateBookModal