import { FaDeleteLeft } from "react-icons/fa6";
import { FaRegCircle } from "react-icons/fa6";
import { FaRegCircleDot } from "react-icons/fa6";

interface StateProps {
  id: number;
  task: string;
  completed: boolean;
}

interface PropsType {
  todo: StateProps;
  onDelete: (id: number) => void; // from todoWrapper
  toggleComplete: (id: number) => void;
}
const Todo = ({ todo, onDelete, toggleComplete }: PropsType) => {
  return (
    <div className="  -mt-5  w-90 ">
      <div className="flex flex-col justify-evenly mt-4">
        <div className="flex items-center mt-3 border rounded-sm border-purple-500 py-1 ">
          <div className="flex w-fit bg-white pl-1 ">
            {todo.completed ? (<FaRegCircleDot className="text-purple-500 text-sm" />): (<FaRegCircle className="text-purple-500 text-sm" /> )}
          </div>

          <div
            onClick={() => toggleComplete(todo.id)}
            className="flex w-75 flex-wrap "
          >
            <div className={`${todo.completed ? 'block w-full  wrap-break-word capitalize text-sm px-2 text-gray-500 line-through' : 'block w-full  wrap-break-word capitalize text-sm px-2'}`}>
              {todo.task}
            </div>
          </div>
          <div
            onClick={() => onDelete(todo.id)}
            className="text-red-500 text-2xl cursor-pointer"
          >
            <FaDeleteLeft />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
