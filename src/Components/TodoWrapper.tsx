import {useState} from 'react'
import Header from './Header'
import Form from './Form'
import Todo from './Todo'


const TodoWrapper = () => {
    const [Todos, setTodos] = useState([]);

  return (
    <div className='flex flex-col justify-center items-center  h-screen'>
        <Header/>
        <Form/>
        <Todo/>
    </div>
  )
}

export default TodoWrapper