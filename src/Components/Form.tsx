import { useState } from "react";

interface TodoType {
  id: number;
  todo: string;
}

const Form = () => {
  const [values, setValues] = useState<TodoType>({ id: 0, todo: "" });

  return (
    <div className="flex flex-col items-center justify-center my-10 w-80  ">
      <div className="w-full  px-1 py-5 border border-purple-500 rounded-2xl">
        <form
          className="flex  items-center justify-center  "
          action=""
          method="post"
        >
          <input
            className="border flex-1 pl-2 py-1 border-purple-500     focus:outline-none
         focus:ring-1 focus:ring-purple-500 rounded-2xl"
            type="text"
            placeholder="what is your task today.."
            name="todo"
            value={values.todo}
          />
          <button
            className="text-md ml-1 cursor-pointer border-purple-500 rounded-2xl py-1 capitalize px-2 border hover:bg-purple-500 hover:text-white"
            type="submit"
          >
            add
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
