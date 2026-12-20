
import { useState } from "react";
import { useTasks } from "../context/useTasks";
import { useNavigate } from "react-router-dom";
import TaskDetails from "../components/TaskDetails";

import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft
} from "lucide-react";

import "../styles/Calendar.css";

const Calendar = () => {
  const { tasks } = useTasks();
  const navigate = useNavigate();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTask, setSelectedTask] = useState(null);

  // CURRENT MONTH INFORMATION
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // GENERATE CALENDAR DAYS
  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // PREVIOUS MONTH
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  // NEXT MONTH
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  // CHECK TODAY
  const isToday = (day) => {
    const today = new Date();

    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  return (
    <div className="calendar-page">

      {/* HEADER */}
      <div className="calendar-header">

        <div>
          <h1>Calendar</h1>
          <p>Manage your tasks and deadlines.</p>
        </div>

        <div className="calendar-header-actions">

          <button
            className="calendar-back-button"
            onClick={() => navigate("/dashboard")}
            type="button"
          >
            <ArrowLeft size={17} />
            <span>Back to Dashboard</span>
          </button>

          <div className="calendar-month-navigation">

            <button type="button" onClick={previousMonth}>
              <ChevronLeft size={18} />
            </button>

            <h2>
              {currentDate.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric"
              })}
            </h2>

            <button type="button" onClick={nextMonth}>
              <ChevronRight size={18} />
            </button>

          </div>
        </div>
      </div>

      {/* CALENDAR CONTENT */}
      <div className="calendar-container">

        <div className="calendar-grid">

          {/* WEEK DAYS */}
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
            (day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            )
          )}

          {/* CALENDAR DATES AND TASKS */}
          {calendarDays.map((day, index) => {

            // FIND TASKS FOR THIS DATE
            const dayTasks = tasks.filter((task) => {
              if (!task.dueDate || !day) return false;

              const taskDate = new Date(
                `${task.dueDate}T00:00:00`
              );

              return (
                taskDate.getDate() === day &&
                taskDate.getMonth() === month &&
                taskDate.getFullYear() === year
              );
            });

            return (
              <div
                key={index}
                className={`calendar-day ${
                  day && isToday(day) ? "today" : ""
                }`}
              >
                {day && (
                  <>
                    <span className="calendar-date">
                      {day}
                    </span>

                    {/* DISPLAY TASKS */}
                    <div className="calendar-day-tasks">

                      {dayTasks.map((task) => (
                        <button
                          key={task.id}
                          type="button"
                          className={`calendar-task ${task.priority?.toLowerCase()}`}
                          title={`View ${task.title}`}
                          onClick={() => setSelectedTask(task)}
                        >
                          {task.title}
                        </button>
                      ))}

                    </div>
                  </>
                )}
              </div>
            );
          })}

        </div>
      </div>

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

export default Calendar;
