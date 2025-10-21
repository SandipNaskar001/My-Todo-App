const Todo = require("../model/todoSchema");

const createTodo = async (req, res) => {
  console.log("Received body:", req.body);
  console.log("Authenticated user:", req.user); 

 
  const todo = new Todo({
    text: req.body.text,
    completed: req.body.completed,
    user: req.user._id, 
  });

  try {
    const newtodo = await todo.save();
    res.status(200).json({
      message: "todo created",
      newtodo,
    });
  } catch (err) {
    console.error(" Error creating todo:", err.message);
    res.status(400).json({
      message: "something error",
      err,
    });
  }
};

const getTodo = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }); 
    res.status(200).json({
      message: "todo successfully fetched",
      todos,
    });
  } catch (error) {
    res.status(400).json({
      message: "todo unsuccessful",
    });
  }
};

const upDateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({
      message: "todo successfully updated",
      todo,
    });
  } catch (error) {
    res.status(400).json({
      message: "update unsuccessful",
    });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(400).json({
        message: "not found",
      });
    }
    res.status(200).json({
      message: "todo deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "delete unsuccessful",
    });
  }
};

module.exports = { createTodo, getTodo, upDateTodo, deleteTodo };
