
import { X, CalendarDays, FolderKanban, Flag, Clock } from "lucide-react";
import { useProjects } from "../context/ProjectContext";

const TaskDetails = ({ task, onClose }) => {
  const { projects } = useProjects();

  const project = projects.find(
    (project) => project.id === task.projectId
  );

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const statusLabels = {
    todo: "To Do",
    "in-progress": "In Progress",
    "in-review": "In Review",
    done: "Completed"
  };

  return (
    <div className="task-details-overlay" onClick={onClose}>

      <div
        className="task-details-modal"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="task-details-header">
          <h2>Task Details</h2>

          <button onClick={onClose} type="button">
            <X size={20} />
          </button>
        </div>

        {/* TITLE */}
        <div className="task-details-content">

          <h3>{task.title}</h3>

          <p className="task-details-description">
            {task.description || "No description provided."}
          </p>

          {/* PRIORITY */}
          <div className="task-details-row">
            <div className="task-details-label">
              <Flag size={17} />
              <span>Priority</span>
            </div>

            <span className={`priority ${task.priority?.toLowerCase()}`}>
              {task.priority || "Not specified"}
            </span>
          </div>

          {/* STATUS */}
          <div className="task-details-row">
            <div className="task-details-label">
              <Clock size={17} />
              <span>Status</span>
            </div>

            <strong>
              {statusLabels[task.status] || task.status}
            </strong>
          </div>

          {/* DUE DATE */}
          <div className="task-details-row">
            <div className="task-details-label">
              <CalendarDays size={17} />
              <span>Due Date</span>
            </div>

            <strong>{formatDate(task.dueDate)}</strong>
          </div>

          {/* PROJECT */}
          <div className="task-details-row">
            <div className="task-details-label">
              <FolderKanban size={17} />
              <span>Project</span>
            </div>

            <strong>{project?.name || "No Project"}</strong>
          </div>

          {/* CREATED DATE */}
          <div className="task-details-row">
            <div className="task-details-label">
              <CalendarDays size={17} />
              <span>Created On</span>
            </div>

            <strong>{formatDate(task.createdAt)}</strong>
          </div>

        </div>

        {/* FOOTER */}
        <div className="task-details-footer">
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default TaskDetails;
