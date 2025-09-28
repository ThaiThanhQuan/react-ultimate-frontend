import { useEffect, useState } from "react"
import BookTable from "../components/book/book.table"
import { fetchAllBookAPI } from "../services/api.services"
import BookForm from "../components/book/book.form"
import BookFormUncontrolled from "../components/book/book.form.uncontrolled"

const BookPage = () => {
    const [dataBooks, setDataBooks] = useState([])
    const [current, setCurrent] = useState(1)
    const [pageSize, setPageSize] = useState(5)
    const [total, setTotal] = useState(0)
    const [loadingTable, setLoadingTable] = useState(false)

    useEffect(() => {
        loadBook()
    }, [current, pageSize])

    const loadBook = async () => {
        setLoadingTable(true)
        const res = await fetchAllBookAPI(current, pageSize)
        if (res.data) {
            setDataBooks(res.data.result)
            setCurrent(res.data.meta.current)
            setPageSize(res.data.meta.pageSize)
            setTotal(res.data.meta.total)
        }
        setLoadingTable(false)
    }

    return (
        <div style={{ padding: '20px' }}>
            {/* <BookForm
                loadBook={loadBook}
            /> */}

            <BookFormUncontrolled loadBook={loadBook} />
            <BookTable
                dataBooks={dataBooks}
                current={current}
                setCurrent={setCurrent}
                pageSize={pageSize}
                setPageSize={setPageSize}
                total={total}
                loadBook={loadBook}
                loadingTable={loadingTable}
            />
        </div>
    )
}

export default BookPage