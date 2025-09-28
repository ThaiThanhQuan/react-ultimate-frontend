import { Input, Modal, notification } from "antd"
import { useEffect, useState } from "react"
import { updateUserAPI } from "../../services/api.services"

const UpdateUserModal = ({isModalUpdateOpen, setIsModalUpdateOpen, dataUpdate, setDataUpdate, loadUser}) => {
    const [id, setId] = useState('')
    const [fullName, setFullName] = useState('')
    const [phone, setPhone] = useState('')

    useEffect(() => {
      if(dataUpdate){
        setId(dataUpdate._id)
        setFullName(dataUpdate.fullName)
        setPhone(dataUpdate.phone)
      }
    },[dataUpdate])

    const handleSubmitBtn = async() => {
       const res = await updateUserAPI(id, fullName, phone)
       if(res.data) {
            notification.success({
                message: 'Update user',
                description: 'Cập nhật user thành công'
            })
            resetAndCloseModal()
            await loadUser()
       } else{
            notification.error({
                message: 'Error user',
                description: JSON.stringify(res.message)
            })
       }
    }

    const resetAndCloseModal = () => {
        setIsModalUpdateOpen(false)
        setId('')
        setFullName('')
        setPhone('')
        setDataUpdate(null)
    }

    return (
        <Modal
                title="Update a user"
                maskClosable={false}
                open={isModalUpdateOpen}
                onOk={() => handleSubmitBtn()}
                onCancel={() => resetAndCloseModal()}
                okText="Save"
            >
               <div style={{display: 'flex', gap: '15px', flexDirection: 'column'}}>
                <div>
                    <span>Id</span>
                    <Input 
                        value={id}
                        disabled
                    />
                </div>
                <div>
                    <span>Full Name</span>
                    <Input 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                </div>
                <div>
                    <span>Phone number</span>
                    <Input 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                    />
                </div>
            </div>
        </Modal>
    )
}

export default UpdateUserModal