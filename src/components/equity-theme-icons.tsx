import {
  Accessibility,
  Baby,
  BookOpen,
  Building2,
  GraduationCap,
  School,
  Users,
  UserRound,
} from "lucide-react";
import type { LucideProps } from "lucide-react";

function GenderUsersIcon({ size = 24, ...props }: LucideProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="7" cy="6" r="3" />
      <path d="M1 21v-2a6 6 0 0 1 12 0v2" />
      <circle cx="17" cy="6" r="3" />
      <path d="m13.5 21 3.5-8 3.5 8z" />
    </svg>
  );
}

export const equityThemeIcons = {
  learning: BookOpen,
  transition: School,
  retention: GraduationCap,
  gender: GenderUsersIcon,
  socialGroups: Users,
  specialNeeds: Accessibility,
  infrastructure: Building2,
  teachers: UserRound,
  earlyChildhood: Baby,
};

export type EquityThemeIcon = keyof typeof equityThemeIcons;
