
import { useTasks } from "../context/useTasks";
import { useProjects } from "../context/ProjectContext";
import { useTeamMembers } from "../context/TeamMemberContext";

import {
  ClipboardList,
  CheckCircle,
  Clock,
  AlertCircle,
  Users,
  FolderKanban,
  ArrowLeft
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import "../styles/Reports.css";

const Reports = () => {
  const { tasks } = useTasks();
  const { projects } = useProjects();
  const { teamMembers } = useTeamMembers();

  const navigate = useNavigate();

  // Task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const inReviewTasks = tasks.filter(
    (task) => task.status === "in-review"
  ).length;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.status === "done") return false;

    const dueDate = new Date(`${task.dueDate}T00:00:00`);

    return dueDate < today;
  }).length;

  // Task status chart
  const taskStatusData = [
    { name: "To Do", value: pendingTasks },
    { name: "In Progress", value: inProgressTasks },
    { name: "In Review", value: inReviewTasks },
    { name: "Completed", value: completedTasks }
  ];

  const statusColors = [
    "#64748b",
    "#8b5cf6",
    "#f59e0b",
    "#22c55e"
  ];

  // Priority chart
  const priorityData = [
    {
      name: "High",
      tasks: tasks.filter((task) => task.priority === "High").length
    },
    {
      name: "Medium",
      tasks: tasks.filter((task) => task.priority === "Medium").length
    },
    {
      name: "Low",
      tasks: tasks.filter((task) => task.priority === "Low").length
    }
  ];

  // Project statistics
  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const activeProjects = projects.filter(
    (project) => project.status === "Active"
  ).length;

  // Employee roles
  const employeeRoles = Object.entries(
    teamMembers.reduce((acc, member) => {
      acc[member.role] = (acc[member.role] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const stats = [
    {
      title: "Total Employees",
      value: teamMembers.length,
      icon: Users
    },
    {
      title: "Total Projects",
      value: projects.length,
      icon: FolderKanban
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ClipboardList
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: CheckCircle
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: Clock
    },
    {
      title: "Overdue Tasks",
      value: overdueTasks,
      icon: AlertCircle
    }
  ];

  return (
    <div className="reports-page">

      {/* Header */}
      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Track employee productivity and workspace performance.</p>
        </div>

        <button
          className="reports-back-button"
          onClick={() => navigate("/dashboard")}
          type="button"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>
      </div>

      {/* Statistics */}
      <div className="reports-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="reports-stat-card" key={stat.title}>
              <div className="reports-stat-icon">
                <Icon size={22} />
              </div>

              <div>
                <h3>{stat.value}</h3>
                <p>{stat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="reports-charts-grid">

        {/* Task Status */}
        <div className="reports-chart-card">
          <h2>Task Status Distribution</h2>

          {totalTasks === 0 ? (
            <p className="reports-empty">No task data available yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {taskStatusData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={statusColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Task Priority */}
        <div className="reports-chart-card">
          <h2>Tasks by Priority</h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#29374d" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis allowDecimals={false} stroke="#94a3b8" />
              <Tooltip />
              <Bar
                dataKey="tasks"
                fill="#958aff"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Project and Employee Overview */}
      <div className="reports-charts-grid">

        <div className="reports-chart-card">
          <h2>Project Overview</h2>

          <div className="reports-project-stats">
            <div>
              <span>Active Projects</span>
              <strong>{activeProjects}</strong>
            </div>

            <div>
              <span>Completed Projects</span>
              <strong>{completedProjects}</strong>
            </div>
          </div>
        </div>

        <div className="reports-chart-card">
          <h2>Employee Role Distribution</h2>

          {employeeRoles.length === 0 ? (
            <p className="reports-empty">No employee data available yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={employeeRoles}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {employeeRoles.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={[
                        "#958aff",
                        "#38bdf8",
                        "#34d399",
                        "#f59e0b",
                        "#fb7185",
                        "#a78bfa"
                      ][index % 6]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

      </div>

    </div>
  );
};

export default Reports;
