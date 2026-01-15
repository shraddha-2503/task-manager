const express = require("express");
const Task = require("../models/Task");
const router = express.Router();


router.post("/add", async (req, res) => {
  try {
    const { title, category, dueDate } = req.body;

    const task = new Task({
      title,
      category,
      dueDate,
    });

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/all", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});


router.delete("/delete/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.send("Task deleted");
});


router.put("/update/:id", async (req, res) => {
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedTask);
});

module.exports = router;
