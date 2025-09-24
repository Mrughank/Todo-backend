const Todo = require('../Model/model');

const Todopost = (req, res) => {
  try {
    console.log(req.body);
    let newTodo = new Todo(req.body);

    newTodo
      .save()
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
  } catch (err) {
    res.status(500).send({
      msg: "Todo Post Error",
      err: err,
    });
  }
};




const Todoget = (req, res) => {
  try {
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
  } catch (err) {
    res.status(500).send({
      msg: "Todo Get Error",
      err: err,
    });
  }
};


// 🔹 Update Todo
const Todoupdate = (req, res) => {
  try {
    console.log("Update Body:", req.body);

    // req.query.id → frontend થી આવે છે (example: /Todoupdate?id=123)
    Todo.updateOne({ _id: req.query.id }, req.body)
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
  } catch (err) {
    console.error("Unexpected Error:", err);

    res.status(500).send({
      success: false,
      msg: "Unexpected error while updating todo",
      error: err.message,
    });
  }
};

// 🔹 Delete Todo
const Tododelete = (req, res) => {
  try {
    console.log("Delete Query:", req.query);

    // req.query.id → frontend થી આવે છે (example: /Tododelete?id=123)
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
  } catch (err) {
    console.error("Unexpected Error:", err);

    res.status(500).send({
      success: false,
      msg: "Unexpected error while deleting todo",
      error: err.message,
    });
  }
};



module.exports = {
    Todopost,
    Todoget,
    Todoupdate,
    Tododelete
}