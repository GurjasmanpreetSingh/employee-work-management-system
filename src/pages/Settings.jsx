
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

import {
  User,
  Building2,
  Palette,
  Shield,
  ArrowLeft,
  Save
} from "lucide-react";

import "../styles/Settings.css";



const Settings = () => {
  const navigate = useNavigate();
   const { theme, toggleTheme } = useTheme();
  const { user, updateProfile } = useAuth();

  const [profile, setProfile] = useState({
    name: "",
    email: ""
  });

  const [workspace, setWorkspace] = useState(() => {
  return JSON.parse(
    localStorage.getItem("ewms_workspace")
  ) || {
    name: "Employee Work Management System",
    description: "Manage work smarter."
  };
});

  const [message, setMessage] = useState("");

  // Load logged-in user's details
  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || "",
        email: user.email || ""
      });
    }
  }, [user]);

  // Profile input changes
  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // Workspace input changes
  const handleWorkspaceChange = (e) => {
    setWorkspace({
      ...workspace,
      [e.target.name]: e.target.value
    });
  };

  // Save Profile
  const handleProfileSave = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      setMessage("Please fill in all profile fields.");
      return;
    }

    const result = updateProfile(
      profile.name,
      profile.email
    );

    setMessage(result.message);
  };

  // Save Workspace
 const handleWorkspaceSave = () => {
  localStorage.setItem(
    "ewms_workspace",
    JSON.stringify(workspace)
  );

  // Notify Sidebar about workspace name change
  window.dispatchEvent(new Event("workspaceUpdated"));

  setMessage("Workspace settings saved successfully!");
};
  return (
    <div className="settings-page">

      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and workspace preferences.</p>
        </div>
        {message && (
  <div className="settings-message" role="status">
    {message}
  </div>
)}

        <button
          className="settings-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>
      </div>

      {/* Profile Settings */}
      <div className="settings-section">

        <div className="settings-section-heading">
          <User size={21} />
          <div>
            <h2>Profile Settings</h2>
            <p>Update your personal information.</p>
          </div>
        </div>

        <div className="settings-form">
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            placeholder="Enter your full name"
          />

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            placeholder="Enter your email"
          />

          <button
            className="settings-save-button"
            onClick={handleProfileSave}
          >
            <Save size={17} />
            Update Profile
          </button>
        </div>

      </div>

      {/* Workspace Settings */}
      <div className="settings-section">

        <div className="settings-section-heading">
          <Building2 size={21} />
          <div>
            <h2>Workspace Settings</h2>
            <p>Manage your workspace information.</p>
          </div>
        </div>

        <div className="settings-form">
          <label>Workspace Name</label>

          <input
            type="text"
            name="name"
            value={workspace.name}
            onChange={handleWorkspaceChange}
          />

          <label>Description</label>

          <textarea
            name="description"
            value={workspace.description}
            onChange={handleWorkspaceChange}
            rows="3"
          />

          <button
            className="settings-save-button"
            onClick={handleWorkspaceSave}
          >
            <Save size={17} />
            Save Workspace
          </button>
        </div>

      </div>

      {/* Appearance */}
      
<section className="settings-section">
  <div className="settings-section-heading">
    <Palette size={20} />
    <div>
      <h3>Appearance</h3>
      <p>Customize how EWMS looks on your device.</p>
    </div>
  </div>

  <div className="settings-info">
    <div>
      <h4>{theme === "dark" ? "Dark Mode" : "Light Mode"}</h4>
      <p>
        {theme === "dark"
          ? "Dark theme is currently enabled."
          : "Light theme is currently enabled."}
      </p>
    </div>

    <button
      type="button"
      className="settings-save-button"
      onClick={toggleTheme}
    >
      Switch to {theme === "dark" ? "Light" : "Dark"} Mode
    </button>
  </div>
</section>


      {/* Account Security */}
      <div className="settings-section">

        <div className="settings-section-heading">
          <Shield size={21} />
          <div>
            <h2>Account Security</h2>
            <p>Manage your account security preferences.</p>
          </div>
        </div>

        <div className="settings-info">
          Your account is protected by the EWMS login system.
        </div>

      </div>

     

    </div>
  );
};

export default Settings;
