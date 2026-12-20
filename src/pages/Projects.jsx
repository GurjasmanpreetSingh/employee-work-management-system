
import { useMemo, useState } from "react";
import {
  Plus,
  FolderKanban,
  Search,
  Layers,
  CheckCircle2,
  Clock
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";

import { useProjects } from "../context/ProjectContext";

import "../styles/Projects.css";

const Projects = () => {

  const {
    projects,
    addProject,
    updateProject,
    deleteProject
  } = useProjects();

  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // PROJECT STATISTICS

  const activeProjects = projects.filter(
    (p) => p.status === "Active"
  ).length;

  const completedProjects = projects.filter(
    (p) => p.status === "Completed"
  ).length;

  const planningProjects = projects.filter(
    (p) => p.status === "Planning"
  ).length;

  // SEARCH AND FILTER

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {

      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || project.status === filter;

      return matchesSearch && matchesFilter;

    });
  }, [projects, search, filter]);

  // OPEN CREATE FORM

  const handleCreate = () => {
    setEditingProject(null);
    setShowForm(true);
  };

  // OPEN EDIT FORM

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  // SAVE PROJECT

  const handleSave = (data) => {

    if (editingProject) {
      updateProject(editingProject.id, data);
    } else {
      addProject(data);
    }

    setShowForm(false);
    setEditingProject(null);
  };

  // DELETE PROJECT

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {
      deleteProject(id);
    }
  };

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Topbar />

        <div className="projects-content">

          {/* PAGE HEADER */}

          <div className="projects-heading">

            <div>
              <h1>Projects</h1>
              <p>Manage and track all your workspace projects.</p>
            </div>

            <button
              className="create-project-button"
              onClick={handleCreate}
            >
              <Plus size={18} />
              Create Project
            </button>

          </div>

          {/* STATISTICS */}

          <div className="project-stats">

            <div className="project-stat-card">
              <FolderKanban size={22} />
              <div>
                <h2>{projects.length}</h2>
                <p>Total Projects</p>
              </div>
            </div>

            <div className="project-stat-card">
              <Layers size={22} />
              <div>
                <h2>{activeProjects}</h2>
                <p>Active Projects</p>
              </div>
            </div>

            <div className="project-stat-card">
              <CheckCircle2 size={22} />
              <div>
                <h2>{completedProjects}</h2>
                <p>Completed</p>
              </div>
            </div>

            <div className="project-stat-card">
              <Clock size={22} />
              <div>
                <h2>{planningProjects}</h2>
                <p>Planning</p>
              </div>
            </div>

          </div>

          {/* SEARCH AND FILTER */}

          <div className="project-toolbar">

            <div className="project-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="project-filter"
            >
              <option value="All">All Projects</option>
              <option value="Planning">Planning</option>
              <option value="Active">Active</option>
              <option value="On Hold">On Hold</option>
              <option value="Completed">Completed</option>
            </select>

          </div>

          {/* PROJECT CARDS */}

          <div className="projects-grid">

            {filteredProjects.length > 0 ? (

              filteredProjects.map((project) => (

                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />

              ))

            ) : (

              <div className="empty-projects">

                <FolderKanban size={42} />

                <h3>
                  {projects.length === 0
                    ? "No projects yet"
                    : "No matching projects"}
                </h3>

                <p>
                  {projects.length === 0
                    ? "Create your first project to get started."
                    : "Try another search term or status filter."}
                </p>

                {projects.length === 0 && (
                  <button
                    className="create-project-button"
                    onClick={handleCreate}
                  >
                    <Plus size={17} />
                    Create Your First Project
                  </button>
                )}

              </div>

            )}

          </div>

        </div>

      </main>

      {/* CREATE / EDIT MODAL */}

      {showForm && (
        <ProjectForm
          onClose={() => {
            setShowForm(false);
            setEditingProject(null);
          }}
          onSave={handleSave}
          editingProject={editingProject}
        />
      )}

    </div>
  );
};

export default Projects;
