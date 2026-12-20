
import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  FolderKanban,
  ClipboardList,
  CalendarDays,
  Users,
  ChartNoAxesCombined,
  Settings,
  Workflow,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {

  // Load saved workspace name
  const [workspaceName, setWorkspaceName] = useState(() => {
    const savedWorkspace = JSON.parse(
      localStorage.getItem("ewms_workspace") || "null"
    );

    return savedWorkspace?.name || "Employee Work Management System";
  });

  // Listen for workspace name updates
  useEffect(() => {
    const updateWorkspaceName = () => {
      const savedWorkspace = JSON.parse(
        localStorage.getItem("ewms_workspace") || "null"
      );

      setWorkspaceName(
        savedWorkspace?.name || "Employee Work Management System"
      );
    };

    window.addEventListener("workspaceUpdated", updateWorkspaceName);

    return () => {
      window.removeEventListener("workspaceUpdated", updateWorkspaceName);
    };
  }, []);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Projects", icon: FolderKanban, path: "/projects" },
    { name: "Task Board", icon: ClipboardList, path: "/tasks" },
    { name: "Calendar", icon: CalendarDays, path: "/calendar" },
    { name: "Team Members", icon: Users, path: "/team" },
    { name: "Reports & Analytics", icon: ChartNoAxesCombined, path: "/reports" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <aside className="sidebar">

      {/* Sidebar Branding */}
      <div className="sidebar-brand">

        <div className="sidebar-logo">
          <Workflow size={38} strokeWidth={2.2} />
        </div>

        <div className="sidebar-brand-text">
          <h2>EWMS</h2>
          <p>{workspaceName}</p>
        </div>

      </div>

      <p className="menu-heading">WORKSPACE</p>

      {/* Sidebar Navigation */}
      <nav className="sidebar-menu">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-bottom">
        <p>EWMS v1.0</p>
        <span>Manage work smarter.</span>
      </div>

    </aside>
  );
};

export default Sidebar;
