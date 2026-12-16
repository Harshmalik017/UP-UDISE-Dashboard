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
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="6" cy="4" r="2.5" />
      <path d="M2.5 13v-2a3.5 3.5 0 0 1 7 0v2M4 10v5l-1 6m5-11v5l1 6m-5-6h4" />
      <circle cx="18" cy="4" r="2.5" />
      <path d="M14.5 12v-1a3.5 3.5 0 0 1 7 0v1M16 10l-2 7h8l-2-7m-4 7v4m4-4v4" />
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
