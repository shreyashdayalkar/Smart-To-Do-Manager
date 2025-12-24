import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  // ------------------------------------------------
  // TASK STATE
  // Lazily initialized from localStorage so that
  // data is loaded BEFORE the first render
  // ------------------------------------------------
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  // ------------------------------------------------
  // PASSWORD STATE (stored in localStorage)
  // ------------------------------------------------
  // const [password, setPassword] = useState(() => {
  //   return localStorage.getItem("todo_password") || "";
  // });

  // ------------------------------------------------
  // FILTER STATE
  // Controls which tasks are visible:
  // "all" | "completed" | "pending"
  // ------------------------------------------------
  const [filter, setFilter] = useState("all"); //➕

  // ------------------------------------------------
  // SAVE TASKS TO localStorage
  // This effect runs every time `tasks` changes
  // ------------------------------------------------
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    // localStorage.clear();
  }, [tasks]);

  // ------------------------------------------------
  // TOGGLE TASK COMPLETION
  // Updates the completed status using map()
  // ------------------------------------------------
  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ------------------------------------------------
  // DELETE TASK
  // Removes the selected task using filter()
  // ------------------------------------------------
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // ------------------------------------------------
  // SET PASSWORD (only once)
  // ------------------------------------------------
  // const setTodoPassword = (newPassword) => {
  //   localStorage.setItem("todo_password", newPassword);
  //   setPassword(newPassword);
  // };

  // ------------------------------------------------
  // FILTERED TASKS LOGIC
  // Determines which tasks to display based on filter
  // ------------------------------------------------
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true; // "all"
  });

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center items-center p-6">
      {/* Main App Card */}
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg p-6">
        {/* Application Title */}
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Smart To-Do Manager
        </h1>

        {/* Task Input Component */}
        <TaskInput
        setTasks={setTasks} 
        />

        {/* Filter Buttons */}
        <div className="flex justify-center gap-3 mt-6">
          {["all", "completed", "pending"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                filter === type
                  ? "bg-indigo-600"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List Component */}
        <TaskList
          tasks={filteredTasks}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
          filter={filter}
        />
      </div>
    </div>
  );
}

export default App;
