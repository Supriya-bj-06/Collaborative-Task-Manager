const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  in_progress: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800'
};

const TaskCard = ({ task, onUpdateStatus, onEdit, onDelete, draggable }) => (
  <div
    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded p-3 shadow-sm"
    draggable={draggable}
    onDragStart={(e) => {
      e.dataTransfer.setData('taskId', task._id);
    }}
  >
    <div className="flex justify-between items-start">
      <h3 className="font-semibold">{task.title}</h3>
      <span className={`text-xs px-2 py-1 rounded ${statusColors[task.status]}`}>{task.status}</span>
    </div>
    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{task.description}</p>
    <div className="text-xs text-gray-500 mt-2">
      Assigned to: {task.assignedTo?.name || 'N/A'} | Created by: {task.createdBy?.name || 'N/A'}
    </div>
    <div className="flex gap-2 mt-3 text-sm">
      {onUpdateStatus && (
        <>
          <button
            className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600"
            onClick={() => onUpdateStatus(task._id, 'in_progress')}
            type="button"
          >
            In Progress
          </button>
          <button
            className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600"
            onClick={() => onUpdateStatus(task._id, 'completed')}
            type="button"
          >
            Complete
          </button>
        </>
      )}
      {onEdit && (
        <button
          className="px-2 py-1 rounded border border-gray-300 dark:border-gray-600"
          onClick={() => onEdit(task)}
          type="button"
        >
          Edit
        </button>
      )}
      {onDelete && (
        <button className="px-2 py-1 rounded bg-red-500 text-white" onClick={() => onDelete(task._id)} type="button">
          Delete
        </button>
      )}
    </div>
  </div>
);

export default TaskCard;

