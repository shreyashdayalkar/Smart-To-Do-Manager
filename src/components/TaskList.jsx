import TaskItem from "./TaskItem";

const TaskList = ({ tasks, toggleComplete, deleteTask, filter }) => {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3 text-gray-700">
        My Tasks
      </h3>

      {tasks.length === 0 ? (
        <p className="text-center text-gray-500 text-sm">
          No tasks added yet 🚀
        </p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            filter = {filter}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;
