import Task from "../models/Task.js";

// CREATE TASK
export const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        const task = await Task.create({
            title,
            description,
            user: req.user.id // 🔐 from token
        });

        res.json(task);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// GET TASKS
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
//update tasks
export const updateTask = async (req, res) => {
    try {
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id }, // 🔐 ownership check
            req.body,
            { new: true }
        );

        if (!task) {
            return res.status(404).json({ msg: "Task not found" });
        }

        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// DELETE TASK
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id // 🔐 ownership check
        });

        if (!task) {
            return res.status(404).json({ msg: "Task not found" });
        }

        res.json({ msg: "Task deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};