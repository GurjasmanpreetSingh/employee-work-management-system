
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  name: "",
  description: "",
  category: "Development",
  status: "Planning",
  startDate: "",
  dueDate: "",
  progress: 0
};

const ProjectForm = ({ onClose, onSave, editingProject }) => {

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingProject) {
      setForm({ ...initialForm, ...editingProject });
    } else {
      setForm(initialForm);
    }
  }, [editingProject]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "progress" ? value : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.startDate && form.dueDate &&
        form.dueDate < form.startDate) {
      setError("Due date cannot be before the start date.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      progress: Number(form.progress)
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>

      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="modal-header">

          <div>
            <h2>
              {editingProject ? "Edit Project" : "Create New Project"}
            </h2>

            <p>
              {editingProject
                ? "Update your project details."
                : "Add a new project to your workspace."}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

        </div>

        <form onSubmit={handleSubmit} className="project-form">

          <div className="form-group">
            <label>Project Name *</label>

            <input
              type="text"
              name="name"
              placeholder="Enter project name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={60}
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              name="description"
              placeholder="Describe your project..."
              value={form.description}
              onChange={handleChange}
              rows="3"
              maxLength={300}
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Category</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option>Development</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Research</option>
                <option>Business</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option>Planning</option>
                <option>Active</option>
                <option>On Hold</option>
                <option>Completed</option>
              </select>
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Start Date</label>

              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Due Date</label>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="form-group">
            <label>Progress ({form.progress}%)</label>

            <input
              type="range"
              name="progress"
              min="0"
              max="100"
              value={form.progress}
              onChange={handleChange}
            />
          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          <div className="modal-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-button">
              {editingProject ? "Save Changes" : "Create Project"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default ProjectForm;
