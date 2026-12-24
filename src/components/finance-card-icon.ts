import {
  Accessibility,
  BookOpen,
  Building2,
  Calculator,
  ClipboardCheck,
  Dumbbell,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Layers,
  Monitor,
  School,
  Settings,
  TriangleAlert,
  Users,
  Wrench,
} from "lucide-react";

export function financeCardIcon(title: string, total = false, issue = false) {
  if (issue) return TriangleAlert;
  if (total) return Calculator;
  if (/access|retention|dropout|childhood/i.test(title)) return School;
  if (/gender|equity/i.test(title)) return HeartHandshake;
  if (/inclusive|cwsn/i.test(title)) return Accessibility;
  if (/monitoring/i.test(title)) return ClipboardCheck;
  if (/management/i.test(title)) return Settings;
  if (/skill/i.test(title)) return Wrench;
  if (/sport/i.test(title)) return Dumbbell;
  if (/entitlement/i.test(title)) return Users;
  if (/teacher/i.test(title)) return GraduationCap;
  if (/elementary|primary/i.test(title)) return School;
  if (/secondary|learning|quality/i.test(title)) return BookOpen;
  if (/district/i.test(title)) return Landmark;
  if (/digital/i.test(title)) return Monitor;
  if (/infrastructure/i.test(title)) return Building2;
  return Layers;
}
