import ActivityLog from '../models/ActivityLog.js';
import Task from '../models/Task.js';

export const getLogs = async (req, res) => {
  const { taskId, page = 1, limit = 10 } = req.query;
  const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);

  const filter = {};
  if (taskId) filter.task = taskId;

  try {
    // Users can only see logs for their tasks; managers see their created tasks' logs
    if (req.user.role !== 'manager') {
      const tasks = await Task.find({ assignedTo: req.user._id }).select('_id');
      filter.task = { $in: tasks.map((t) => t._id) };
    }

    const [logs, total] = await Promise.all([
      ActivityLog.find(filter)
        .populate('user', 'name email role')
        .populate('task', 'title')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit, 10)),
      ActivityLog.countDocuments(filter)
    ]);

    res.json({ data: logs, pagination: { total, page: parseInt(page, 10), limit: parseInt(limit, 10) } });
  } catch (err) {
    res.status(500).json({ message: 'Unable to fetch logs' });
  }
};

