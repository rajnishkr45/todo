import { useState } from 'react';
import Task from '../components/task';

function Todoapp() {
  const [todoList, setTodoList] = useState([]); // store tasks
  const [toDoItems, setToDoItems] = useState(""); // input text

  // Add task
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload
    if (toDoItems.trim() === ""){
      alert("Field is empty! ")
      return; // prevent empty tasks  
    } 

    setTodoList([...todoList, toDoItems]); // add new task to array
    setToDoItems(""); // clear input box
  };

  // Delete task
  const handleDelete = (index) => {
    const newList = todoList.filter((_, i) => i !== index);
    setTodoList(newList);
  };

  return (
    <div className="w-[500px] bg-white p-5 rounded-xl shadow-xl flex flex-col items-center">
      <h1 className="text-white font-bold text-2xl bg-slate-700 rounded-md px-4 py-2 m-4">
        To do app
      </h1>

      {/* Input form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="m-4 px-4 py-2 border border-slate-500 shadow-sm rounded"
          placeholder="Write your task here"
          value={toDoItems}
          onChange={(e) => setToDoItems(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 text-sm bg-green-500 text-white rounded cursor-pointer hover:bg-green-600"
        >
          Add task
        </button>
      </form>

      {/* Task list */}
      <div className="h-auto w-full flex flex-col justify-center items-center p-4 space-y-4">
        {todoList.map((task, index) => (
          <Task key={index} task={task} onDelete={() => handleDelete(index)} />
        ))}
      </div>
    </div>
  );
}

export default Todoapp;
