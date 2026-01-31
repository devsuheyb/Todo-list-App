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
  onDelete:(id:number)=>void; // from todoWrapper
}
const Todo = ({ todo,onDelete }: PropsType) => {
  return (
    <div className="  -mt-5  w-90 ">
      <div className="flex flex-col justify-evenly mt-4">
        <div className="flex items-center mt-3 border rounded-sm border-purple-500 py-1 ">
          <div className="flex w-fit bg-white pl-1 ">
            <FaRegCircle className="text-purple-500 text-sm" />
            <FaRegCircleDot className="text-purple-500 text-sm" />
          </div>

          <div className="flex w-75 flex-wrap ">
            <div className="block w-full  wrap-break-word capitalize text-sm px-2">
              {todo.task}
            </div>
          </div>
          <div className="text-red-500 text-2xl cursor-pointer">
            <FaDeleteLeft onClick={()=>onDelete(todo.id)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
