const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  taskname: String,
  description: String,
  completed: { type: Boolean, default: false }, // ✅ ADD
  dueDate: String // ✅ ADD
});

module.exports = mongoose.model("Todo", TodoSchema);