
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import TeamMemberForm from "../components/TeamMemberForm";
import { useTeamMembers } from "../context/TeamMemberContext";

import {
  ArrowLeft,
  Users,
  UserPlus,
  Search,
  Mail,
  Trash2,
  Pencil
} from "lucide-react";

import "../styles/TeamMembers.css";

const TeamMembers = () => {
  const {
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember
  } = useTeamMembers();

  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);

  // Search members
  const filteredMembers = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Open Add Member Form
  const handleAddMember = () => {
    setEditingMember(null);
    setShowForm(true);
  };

  // Open Edit Member Form
  const handleEditMember = (member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  // Add or Update Member
  const handleFormSubmit = (memberData) => {
    if (editingMember) {
      updateTeamMember(editingMember.id, memberData);
    } else {
      addTeamMember(memberData);
    }

    setShowForm(false);
    setEditingMember(null);
  };

  // Close Form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMember(null);
  };

  return (
    <div className="team-page">

      {/* Header */}
      <div className="team-header">
        <div>
          <h1>Team Members</h1>
          <p>Manage your workspace team.</p>
        </div>

        <div className="team-header-actions">
          <button
            className="team-back-button"
            onClick={() => navigate("/dashboard")}
            type="button"
          >
            <ArrowLeft size={17} />
            <span>Back to Dashboard</span>
          </button>

          <button
            className="add-member-button"
            onClick={handleAddMember}
            type="button"
          >
            <UserPlus size={18} />
            Add Member
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="team-stats">
        <div className="team-stat-card">
          <Users size={22} />
          <div>
            <h3>{teamMembers.length}</h3>
            <p>Total Members</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="team-toolbar">
        <div className="team-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Members */}
      <div className="team-members-grid">
        {filteredMembers.length === 0 ? (
          <div className="team-empty-state">
            <Users size={40} />
            <h3>No team members found</h3>
            <p>Add members to build your workspace team.</p>
          </div>
        ) : (
          filteredMembers.map((member) => (
            <div className="team-member-card" key={member.id}>

              <div className="member-avatar">
                {member.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>

              <h3>{member.name}</h3>

              <p className="member-role">{member.role}</p>

              <div className="member-email">
                <Mail size={15} />
                <span>{member.email}</span>
              </div>

              <div className="member-actions">
                <button
                  type="button"
                  title="Edit Member"
                  onClick={() => handleEditMember(member)}
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  title="Delete Member"
                  onClick={() => deleteTeamMember(member.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>

            </div>
          ))
        )}
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <TeamMemberForm
          initialData={editingMember}
          onSubmit={handleFormSubmit}
          onClose={handleCloseForm}
        />
      )}

    </div>
  );
};

export default TeamMembers;
