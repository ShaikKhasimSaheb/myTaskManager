import Task from "../models/taskmodel.js";

//create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate, completed } = req.body;

    const task = new Task({
      title,
      description,
      priority,
      dueDate,
      completed: completed === "Yes" || completed === true,
    });

    const saved = await task.save();

    // 🔥 REALTIME EMIT
    const io = req.app.get("io");
    io.emit("taskAdded", saved);

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//Get all Task for Logged - in user

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // ✅ no filter

    // const tasks = (await Task.find({owner:req.user.id})).sort({createdAt:-1});
    res.json({ success: true, tasks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//Get single Task by ID(Must belong to that user)
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    // const task = await Task.findOne({_id:req.params.id, owner:req.user.id});
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    res.json({ success: true, task });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//update a Task
export const updateTask = async (req, res) => {
  try {
    const data = { ...req.body };

    if (data.completed !== undefined) {
      data.completed = data.completed === "Yes" || data.completed === true;
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }

    // 🔥 REALTIME EMIT
    const io = req.app.get("io");
    io.emit("taskUpdated", updated);

    res.json({ success: true, task: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

//delete a Task
export const deleteTask = async (req, res) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }

    // 🔥 REALTIME EMIT
    const io = req.app.get("io");
    io.emit("taskDeleted", req.params.id);

    res.json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
