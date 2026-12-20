
import {
  FolderKanban,
  ListTodo,
  CheckCircle2,
  Clock
} from "lucide-react";

import { useProjects } from "../context/ProjectContext";
import { useTasks } from "../context/useTasks";


import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import ProjectProgress from "../components/ProjectProgress";
import RecentActivity from "../components/RecentActivity";
import UpcomingTasks from "../components/UpcomingTasks";

import "../styles/Dashboard.css";

const Dashboard = () => {
  // Get data from Context
  const { projects } = useProjects();
  const { tasks } = useTasks();


  // Calculate statistics
  const totalProjects = projects.length;
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "done"
  ).length;

  

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="dashboard-main">

        <Topbar />

        <div className="dashboard-content">

          {/* Welcome Section */}

          <div className="welcome-section">
            <div>
              <h1>Dashboard Overview</h1>
              <p>
                Here's what's happening with your workspace today.
              </p>
            </div>

          
          </div>

          {/* Statistics Cards */}

          <div className="stats-grid">

            <StatCard
              title="Total Projects"
              value={totalProjects}
              icon={FolderKanban}
              color="#a78bfa"
              description="Across your workspace"
            />

            <StatCard
              title="Total Tasks"
              value={totalTasks}
              icon={ListTodo}
              color="#38bdf8"
              description="All assigned tasks"
            />

            <StatCard
              title="Completed Tasks"
              value={completedTasks}
              icon={CheckCircle2}
              color="#34d399"
              description="Successfully completed"
            />

            <StatCard
              title="Pending Tasks"
              value={pendingTasks}
              icon={Clock}
              color="#fbbf24"
              description="Tasks remaining"
            />

          </div>

          {/* Project Progress */}

          <div className="dashboard-grid">
            <ProjectProgress />
            <RecentActivity />
          </div>

          {/* Upcoming Deadlines */}

          <div className="dashboard-bottom">
            <UpcomingTasks />
          </div>

        </div>

      </main>

    </div>
  );
};

export default Dashboard;
