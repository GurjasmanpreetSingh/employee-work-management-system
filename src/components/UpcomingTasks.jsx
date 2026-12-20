
import { CalendarClock } from "lucide-react";
import { useTasks } from "../context/useTasks";
import { useProjects } from "../context/ProjectContext";

const UpcomingTasks = () => {
  const { tasks } = useTasks();
  const { projects } = useProjects();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingTasks = tasks
    .filter((task) => {
      if (!task.dueDate || task.status === "done") {
        return false;
      }

      const dueDate = new Date(`${task.dueDate}T00:00:00`);

      return dueDate >= today;
    })
    .sort(
      (a, b) =>
        new Date(`${a.dueDate}T00:00:00`) -
        new Date(`${b.dueDate}T00:00:00`)
    )
    .slice(0, 5);

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short"
      }
    );
  };

  return (
    <div className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h3>Upcoming Deadlines</h3>
          <p>Tasks that need your attention</p>
        </div>
      </div>

      <div className="upcoming-list">
        {upcomingTasks.length === 0 ? (
          <p>No upcoming tasks. You're all caught up!</p>
        ) : (
          upcomingTasks.map((task) => {
            const project = projects.find(
              (project) => project.id === task.projectId
            );

            return (
              <div className="upcoming-item" key={task.id}>
                <div className="task-calendar-icon">
                  <CalendarClock size={20} />
                </div>

                <div className="upcoming-details">
                  <h4>{task.title}</h4>
                  <p>{project?.name || "No Project"}</p>
                </div>

                <div className="upcoming-meta">
                  <span
                    className={`priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>

                  <p>{formatDate(task.dueDate)}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default UpcomingTasks;
