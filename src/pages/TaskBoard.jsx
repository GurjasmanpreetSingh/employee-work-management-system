
import { useState } from "react";
import { useNavigate } from "react-router-dom";


import {
  DndContext,
  closestCorners,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import { ArrowLeft, Plus } from "lucide-react";

import { useTasks } from "../context/useTasks";

import TaskColumn from "../components/TaskColumn";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import TaskDetails from "../components/TaskDetails";

import "../styles/TaskBoard.css";

const columns = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "in-review", title: "In Review" },
  { id: "done", title: "Done" }
];

const TaskBoard = () => {
  const navigate = useNavigate();

  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask
  } = useTasks();

  // STATES
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // ACTIVE DRAGGED TASK
  const [activeTask, setActiveTask] = useState(null);

  // DRAG SENSOR
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    })
  );

  // OPEN CREATE FORM
  const handleAddTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // OPEN TASK DETAILS
  const handleViewTask = (task) => {
    setSelectedTask(task);
  };

  // CREATE OR UPDATE TASK
  const handleSubmit = (formData) => {
    if (editingTask) {
      updateTask(editingTask.id, formData);
    } else {
      addTask(formData);
    }
  };

  // DELETE TASK
  const handleDeleteTask = (id) => {
    if (window.confirm("Delete this task?")) {
      deleteTask(id);
    }
  };

  // DRAG START
  const handleDragStart = (event) => {
    const draggedTask = tasks.find(
      (task) => task.id === event.active.id
    );

    setActiveTask(draggedTask || null);
  };

  // DRAG END
  const handleDragEnd = (event) => {
    const { active, over } = event;

    setActiveTask(null);

    if (!over) return;

    const draggedTask = tasks.find(
      (task) => task.id === active.id
    );

    if (!draggedTask) return;

    const targetTask = tasks.find(
      (task) => task.id === over.id
    );

    const newStatus = columns.some(
      (column) => column.id === over.id
    )
      ? over.id
      : targetTask?.status;

    if (newStatus && draggedTask.status !== newStatus) {
      moveTask(draggedTask.id, newStatus);
    }
  };

  // DRAG CANCEL
  const handleDragCancel = () => {
    setActiveTask(null);
  };

  // SEARCH AND PRIORITY FILTER
  
const filteredTasks = tasks.filter((task) => {
  // SEARCH FILTER
  const matchesSearch =
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchTerm.toLowerCase());

  // PRIORITY FILTER
  const matchesPriority =
    priorityFilter === "All" ||
    task.priority === priorityFilter;

  // STATUS FILTER
  const matchesStatus =
    statusFilter === "All" ||
    task.status === statusFilter;

  return matchesSearch && matchesPriority && matchesStatus;
});


  // TASK STATISTICS
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const today = new Date();
today.setHours(0, 0, 0, 0);


const overdueTasks = tasks.filter((task) => {
  if (!task.dueDate || task.status === "done") {
    return false;
  }

  const dueDate = new Date(`${task.dueDate}T00:00:00`);

  return dueDate < today;
}).length;

  return (
    <div className="task-board-page">

      {/* HEADER */}
      <div className="task-board-header">
        <div>
          <button
            className="back-dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>

          <h1>Task Board</h1>
          <p>Manage your tasks and track progress.</p>
        </div>

        <button onClick={handleAddTask}>
          <Plus size={18} />
          Add Task
        </button>
      </div>

      {/* TASK STATISTICS */}
      <div className="task-statistics">

        <div className="task-stat-card">
          <h3>Total Tasks</h3>
          <h2>{totalTasks}</h2>
        </div>

        <div className="task-stat-card">
          <h3>Completed</h3>
          <h2>{completedTasks}</h2>
        </div>

        <div className="task-stat-card">
          <h3>In Progress</h3>
          <h2>{inProgressTasks}</h2>
        </div>

        <div className="task-stat-card">
          <h3>To Do</h3>
          <h2>{pendingTasks}</h2>
        </div>
        <div className="task-stat-card overdue-stat-card">
  <h3>Overdue</h3>
  <h2>{overdueTasks}</h2>
</div>

      </div>

      {/* SEARCH AND FILTER */}
      
<div className="task-toolbar">

  {/* SEARCH */}
  <input
    type="text"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  {/* PRIORITY FILTER */}
  <select
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="All">All Priorities</option>
    <option value="High">High Priority</option>
    <option value="Medium">Medium Priority</option>
    <option value="Low">Low Priority</option>
  </select>

  {/* STATUS FILTER */}
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Statuses</option>
    <option value="todo">To Do</option>
    <option value="in-progress">In Progress</option>
    <option value="in-review">In Review</option>
    <option value="done">Completed</option>
  </select>

</div>


      {/* KANBAN BOARD */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="task-board">

          {columns.map((column) => {

            const columnTasks = filteredTasks.filter(
              (task) => task.status === column.id
            );

            return (
              <TaskColumn
                key={column.id}
                title={column.title}
                status={column.id}
                tasks={columnTasks}
              >
                <SortableContext
                  items={columnTasks.map((task) => task.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditTask}
                      onDelete={handleDeleteTask}
                      onView={handleViewTask}
                    />
                  ))}
                </SortableContext>
              </TaskColumn>
            );

          })}

        </div>

        {/* FLOATING DRAG CARD */}
        <DragOverlay
          dropAnimation={{
            duration: 220,
            easing: "ease"
          }}
        >
          {activeTask ? (
            <div className="task-card task-drag-overlay">
              <div className="task-card-top">
                <span
                  className={`priority ${activeTask.priority?.toLowerCase()}`}
                >
                  {activeTask.priority}
                </span>
              </div>

              <h4>{activeTask.title}</h4>

              <p>
                {activeTask.description || "No description"}
              </p>
            </div>
          ) : null}
        </DragOverlay>

      </DndContext>

      {/* CREATE / EDIT TASK MODAL */}
      {showForm && (
        <TaskForm
          initialData={editingTask}
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* TASK DETAILS MODAL */}
      {selectedTask && (
        <TaskDetails
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}

    </div>
  );
};

export default TaskBoard;
