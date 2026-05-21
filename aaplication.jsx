export default function TaskManagementApp() {
  const { useState, useEffect } = React;

  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    const savedUser = JSON.parse(localStorage.getItem("user") || "null");
    setTasks(savedTasks);
    setUser(savedUser);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const login = () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const loggedInUser = { email };
    setUser(loggedInUser);
    localStorage.setItem("user", JSON.stringify(loggedInUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const addTask = () => {
    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTaskInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id) => {
    const updated = prompt(
      "Update task",
      tasks.find((t) => t.id === id)?.title
    );

    if (updated) {
      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, title: updated } : task
        )
      );
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-6">
            Task Manager Login
          </h1>

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border p-3 rounded-xl mb-4"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full border p-3 rounded-xl mb-4"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={login}
            className="w-full bg-black text-white p-3 rounded-xl hover:scale-105 transition"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold">Task Management App</h1>
            <p className="text-gray-600 mt-1">Welcome, {user.email}</p>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-5 py-2 rounded-xl hover:scale-105 transition"
          >
            Logout
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Add a new task"
            className="flex-1 border p-3 rounded-xl"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />

          <button
            onClick={addTask}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:scale-105 transition"
          >
            Add Task
          </button>
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          {['all', 'completed', 'pending'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl capitalize ${
                filter === type
                  ? 'bg-black text-white'
                  : 'bg-gray-200 text-black'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              No tasks available
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col md:flex-row justify-between items-center bg-gray-100 p-4 rounded-2xl shadow-sm"
              >
                <div className="flex items-center gap-3 w-full">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5"
                  />

                  <p
                    className={`text-lg ${
                      task.completed
                        ? 'line-through text-gray-400'
                        : 'text-black'
                    }`}
                  >
                    {task.title}
                  </p>
                </div>

                <div className="flex gap-2 mt-3 md:mt-0">
                  <button
                    onClick={() => editTask(task.id)}
                    className="bg-yellow-400 px-4 py-2 rounded-xl"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-xl"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-100 p-5 rounded-2xl text-center">
            <h2 className="text-2xl font-bold">{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="bg-green-100 p-5 rounded-2xl text-center">
            <h2 className="text-2xl font-bold">
              {tasks.filter((t) => t.completed).length}
            </h2>
            <p>Completed</p>
          </div>

          <div className="bg-yellow-100 p-5 rounded-2xl text-center">
            <h2 className="text-2xl font-bold">
              {tasks.filter((t) => !t.completed).length}
            </h2>
            <p>Pending</p>
          </div>
        </div>
      </div>
    </div>
  );
}
