
import {
  CalendarDays,
  MoreVertical,
  Pencil,
  Trash2
} from "lucide-react";

const ProjectCard = ({ project, onEdit, onDelete }) => {

  return (
    <div className="project-card">

      <div className="project-card-header">

        <div className="project-category">
          {project.category}
        </div>

        <div className="project-actions">
          <button
            type="button"
            onClick={() => onEdit(project)}
            title="Edit project"
            aria-label="Edit project"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(project.id)}
            title="Delete project"
            aria-label="Delete project"
            className="delete-action"
          >
            <Trash2 size={16} />
          </button>
        </div>

      </div>

      <h3>{project.name}</h3>

      <p className="project-description">
        {project.description || "No description provided."}
      </p>

      <div className="project-card-meta">

        <span className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
          {project.status}
        </span>

        <span className="project-deadline">
          <CalendarDays size={14} />
          {project.dueDate
            ? new Date(`${project.dueDate}T00:00:00`).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
              })
            : "No deadline"}
        </span>

      </div>

      <div className="project-card-progress">

        <div className="progress-info">
          <span>Project Progress</span>
          <strong>{project.progress}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${project.progress}%`,
              background: "#8b7cf6"
            }}
          ></div>
        </div>

      </div>

    </div>
  );
};

export default ProjectCard;
