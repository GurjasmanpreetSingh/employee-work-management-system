
import { useDroppable } from "@dnd-kit/core";

const TaskColumn = ({ title, status, tasks, children }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: status
  });

  return (
    <div
      ref={setNodeRef}
      className={`task-column ${isOver ? "drag-over" : ""}`}
    >
      <div className="column-header">
        <h3>{title}</h3>
        <span>{tasks.length}</span>
      </div>

      <div className="task-list">
        {children}
      </div>
    </div>
  );
};

export default TaskColumn;
