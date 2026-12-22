import {
  School,
  Building2,
  Monitor,
  Users,
  GraduationCap,
  Accessibility,
  TrendingUp,
  Award,
  BookOpen,
  IndianRupee,
  type LucideIcon,
} from "lucide-react";

export const TOPIC_ICONS: Record<string, LucideIcon> = {
  "school-profile": School,
  infrastructure: Building2,
  "digital-facilities": Monitor,
  teachers: Users,
  enrolment: GraduationCap,
  inclusion: Accessibility,
  progression: TrendingUp,
  pgi: Award,
  parakh: BookOpen,
  finance: IndianRupee,
};
