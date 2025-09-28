import { useContext } from "react"
import { AuthContext } from "../components/context/auth.context"
import { Link, Navigate } from "react-router-dom"
import { Button, Result } from "antd"

const PrivateRoute = ({ children }) => {

    const { user } = useContext(AuthContext)
    if (user && user.id) {
        return (
            <>
                {children}
            </>
        )
    }

    // return (<Navigate to={'/login'} replace />)

    return (
        <Result
            status="403"
            title="Unauthorize!"
            subTitle="Bạn cần đăng nhập để truy cập nguồn tài nguyên này"
            extra={<Button type="primary">
                <Link to={'/'}>Back to homepage</Link>
            </Button>}
        />
    )
}

export default PrivateRoute