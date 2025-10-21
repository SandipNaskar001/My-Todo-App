const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    required: true,
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required: true,
  }
});

const Todo = mongoose.model("Todo", schema);
module.exports= Todo;
