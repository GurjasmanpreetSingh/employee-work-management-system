
import { useState, useEffect } from "react";
import { X, UserPlus, Save } from "lucide-react";

const TeamMemberForm = ({
  onSubmit,
  onClose,
  initialData
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Developer"
  });

  // Load existing member details when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        role: initialData.role || "Developer"
      });
    } else {
      setFormData({
        name: "",
        email: "",
        role: "Developer"
      });
    }
  }, [initialData]);

  const isEditing = Boolean(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase()
    });
  };

  return (
    <div className="member-form-overlay">
      <form className="member-form" onSubmit={handleSubmit}>

        {/* Form Header */}
        <div className="member-form-header">
          <div>
            <h2>
              {isEditing ? "Edit Team Member" : "Add Team Member"}
            </h2>

            <p>
              {isEditing
                ? "Update the member's details."
                : "Enter the details of your new team member."}
            </p>
          </div>

          <button type="button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Full Name */}
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Email */}
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Role */}
        <label>Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="Admin">Admin</option>
          <option value="Project Manager">Project Manager</option>
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="QA Tester">QA Tester</option>
          <option value="Other">Other</option>
        </select>

        {/* Actions */}
        <div className="member-form-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>

          <button type="submit">
            {isEditing ? (
              <>
                <Save size={16} />
                Save Changes
              </>
            ) : (
              <>
                <UserPlus size={16} />
                Add Member
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};

export default TeamMemberForm;
