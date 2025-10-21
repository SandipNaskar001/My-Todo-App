import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState(null);
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:4000/todo/fetch", {
          withCredentials: true,
        });
        setTodos(response.data.todos);
        setError(null);
      } catch (error) {
        setError("Failed to fetch todos");
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const todoCreate = async () => {
    if (!newTodo.trim()) return;
    try {
      const response = await axios.post(
        "http://localhost:4000/todo/create",
        { text: newTodo, completed: false },
        { withCredentials: true }
      );
      setTodos([...todos, response.data.newtodo]);
      toast.success("Todo created");
      setNewTodo("");
    } catch (error) {
      setError("Failed to create todo");
    }
  };

  const todoStatus = async (id) => {
    const todo = todos.find((t) => t._id === id);
    try {
      const response = await axios.put(
        `http://localhost:4000/todo/update/${id}`,
        { ...todo, completed: !todo.completed },
        { withCredentials: true }
      );
      setTodos(todos.map((t) => (t._id === id ? response.data.todo : t)));
    } catch (error) {
      setError("Failed to update todo status");
    }
  };

  const todoDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/todo/delete/${id}`, {
        withCredentials: true,
      });
      toast.success("Deleted")
      setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
      setError("Failed to delete todo");
    }
  };

  const Logout = async () => {
    try {
      await axios.get("http://localhost:4000/user/logout", {
        withCredentials: true,
      });
      toast.success("You just logged out!");
      localStorage.removeItem("jwt");
      navigate("/login");
    } catch (error) {
      toast.error("Error while logging out");
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res =await axios.get("http://localhost:4000/user/me", {
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch (error) {
        console.error("error to fetchuser", error);
      }
    };
  fetchUser();
  },[] );

  const remainingTodo = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-r via-blue-400 to-indigo-400">
    {user && (
        <p className="text-center text-lg text-gray-800 mb-3 ">
          Welcome, <span className="font-semibold">{user.username}</span> 👋
        </p>
      )}
    <div className="my-10 bg-gray-200 max-w-lg lg:max-w-xl rounded-lg shadow-lg sm:mx-auto p-6">
      <h1 className="text-3xl font-semibold text-center mb-4">Todo App</h1>
      
      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Add New Todo"
          className="flex-grow p-2 border border-gray-300 rounded-l-md bg-amber-50 focus:outline-0 focus:ring-0"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && todoCreate()}
        />
        <button
          className="bg-blue-500 rounded-r-md text-white px-4 py-2 hover:bg-blue-700"
          onClick={todoCreate}
        >
          Add
        </button>
      </div>
      {loading ? (
        <div className="text-center text-gray-600">Loading...</div>
      ) : error ? (
        <div className="text-center text-red-600">{error}</div>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo, i) => (
            <li
              key={todo._id || i}
              className="flex items-center justify-between p-3 bg-gray-100 rounded-md"
            >
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => todoStatus(todo._id)}
                  className="accent-red-500 mr-2"
                />
                <span
                  className={`${
                    todo.completed
                      ? "line-through text-gray-800 font-semibold"
                      : ""
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => todoDelete(todo._id)}
                className="text-red-500 hover:text-red-800 duration-300"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-center text-sm text-gray-700">
        {remainingTodo} todo{remainingTodo !== 1 && "s"} remaining
      </p>
      <button
        onClick={Logout}
        className="mt-5 px-4 bg-red-500 text-white rounded-md hover:bg-red-800 duration-500 mx-auto block"
      >
        Logout
      </button>
    </div>
    </div>
  );
};

export default Home;
