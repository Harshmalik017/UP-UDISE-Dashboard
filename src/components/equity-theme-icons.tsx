import {
  Accessibility,
  Baby,
  BookOpen,
  Building2,
  GraduationCap,
  Monitor,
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
  learningManagement: School,
  learningSocial: Users,
  transition: School,
  retention: GraduationCap,
  gender: GenderUsersIcon,
  socialGroups: Users,
  sc: Users,
  minority: Users,
  specialNeeds: Accessibility,
  infrastructure: Building2,
  digital: Monitor,
  teachers: UserRound,
  earlyChildhood: Baby,
  access: Baby,
};

export type EquityThemeIcon = keyof typeof equityThemeIcons;

export const equityParameters: {
  title: string;
  displayTitle: string;
  icon: EquityThemeIcon;
}[] = [
  { title: "Learning", displayTitle: "Learning Levels", icon: "learning" },
  {
    title: "Learning Gen Loc Mgmt",
    displayTitle: "Learning by Gender, Location and School Management",
    icon: "learningManagement",
  },
  {
    title: "Learning Social",
    displayTitle: "Learning by Social Group",
    icon: "learningSocial",
  },
  { title: "Transition", displayTitle: "Transition", icon: "transition" },
  {
    title: "Dropout Retention",
    displayTitle: "Dropout & Retention",
    icon: "retention",
  },
  { title: "Gender", displayTitle: "Gender Equity", icon: "gender" },
  { title: "SC", displayTitle: "Equity for Scheduled Castes", icon: "sc" },
  {
    title: "Muslim Minority",
    displayTitle: "Equity for Minority Groups",
    icon: "minority",
  },
  {
    title: "CWSN",
    displayTitle: "Equity for Children with Disabilities",
    icon: "specialNeeds",
  },
  {
    title: "Infrastructure",
    displayTitle: "Infrastructure Priorities",
    icon: "infrastructure",
  },
  { title: "Digital", displayTitle: "Digital Priorities", icon: "digital" },
  { title: "Teachers", displayTitle: "Teacher Availability", icon: "teachers" },
  {
    title: "Access ECCE Poverty",
    displayTitle: "Additional Gaps: Access, ECCE and Poverty Indicators",
    icon: "access",
  },
];
