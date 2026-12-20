
import { useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  X,
  Info,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

import { useNotifications } from "../context/NotificationContext";

const NotificationDropdown = ({ onClose }) => {
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
  } = useNotifications();

  const [filter, setFilter] = useState("all");

  const filteredNotifications = notifications.filter((item) => {
    if (filter === "unread") return !item.read;
    return true;
  });

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle size={18} />;
      case "warning":
        return <AlertTriangle size={18} />;
      default:
        return <Info size={18} />;
    }
  };

  const formatDate = (date) => {
    const notificationDate = new Date(date);

    if (Number.isNaN(notificationDate.getTime())) {
      return "";
    }

    return notificationDate.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="notification-dropdown">
      <div className="notification-header">
        <div>
          <h3>Notifications</h3>
          <p>{unreadCount} unread messages</p>
        </div>

        <button
          className="notification-close"
          onClick={onClose}
          aria-label="Close notifications"
        >
          <X size={18} />
        </button>
      </div>

      <div className="notification-actions">
        <div className="notification-filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "unread" ? "active" : ""}
            onClick={() => setFilter("unread")}
          >
            Unread
          </button>
        </div>

        <button
          className="mark-all-button"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
        >
          <CheckCheck size={15} />
          Mark all read
        </button>
      </div>

      <div className="notification-list">
        {filteredNotifications.length === 0 ? (
          <div className="notification-empty">
            <Bell size={30} />
            <h4>No notifications</h4>
            <p>You're all caught up!</p>
          </div>
        ) : (
          filteredNotifications.map((item) => (
            <div
              key={item.id}
              className={`notification-item ${
                item.read ? "read" : "unread"
              }`}
            >
              <div className={`notification-icon ${item.type}`}>
                {getIcon(item.type)}
              </div>

              <div className="notification-content">
                <h4>{item.title}</h4>
                <p>{item.message}</p>

                <span className="notification-date">
                  {formatDate(item.createdAt)}
                </span>

                <div className="notification-item-actions">
                  {!item.read && (
                    <button onClick={() => markAsRead(item.id)}>
                      <Check size={14} />
                      Mark read
                    </button>
                  )}

                  <button
                    onClick={() => deleteNotification(item.id)}
                    aria-label="Delete notification"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {notifications.length > 0 && (
        <div className="notification-footer">
          <button onClick={clearAllNotifications}>
            <Trash2 size={15} />
            Clear all notifications
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
