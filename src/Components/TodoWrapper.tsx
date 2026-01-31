import {useState} from 'react'
import Header from './Header'
import Form from './Form'
import Todo from './Todo'

interface StateProps {
  id:number,
  task:string,
  completed:boolean
}

const TodoWrapper = () => {
    const [todos, setTodos] = useState<StateProps[]>([]);

    const onAdd=(todo:string)=>{
      setTodos([...todos,{task:todo,id:Date.now(),completed:false}])
    }
  return (
    <div className='flex flex-col justify-center items-center  h-screen'>
        <Header/>
        <Form onAdd={onAdd}/>
        <Todo/>
    </div>
  )
}

export default TodoWrapper