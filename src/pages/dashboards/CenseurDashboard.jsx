import { GraduationCap, ClipboardList, UserX, Calendar } from "lucide-react";
import { PageHeader, StatCard } from "@/components/ui-jsx/PageBits";
import { useStudents } from "@/hooks/useStudents";
import { useEnrollments } from "@/hooks/useEnrollments";
import { useAbsences } from "@/hooks/useAbsences";
import { useSchedule } from "@/hooks/useSchedule";

export default function CenseurDashboard() {
  const { items: students } = useStudents();
  const { items: enrollments } = useEnrollments();
  const { items: absences } = useAbsences();
  const { items: schedule } = useSchedule();
  return (
    <div>
      <PageHeader title="Tableau de bord — Censeur" subtitle="Suivi pédagogique et discipline" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Élèves" value={students.length} icon={GraduationCap} tone="primary" />
        <StatCard label="Inscriptions" value={enrollments.length} icon={ClipboardList} tone="accent" />
        <StatCard label="Absences" value={absences.length} icon={UserX} tone="destructive" />
        <StatCard label="Créneaux" value={schedule.length} icon={Calendar} tone="success" />
      </div>
    </div>
  );
}
