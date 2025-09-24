// model/Todo.js
const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  taskname: String,
  description: String,
});

module.exports = mongoose.model("Todo", TodoSchema);
