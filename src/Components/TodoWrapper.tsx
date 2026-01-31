import { useState } from "react";
import Header from "./Header";
import Form from "./Form";
import Todo from "./Todo";
import Filtered from "./Filtered";

interface StateProps {
  id: number;
  task: string;
  completed: boolean;
}
const TodoWrapper = () => {
  const [todos, setTodos] = useState<StateProps[]>([]);

  const onAdd = (todo: string) => {
    if (todo === "") return;
    setTodos([...todos, { task: todo, id: Date.now(), completed: false }]);
  };

  const onDelete = (id: number) => {
    const newTodo = todos.filter((todo) => todo.id !== id);
    setTodos(newTodo);
  };
  const toggleComplete = (id: number) => {
    const toggleValue = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );
    setTodos(toggleValue);
  };


  return (
    <div className="flex flex-col justify-center items-center  mt-50">
      <Header />
      <Form onAdd={onAdd} />
      <Filtered todos={todos} />
      {todos.map((todo) => {
        return (
          <Todo
            toggleComplete={toggleComplete}
            key={todo.id}
            todo={todo}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
};

export default TodoWrapper;
