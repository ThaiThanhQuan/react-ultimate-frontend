import { Button, Drawer, notification } from 'antd';
import { useState } from 'react';
import { handleUploadFile, updateUserAvatarAPI } from '../../services/api.services';

const ViewUserDetail = ({ dataDetail, setDataDetail, isDetailOpen, setIsDetailOpen, loadUser }) => {
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState(null)

    const handleOnChangeFile = (e) => {
        if (!e.target.files || e.target.files.length === 0) {
            setSelectedFile(null)
            setPreview(null)
            return
        }
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleUpdateUserAvatar = async () => {
        const resUpload = await handleUploadFile(selectedFile, "avatar")
        if (resUpload.data) {
            const newAvatar = resUpload.data.fileUploaded
            const resUpdateAvatar = await updateUserAvatarAPI(dataDetail._id, dataDetail.fullName, dataDetail.phone, newAvatar)

            if (resUpdateAvatar.data) {
                setIsDetailOpen(false)
                setSelectedFile(null)
                setPreview(null)
                await loadUser()

                notification.success({
                    message: 'Update user avatar',
                    description: 'Cập nhật avatar thành công'
                })
            } else {
                notification.error({
                    message: 'Error update avatar',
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
        <Drawer
            width={'40vw'}
            title="Chi tiết User"
            closable={{ 'aria-label': 'Close Button' }}
            onClose={() => {
                setDataDetail(null)
                setIsDetailOpen(false)
            }}
            open={isDetailOpen}
        >

            {dataDetail ?
                <>
                    <p>Id: {dataDetail._id}</p>
                    <br />
                    <p>Full Name: {dataDetail.fullName}</p>
                    <br />
                    <p>Email: {dataDetail.email}</p>
                    <br />
                    <p>Phone number: {dataDetail.phone}</p>
                    <br />
                    <p>Avatar</p>
                    <div style={{
                        width: 150,
                        height: 150,
                        margin: 15,
                        borderRadius: 8,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                        backgroundColor: '#f0f0f0'
                    }} >
                        <img style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${dataDetail.avatar}`} />
                    </div>
                    <div>
                        <label
                            htmlFor='btnUpload'
                            style={{
                                padding: '8px 16px',
                                backgroundColor: '#1890ff',
                                color: '#fff',
                                borderRadius: 4,
                                cursor: 'pointer',
                                fontWeight: 500
                            }}
                        >Upload Avatar
                        </label>
                        <input
                            type='file'
                            hidden
                            id='btnUpload'
                            onChange={handleOnChangeFile}

                        />
                    </div>

                    {preview && <><div style={{
                        width: 150,
                        height: 150,
                        margin: 15,
                        borderRadius: 8,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                        backgroundColor: '#f0f0f0'
                    }} >
                        <img style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={preview} />
                    </div>
                        <Button onClick={() => handleUpdateUserAvatar()} type='primary'>Save</Button>
                    </>
                    }
                </> :
                <>
                    <p>Không có dữ liệu</p>
                </>}
        </Drawer>
    );
}

export default ViewUserDetail