import mongoose from 'mongoose';
import Task from '../models/Task.js';
import ActivityLog from '../models/ActivityLog.js';
import User from '../models/User.js';

const emitTaskUpdate = (io, task, type) => {
  if (!io || !task) return;
  io.to(`user:${task.assignedTo}`).emit('tasks:update', { type, task });
  io.emit('tasks:broadcast', { type, task }); // fallback for dashboards
};

export const createTask = async (req, res) => {
  const { title, description, assignedTo, dueDate } = req.body;
  if (!title || !assignedTo) {
    return res.status(400).json({ message: 'Title and assignee are required' });
  }

  if (!mongoose.Types.ObjectId.isValid(assignedTo)) {
    return res.status(400).json({ message: 'Invalid assignee' });
  }

  try {
    const assigneeExists = await User.findById(assignedTo);
    if (!assigneeExists) {
      return res.status(400).json({ message: 'Assignee not found' });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo,
      createdBy: req.user._id,
      dueDate
    });

    await ActivityLog.create({
      action: 'Task created',
      task: task._id,
      user: req.user._id,
      metadata: { assignedTo }
    });

    emitTaskUpdate(req.io, task, 'created');
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: 'Unable to create task' });
  }
};

export const getTasks = async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const filter =
    req.user.role === 'manager' ? { createdBy: req.user._id } : { assignedTo: req.user._id };

  try {
    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .populate('assignedTo', 'name email role')
        .populate('createdBy', 'name email role')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Task.countDocuments(filter)
    ]);
    res.json({
      data: tasks,
      pagination: { total, page, pages: Math.ceil(total / limit), limit }
    });
  } catch (err) {
    res.status(500).json({ message: 'Unable to fetch tasks' });
  }
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'manager') {
      // Users can only update status of tasks assigned to them
      if (String(task.assignedTo) !== String(req.user._id)) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      const allowedFields = ['status'];
      Object.keys(updates).forEach((key) => {
        if (!allowedFields.includes(key)) delete updates[key];
      });
    }

    Object.assign(task, updates);
    await task.save();

    await ActivityLog.create({
      action: 'Task updated',
      task: task._id,
      user: req.user._id,
      metadata: updates
    });

    emitTaskUpdate(req.io, task, 'updated');
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Unable to update task' });
  }
};

export const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    if (req.user.role !== 'manager') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await task.deleteOne();
    await ActivityLog.create({
      action: 'Task deleted',
      task: id,
      user: req.user._id
    });

    emitTaskUpdate(req.io, task, 'deleted');
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Unable to delete task' });
  }
};

