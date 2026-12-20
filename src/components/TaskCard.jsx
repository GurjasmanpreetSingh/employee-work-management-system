
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import {
  CalendarDays,
  Trash2,
  Pencil,
  GripVertical,
  Eye,
  AlertCircle
} from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete, onView }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: task.id
  });

  // CHECK WHETHER TASK IS OVERDUE
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`)
    : null;

  const isOverdue =
    dueDate &&
    dueDate < today &&
    task.status !== "done";

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task-card"
    >
      <div className="task-card-top">

        <span className={`priority ${task.priority?.toLowerCase()}`}>
          {task.priority}
        </span>

        <div className="task-actions">

          <button
            type="button"
            title="View Details"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onView(task)}
          >
            <Eye size={15} />
          </button>

          <button
            type="button"
            title="Edit Task"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onEdit(task)}
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            title="Delete Task"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => onDelete(task.id)}
          >
            <Trash2 size={15} />
          </button>

        </div>
      </div>

      <h4>{task.title}</h4>

      <p>{task.description}</p>

      {task.dueDate && (
        <div className={`task-due-date ${isOverdue ? "overdue" : ""}`}>
          <CalendarDays size={14} />
          <span>{task.dueDate}</span>

          {isOverdue && (
            <span className="overdue-badge">
              <AlertCircle size={12} />
              Overdue
            </span>
          )}
        </div>
      )}

      <div
        className="task-drag-handle"
        {...attributes}
        {...listeners}
      >
        <GripVertical size={16} />
        <span>Drag task</span>
      </div>

    </div>
  );
};

export default TaskCard;
