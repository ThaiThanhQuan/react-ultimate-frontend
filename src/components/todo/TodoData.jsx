function TodoData({todoList, deleteTodo}){

    const handleDelete = (id) => {
        deleteTodo(id)
    }
    return (
        <div className='todo-data'>
            {todoList.map((item) => {
                return (
                    <div className="todo-item" key={item.id}>
                        <div>{item.name}</div>
                        <button style={{cursor: 'pointer'}} onClick={() => handleDelete(item.id)}>Delete</button>
                    </div> 
                )
            })} 
        </div>
    )
}

export default TodoData