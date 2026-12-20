
import { useState } from "react";
import { Search, Bell, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationContext";
import { useNavigate } from "react-router-dom";
import NotificationDropdown from "./NotificationDropdown";

const Topbar = () => {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();

  const [showNotifications, setShowNotifications] = useState(false);

  const navigate = useNavigate();

  const initials = user?.name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search anything..."
          aria-label="Search"
        />
      </div>

      <div className="topbar-right">
        <div className="notification-wrapper">
          <button
            type="button"
            className="notification-button"
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={showNotifications}
            title="Notifications"
            onClick={() =>
              setShowNotifications((previous) => !previous)
            }
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="notification-dot">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <NotificationDropdown
              onClose={() => setShowNotifications(false)}
            />
          )}
        </div>

        <div className="user-profile">
          <div className="avatar">
            {initials || "U"}
          </div>

          <div className="user-info">
            <h4>{user?.name}</h4>
            <p>Workspace Member</p>
          </div>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
