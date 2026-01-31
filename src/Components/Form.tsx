import React, { useState } from "react";

interface InputType {
  task: string;
}
interface PropsFromParent {
  onAdd: (todo: string) => void;
}
const Form = ({ onAdd }: PropsFromParent) => {
  const [values, setValues] = useState<InputType>({ task: "" });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    console.log(value);
    
    setValues((prevSta) => {
      return { ...prevSta, [name]: value };
    });
  };

  const onSubmitHandle = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAdd(values.task);
    setValues({ task: "" });
  };

  return (
    <div className="flex flex-col items-center justify-center my-10 w-80  ">
      <div className="w-full  px-1 py-5 border border-purple-500 rounded-2xl">
        <form
          onSubmit={onSubmitHandle}
          className="flex  items-center justify-center  "
          action=""
          method="post"
        >
          <input
            onChange={handleChange}
            className="border flex-1 pl-2 py-1 border-purple-500     focus:outline-none
                      focus:ring-1 focus:ring-purple-500 rounded-2xl"
            type="text"
            placeholder="what is your task today.."
            name="task"
            value={values.task}
          />
          <button
          onClick={()=>onAdd(values.task)}
            className="text-md ml-1 cursor-pointer bg-purple-500 rounded-2xl py-1 capitalize px-2 border hover:bg-purple-600 text-white"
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
