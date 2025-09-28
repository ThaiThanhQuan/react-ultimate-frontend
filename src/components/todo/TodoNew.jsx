import { useState } from "react"

function TodoNew({addNewTodo}){
    const[value, setValue] = useState('')

    const handleClick = () => {
      addNewTodo(value)
      setValue('')
    }

    const handleChange = (name) => {
        setValue(name)
    }

    const handleDown = (e) => {
        if(e.keyCode === 13)
        { 
          addNewTodo(value)
          setValue('')
        }
    }

    return (
         <div className="todo-new">
          <input
           onChange={(e) => {handleChange(e.target.value)}}
           onKeyDown={handleDown}
           value={value}
           type="text"/>
          <button onClick={handleClick}>Add</button>

          <div>My text input is: {value}</div>
        </div>
    )
}

export default TodoNew