
import {
  createContext,
  useEffect,
  useState
} from "react";

import { useNotifications } from "./NotificationContext";

export const TaskContext = createContext();

// Convert internal status values into readable labels
const formatStatus = (status) => {
  const statusLabels = {
    todo: "To Do",
    "in-progress": "In Progress",
    "in-review": "In Review",
    done: "Done"
  };

  return statusLabels[status] || status;
};

// Get task title safely
const getTaskTitle = (task) => {
  return task.title || task.name || "Untitled Task";
};

export const TaskProvider = ({ children }) => {

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("taskflow_tasks") || "[]"
      );
    } catch {
      return [];
    }
  });

  const { addNotification } = useNotifications();

  // SAVE TASKS IN LOCALSTORAGE

  useEffect(() => {
    localStorage.setItem(
      "taskflow_tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // CREATE TASK

  const addTask = (taskData) => {

    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

    setTasks((prev) => [...prev, newTask]);

    addNotification(
      "New Task Created",
      `"${getTaskTitle(newTask)}" was created successfully.`,
      "success"
    );
  };

  // UPDATE TASK

  const updateTask = (id, updatedData) => {

    const existingTask = tasks.find(
      (task) => task.id === id
    );

    if (!existingTask) return;

    const updatedTask = {
      ...existingTask,
      ...updatedData
    };

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? updatedTask : task
      )
    );

    if (
      existingTask.status !== "done" &&
      updatedTask.status === "done"
    ) {
      addNotification(
        "Task Completed",
        `"${getTaskTitle(updatedTask)}" has been completed successfully.`,
        "success"
      );
    }

    else if (
      updatedData.status &&
      existingTask.status !== updatedData.status
    ) {
      addNotification(
        "Task Status Updated",
        `"${getTaskTitle(updatedTask)}" moved to ${formatStatus(updatedData.status)}.`,
        "info"
      );
    }
  };

  // DELETE TASK

  const deleteTask = (id) => {

    const taskToDelete = tasks.find(
      (task) => task.id === id
    );

    if (!taskToDelete) return;

    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );

    addNotification(
      "Task Deleted",
      `"${getTaskTitle(taskToDelete)}" was deleted.`,
      "warning"
    );
  };

  // MOVE TASK BETWEEN COLUMNS

  const moveTask = (id, newStatus) => {

    const existingTask = tasks.find(
      (task) => task.id === id
    );

    if (!existingTask || existingTask.status === newStatus) return;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );

    if (
      existingTask.status !== "done" &&
      newStatus === "done"
    ) {
      addNotification(
        "Task Completed",
        `"${getTaskTitle(existingTask)}" has been completed successfully.`,
        "success"
      );
    } else {
      addNotification(
        "Task Status Updated",
        `"${getTaskTitle(existingTask)}" moved to ${formatStatus(newStatus)}.`,
        "info"
      );
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        moveTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
