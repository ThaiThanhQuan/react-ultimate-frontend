import { Drawer } from "antd"

const ViewBookDetail = ({ bookDetail, isDetailOpen, setBookDetail, setIsDetailOpen }) => {
    return (
        <Drawer
            width={'40vw'}
            title="Chi tiết Book"
            closable={{ 'aria-label': 'Close Button' }}
            onClose={() => {
                setBookDetail(null)
                setIsDetailOpen(false)
            }}
            open={isDetailOpen}
        >
            {bookDetail ? <>
                <p>Id: {bookDetail._id}</p>
                <br />
                <p>Tiêu đề: {bookDetail.mainText}</p>
                <br />
                <p>Tác giả: {bookDetail.author}</p>
                <br />
                <p>Thể loại: {bookDetail.category}</p>
                <br />
                <p>Giá tiền: {bookDetail.price}</p>
                <br />
                <p>Số lượng: {bookDetail.quantity}</p>
                <br />
                <p>Đã bán: {bookDetail.sold}</p>
                <br />
                <p>Thumbnail</p>
                <div style={{
                    width: 150,
                    height: 150,
                    margin: 15,
                    borderRadius: 8,
                    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                    backgroundColor: '#f0f0f0'
                }} >
                    <img style={{ width: '100%', height: '100%', objectFit: 'contain' }} src={`${import.meta.env.VITE_BACKEND_URL}/images/book/${bookDetail.thumbnail}`} />
                </div>
            </> : <p>Không có dữ liệu</p>}
        </Drawer>
    )
}

export default ViewBookDetail