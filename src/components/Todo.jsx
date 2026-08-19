import { useState } from 'react'
import './Todo.css'

const Todo = () => {

    const [todos, setTodos] = useState([])

    const [input, setInput] = useState("")


    const addTodo = () => {

        setTodos((todos) => {

            return todos.concat({
                text: input,
                id: Date.now(),
            })
        })

        setInput("")
    }

    const removeTodo = (id) => {
         setTodos( todos => todos.filter(todo => todo.id !== id))
    }

    const handleChange = (event) => {

        setInput(event.target.value)
    }

    return (

        <div className="container">

            <ul className="todos-list">

                {todos.map((todo) =>

                    <li className="todo" key={todo.id}> 

                    <span> {todo.text}</span>
                    <button className="close" onClick={() => removeTodo(todo.id)}> x </button>
                    
                    </li>
                )}
            </ul>

            <input
                type="text"
                placeholder="write your goals"
                value={input}
                onChange={handleChange} />

            <button onClick={addTodo}> add </button>



        </div>
    )
}

export default Todo
