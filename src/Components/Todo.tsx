const Todo = () => {
  return (
    <div className="  -mt-5  w-100 ">
      <div className="flex justify-around text-purple-600 ">
        <button className="capitalize cursor-pointer">active</button>
        <button className="capitalize cursor-pointer">completed</button>
        <button className="capitalize cursor-pointer">all</button>
      </div>

      <div className="flex flex-col justify-evenly mt-4">
        <ul>
          <li className="mt-2 capitalize ">todo1</li>
        </ul>
      </div>
    </div>
  );
};

export default Todo;
