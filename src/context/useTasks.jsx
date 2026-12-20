
import { useContext } from "react";
import { TaskContext } from "./TaskContext";

const useTasks = () => {
  return useContext(TaskContext);
};

export { useTasks };
