import { useState, useRef } from "react";
import toast from "react-hot-toast";

function TaskInput({ setTasks }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("");
  const [dueDate, setDueDate] = useState("");

  const dateRef = useRef(null);

  const handleAddTask = () => {
    // ----------------------------
    // 1️⃣ VALIDATION FIRST
    // ----------------------------
    if (title.trim() === "") {
      toast.error("Please enter task title");
      return;
    }

    if (priority === "") {
      toast.error("Please select priority");
      return;
    }

    if (dueDate === "") {
      toast.error("Please select due date");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (dueDate < today) {
      toast.error("Due date cannot be in the past");
      return;
    }

    // ----------------------------
    // 2️⃣ PER-TASK PASSWORD
    // ----------------------------
    const taskPassword = prompt("Set password for this task");

    if (!taskPassword) {
      toast.error("Task password is required");
      return;
    }

    // ----------------------------
    // 3️⃣ ADD TASK
    // ----------------------------
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        priority,
        dueDate,
        completed: false,
        password: taskPassword, // 🔐 password specific to this task
      },
    ]);

    toast.success("Task added successfully");

    // ----------------------------
    // 4️⃣ RESET FORM
    // ----------------------------
    setTitle("");
    setPriority("");
    setDueDate("");
  };

  return (
    <div className="space-y-3">
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full p-3 border rounded-lg"
      >
        <option value="">Select Priority</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <input
        type="date"
        ref={dateRef}
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        onClick={() => dateRef.current.showPicker()}
        className="w-full p-3 border rounded-lg"
      />

      <button
        onClick={handleAddTask}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
      >
        Add Task
      </button>
    </div>
  );
}

export default TaskInput;
