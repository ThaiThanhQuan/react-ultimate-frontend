import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { notification, Popconfirm, Table } from "antd";
import ViewBookDetail from "./view.book.detail";
import { useState } from "react";
import UpdateBookModalUncontrolled from "./update.book.module.uncontrolled";
import { deleteBookAPI } from "../../services/api.services";

const BookTable = ({
    dataBooks,
    current,
    setCurrent,
    pageSize,
    setPageSize,
    total,
    loadBook,
    loadingTable
}) => {

    const [isDetailOpen, setIsDetailOpen] = useState(false)
    const [bookDetail, setBookDetail] = useState(null)
    const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false)
    const [bookUpdate, setBookUpdate] = useState(null)

    const handleDeleteBook = async (id) => {
        const res = await deleteBookAPI(id)
        if (res.data) {
            notification.success({
                message: 'Delete book',
                description: 'Xóa book thành công'
            })
            await loadBook()
        } else {
            notification.error({
                message: 'Error delete book',
                description: JSON.stringify(res.message)
            })
        }
    }

    const columns = [
        {
            title: 'STT',
            render: (_, record, index) => (
                <>{(index + 1) + (current - 1) * pageSize}</>
            )
        },

        {
            title: 'ID',
            dataIndex: '_id',

            render: (_, record) => (
                <a href="#" onClick={() => {
                    setBookDetail(record)
                    setIsDetailOpen(true)
                }} >
                    {record._id}
                </a>
            )
        },
        {
            title: 'Tiêu đề',
            dataIndex: 'mainText',
        },
        {
            title: 'Giá tiền',
            dataIndex: 'price',
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
        },
        {
            title: 'Tác giả',
            dataIndex: 'author',
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <div style={{ display: 'flex', gap: '20px' }}>
                    <EditOutlined onClick={() => {
                        setBookUpdate(record)
                        setIsModalUpdateOpen(true)
                    }} style={{ cursor: 'pointer', color: 'orange' }} />

                    <Popconfirm
                        title="Xóa người dùng"
                        description="Bạn chắc chắn xóa user này ?"
                        onConfirm={() => { handleDeleteBook(record._id) }}
                        onCancel={null}
                        okText="Yes"
                        cancelText="No"
                        placement="left"
                    >
                        <DeleteOutlined style={{ cursor: 'pointer', color: 'red' }} />
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const onChange = (pagination) => {
        if (pagination && pagination.current) {
            if (+pagination.current !== +current) {
                setCurrent(+pagination.current)
            }
        }

        if (pagination && pagination.pageSize) {
            if (+pagination.pageSize !== +pageSize) {
                setPageSize(+pagination.pageSize)
            }
        }
    };

    return (
        <>
            <Table
                columns={columns}
                dataSource={dataBooks}
                rowKey={"_id"}
                pagination={
                    {
                        current: current,
                        pageSize: pageSize,
                        showSizeChanger: true,
                        total: total,
                        showTotal: (total, range) => { return (<div> {range[0]}-{range[1]} trên {total} rows</div>) }
                    }
                }
                onChange={onChange}
                loading={loadingTable}
            />

            <ViewBookDetail
                bookDetail={bookDetail}
                setBookDetail={setBookDetail}
                isDetailOpen={isDetailOpen}
                setIsDetailOpen={setIsDetailOpen}
            />

            {/* <UpdateBookModal
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                bookUpdate={bookUpdate}
                setBookUpdate={setBookUpdate}
                setBookDetail={setBookDetail}
                loadBook={loadBook}
            /> */}

            <UpdateBookModalUncontrolled
                isModalUpdateOpen={isModalUpdateOpen}
                setIsModalUpdateOpen={setIsModalUpdateOpen}
                bookUpdate={bookUpdate}
                setBookUpdate={setBookUpdate}
                setBookDetail={setBookDetail}
                loadBook={loadBook}
            />
        </>
    )
}

export default BookTable