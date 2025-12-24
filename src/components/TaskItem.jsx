const TaskItem = ({
  task,
  toggleComplete,
  deleteTask,
  filter
}) => {
  const priorityColor =
    task.priority === "High"
      ? "bg-red-100 text-red-600"
      : task.priority === "Medium"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-600";

  return (
    <div className="flex justify-between items-start bg-gray-50 border rounded-lg p-4 mb-3 hover:shadow transition">
      <div className="flex gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          className="mt-1"
        />

        <div>
          <p
            className={`font-medium ${
              task.completed && filter !== "completed"
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {task.title}
          </p>
          <div className="flex gap-2 mt-1">
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${priorityColor}`}
            >
              {task.priority}
            </span>
            <span className="text-xs text-gray-500">Due: {task.dueDate}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          const inputPassword = prompt("Enter password to delete this task");

          if (!inputPassword) return;

          if (inputPassword !== task.password) {
            alert("Wrong password! Task not deleted.");
            return;
          }

          deleteTask(task.id);
        }}
        className="text-red-500 text-sm hover:text-red-700"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
