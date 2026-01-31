import { useState } from "react";

type filterType = "all" | "completed" | "active";

interface stateProps {
  id: number;
  task: string;
  completed: boolean;
}
interface todosProps{
  todos:stateProps[]
}
const Filtered = ({todos}:todosProps) => {
    const [filter, setFilter] = useState<filterType>("all");

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  console.log(filteredTodos);
  
  return (
    <>
        <div className="flex justify-around text-purple-600   -mt-5  w-100 ">
        <button className="capitalize cursor-pointer">active</button>
        <button className="capitalize cursor-pointer">completed</button>
        <button className="capitalize cursor-pointer">all</button>
      </div>
    </>
  )
}

export default Filtered