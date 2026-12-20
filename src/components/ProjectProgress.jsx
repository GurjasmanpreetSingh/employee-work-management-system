import { useProjects } from "../context/ProjectContext";
import { useTasks } from "../context/useTasks";


const ProjectProgress = () => {
  const { projects } = useProjects();
  const { tasks } = useTasks();

  const projectColors = [
    "#8b7cf6",
    "#38bdf8",
    "#fbbf24",
    "#34d399"
  ];

  return (
    <div className="dashboard-panel">
      <div className="panel-header">
        <div>
          <h3>Project Progress</h3>
          <p>Track your ongoing projects</p>
        </div>

        <span className="panel-label">All Projects</span>
      </div>

      <div className="project-list">
        {projects.length === 0 ? (
          <p>No projects created yet.</p>
        ) : (
          projects.map((project, index) => {
            const projectTasks = tasks.filter(
              (task) => task.projectId === project.id
            );

            const completedTasks = projectTasks.filter(
              (task) => task.status === "done"
            ).length;

            const progress =
              projectTasks.length === 0
                ? 0
                : Math.round(
                    (completedTasks / projectTasks.length) * 100
                  );

            const color = projectColors[
              index % projectColors.length
            ];

            return (
              <div className="project-item" key={project.id}>
                <div className="project-info">
                  <div>
                    <h4>{project.name}</h4>
                    <p>
                      {completedTasks} of {projectTasks.length} tasks completed
                    </p>
                  </div>

                  <strong>{progress}%</strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${progress}%`,
                      background: color
                    }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProjectProgress;

