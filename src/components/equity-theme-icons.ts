import {
  Accessibility,
  Baby,
  BookOpen,
  Building2,
  GraduationCap,
  Heart,
  School,
  Users,
  UserRound,
} from "lucide-react";

export const equityThemeIcons = {
  learning: BookOpen,
  transition: School,
  retention: GraduationCap,
  gender: Heart,
  socialGroups: Users,
  specialNeeds: Accessibility,
  infrastructure: Building2,
  teachers: UserRound,
  earlyChildhood: Baby,
};

export type EquityThemeIcon = keyof typeof equityThemeIcons;
