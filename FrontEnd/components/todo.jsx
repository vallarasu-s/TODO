import {useState} from 'react';

function Todo(){
    const [addTodo, setAddTodo] = useState("");

    return(
        <>
            <h1>Todo</h1>
            <h2>Add Todo</h2>
            <input type = "text"
             value = {addTodo}
             onChange = {(e)=>setAddTodo(e.target.value)} />

            <button type = "submit">Add Todos</button>
        </>
    )
}

export default Todo;