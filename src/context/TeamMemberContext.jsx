
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { useNotifications } from "./NotificationContext";

const TeamMemberContext = createContext();

const getMemberName = (member) => {
  return member.name || member.fullName || member.email || "Team Member";
};

export const TeamMemberProvider = ({ children }) => {

  // Load team members from LocalStorage
  const [teamMembers, setTeamMembers] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("taskflow_team_members") || "[]"
      );
    } catch {
      return [];
    }
  });

  const { addNotification } = useNotifications();

  // Save team members whenever they change
  useEffect(() => {
    localStorage.setItem(
      "taskflow_team_members",
      JSON.stringify(teamMembers)
    );
  }, [teamMembers]);

  // ADD TEAM MEMBER
  const addTeamMember = (memberData) => {
    const newMember = {
      id: crypto.randomUUID(),
      ...memberData,
      createdAt: new Date().toISOString()
    };

    setTeamMembers((prev) => [...prev, newMember]);

    addNotification(
      "New Team Member Added",
      `${getMemberName(newMember)} was added to your team.`,
      "success"
    );
  };

  // UPDATE TEAM MEMBER
  const updateTeamMember = (id, updatedData) => {
    const existingMember = teamMembers.find(
      (member) => member.id === id
    );

    if (!existingMember) return;

    const updatedMember = {
      ...existingMember,
      ...updatedData
    };

    setTeamMembers((prev) =>
      prev.map((member) =>
        member.id === id ? updatedMember : member
      )
    );

    addNotification(
      "Team Member Updated",
      `${getMemberName(updatedMember)}'s details were updated.`,
      "info"
    );
  };

  // DELETE TEAM MEMBER
  const deleteTeamMember = (id) => {
    const memberToDelete = teamMembers.find(
      (member) => member.id === id
    );

    if (!memberToDelete) return;

    setTeamMembers((prev) =>
      prev.filter((member) => member.id !== id)
    );

    addNotification(
      "Team Member Deleted",
      `${getMemberName(memberToDelete)} was removed from your team.`,
      "warning"
    );
  };

  return (
    <TeamMemberContext.Provider
      value={{
        teamMembers,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember
      }}
    >
      {children}
    </TeamMemberContext.Provider>
  );
};

// Custom hook
export const useTeamMembers = () =>
  useContext(TeamMemberContext);
