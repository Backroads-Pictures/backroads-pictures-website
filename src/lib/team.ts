import teamData from "@/data/team.json";
import type { TeamMember } from "@/types";

export function getFounders(): TeamMember[] {
  return teamData.founders as TeamMember[];
}

export function getTeamMembers(): TeamMember[] {
  return teamData.team as TeamMember[];
}
