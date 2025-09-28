import { Button, Input, Modal, notification } from "antd"
import { useState } from "react"
import { createUserAPI } from "../../services/api.services"

const UserForm = ({loadUser}) => {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassWord] = useState('')
    const [phone, setPhone] = useState('')

    const [openModal, setOpenModal] = useState(false)

    const handleSubmitBtn = async() => {
       const res = await createUserAPI(fullName, email, password, phone)
       if(res.data) {
            notification.success({
                message: 'Create user',
                description: 'Tạo user thành công'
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
        setOpenModal(false)
        setFullName('')
        setEmail('')
        setPassWord('')
        setPhone('')
    }

    return (
        <div className="user-form" style={{margin: '10px 0'}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <h3>Table Users</h3>
                <Button type="primary" onClick={() => setOpenModal(true)}> Create User</Button>
            </div>

             <Modal
                title="Create user"
                maskClosable={false}
                open={openModal}
                onOk={() => handleSubmitBtn()}
                onCancel={() => resetAndCloseModal()}
                okText="Create"
            >
               <div style={{display: 'flex', gap: '15px', flexDirection: 'column'}}>
                <div>
                    <span>Full Name</span>
                    <Input 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                </div>
                <div>
                    <span>Email</span>
                    <Input 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <span>Password</span>
                    <Input.Password 
                        value={password}
                        onChange={(e) => setPassWord(e.target.value)}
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
        </div>
    )
}

export default UserForm