
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { useNotifications } from "./NotificationContext";

const ProjectContext = createContext();

const getProjectName = (project) => {
  return project.name || project.title || "Untitled Project";
};

export const ProjectProvider = ({ children }) => {

  const [projects, setProjects] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("taskflow_projects") || "[]"
      );
    } catch {
      return [];
    }
  });

  const { addNotification } = useNotifications();

  useEffect(() => {
    localStorage.setItem(
      "taskflow_projects",
      JSON.stringify(projects)
    );
  }, [projects]);

  // CREATE PROJECT

  const addProject = (project) => {
    const newProject = {
      id: crypto.randomUUID(),
      ...project,
      progress: Number(project.progress),
      createdAt: new Date().toISOString()
    };

    setProjects((prev) => [...prev, newProject]);

    addNotification(
      "New Project Created",
      `"${getProjectName(newProject)}" was created successfully.`,
      "success"
    );
  };

  // UPDATE PROJECT

  const updateProject = (id, updatedData) => {
    const existingProject = projects.find(
      (project) => project.id === id
    );

    if (!existingProject) return;

    const updatedProject = {
      ...existingProject,
      ...updatedData,
      progress:
        updatedData.progress !== undefined
          ? Number(updatedData.progress)
          : existingProject.progress
    };

    setProjects((prev) =>
      prev.map((project) =>
        project.id === id ? updatedProject : project
      )
    );

    addNotification(
      "Project Updated",
      `"${getProjectName(updatedProject)}" details were updated successfully.`,
      "info"
    );
  };

  // DELETE PROJECT

  const deleteProject = (id) => {
    const projectToDelete = projects.find(
      (project) => project.id === id
    );

    if (!projectToDelete) return;

    setProjects((prev) =>
      prev.filter((project) => project.id !== id)
    );

    addNotification(
      "Project Deleted",
      `"${getProjectName(projectToDelete)}" was deleted.`,
      "warning"
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        updateProject,
        deleteProject
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => useContext(ProjectContext);
