function Task({ task, onDelete }) {
    return (
      <div className="border border-gray-300 rounded-xl p-4 w-full shadow-sm flex flex-wrap justify-between items-center">
        <span className="font-semibold">{task}</span>
        <div className="space-x-2">
          <button
            className="px-3 py-1 text-sm bg-red-500 text-white rounded cursor-pointer hover:bg-red-600"
            onClick={onDelete}
          >
            Delete
          </button>
        </div>
      </div>
    );
  }
  
  export default Task;
  