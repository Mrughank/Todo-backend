const Todo = require('../Model/model');

// 🔹 POST
const Todopost = (req, res) => {
  if (!req.body.taskname) {
    return res.status(400).send({ msg: "Taskname required" });
  }

  let newTodo = new Todo(req.body);

  newTodo.save()
    .then((result) => {
      res.status(200).send({
        msg: "Todo Post is Successfully",
        data: result,
      });
    })
    .catch((err) => {
      res.status(500).send({
        msg: "Todo Post Error",
        err: err,
      });
    });
};

// 🔹 GET
const Todoget = (req, res) => {
  Todo.find()
    .then((result) => {
      res.status(200).send({
        msg: "Todo Get is Successfully",
        data: result,
      });
    })
    .catch((err) => {
      res.status(500).send({
        msg: "Todo Get Error",
        err: err,
      });
    });
};

// 🔹 UPDATE (FINAL)
const Todoupdate = (req, res) => {
  Todo.findByIdAndUpdate(
    req.query.id,
    req.body,
    { new: true }
  )
    .then((result) => {
      res.status(200).send({
        success: true,
        msg: "Todo updated successfully",
        data: result,
      });
    })
    .catch((err) => {
      res.status(500).send({
        success: false,
        msg: "Error updating todo",
        error: err.message,
      });
    });
};

// 🔹 DELETE
const Tododelete = (req, res) => {
  Todo.deleteOne({ _id: req.query.id })
    .then((result) => {
      res.status(200).send({
        success: true,
        msg: "Todo deleted successfully",
        data: result,
      });
    })
    .catch((err) => {
      res.status(500).send({
        success: false,
        msg: "Error deleting todo",
        error: err.message,
      });
    });
};

module.exports = {
  Todopost,
  Todoget,
  Todoupdate,
  Tododelete
};