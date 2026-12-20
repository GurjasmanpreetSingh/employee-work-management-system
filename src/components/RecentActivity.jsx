
import { CheckCircle2, PlusCircle } from "lucide-react";
import { useTasks } from "../context/useTasks";
import { useProjects } from "../context/ProjectContext";

const RecentActivity = () => {
  const { tasks } = useTasks();
  const { projects } = useProjects();

  const activities = [
    ...tasks.map((task) => ({
      id: `task-${task.id}`,
      title:
        task.status === "done"
          ? "Task completed"
          : "Task created",
      detail: task.title,
      date: task.createdAt,
      icon:
        task.status === "done"
          ? CheckCircle2
          : PlusCircle,
      color:
        task.status === "done"
          ? "#34d399"
          : "#38bdf8"
    })),

    ...projects.map((project) => ({
      id: `project-${project.id}`,
      title: "Project created",
      detail: project.name,
      date: project.createdAt,
      icon: PlusCircle,
      color: "#8b7cf6"
    }))
  ];

  const recentActivities = activities
    .filter((activity) => activity.date)
    .sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    )
    .slice(0, 5);

  const formatTime = (date) => {
    const activityDate = new Date(date);
    const now = new Date();

    const difference = Math.floor(
      (now - activityDate) / 60000
    );

    if (difference < 1) return "Just now";
    if (difference < 60) return `${difference} minutes ago`;

    const hours = Math.floor(difference / 60);

    if (hours < 24) return `${hours} hours ago`;

    const days = Math.floor(hours / 24);

    return `${days} days ago`;
  };

  return (
    <div className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h3>Recent Activity</h3>
          <p>Latest workspace updates</p>
        </div>
      </div>

      <div className="activity-list">
        {recentActivities.length === 0 ? (
          <p>No recent activity yet.</p>
        ) : (
          recentActivities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                className="activity-item"
                key={activity.id}
              >
                <div
                  className="activity-icon"
                  style={{ color: activity.color }}
                >
                  <Icon size={19} />
                </div>

                <div className="activity-details">
                  <h4>{activity.title}</h4>
                  <p>{activity.detail}</p>
                </div>

                <span className="activity-time">
                  {formatTime(activity.date)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentActivity;
