import { useState } from "react";

const priorityBadge = {
  low: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  medium: "bg-amber-100 text-amber-700 border border-amber-200",
  high: "bg-rose-100 text-rose-700 border border-rose-200",
};

const dueDateColor = (state) => {
  if (state === "OVERDUE") return "text-rose-600 font-semibold";
  if (state === "DUE_TODAY") return "text-amber-600 font-semibold";
  return "text-gray-500";
};

const TaskCard = ({ task, onEdit, onDelete, onToggle }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      await onToggle();
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="bg-slate-200 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 p-5 border border-gray-100 hover:border-purple-200">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.status === "completed"}
          onChange={handleToggle}
          disabled={isUpdating}
          className="mt-1.5 w-5 h-5 accent-purple-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        />

        <div className="flex-1">
          <h3
            className={`font-semibold text-base ${
              task.status === "completed"
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${priorityBadge[task.priority] || "bg-gray-100 text-gray-700"}`}>
                {task.priority?.charAt(0).toUpperCase() + task.priority?.slice(1)}
              </span>
              <span className={`text-xs font-medium ${dueDateColor(task.scheduler_state)}`}>
                {task.scheduler_state?.replace("_", " ")}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onEdit}
                disabled={isUpdating}
                className="text-sm font-medium text-purple-600 hover:text-purple-700 hover:bg-purple-50 px-3 py-1 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Edit
              </button>
              <button
                onClick={onDelete}
                disabled={isUpdating}
                className="text-sm font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-3 py-1 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
