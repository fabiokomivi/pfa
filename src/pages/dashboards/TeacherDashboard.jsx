import { ClipboardList, UserX, Calendar } from "lucide-react";
import { PageHeader, StatCard } from "@/components/ui-jsx/PageBits";
import { useAuth } from "@/contexts/AuthContext";
import { useGrades } from "@/hooks/useGrades";
import { useAbsences } from "@/hooks/useAbsences";
import { useSchedule } from "@/hooks/useSchedule";

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { items: grades } = useGrades();
  const { items: absences } = useAbsences();
  const { items: schedule } = useSchedule();
  const mySchedule = schedule.filter((s) => s.teacherId === user?.teacherId);
  return (
    <div>
      <PageHeader title={`Bonjour ${user?.name}`} subtitle="Espace enseignant" />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Notes saisies" value={grades.length} icon={ClipboardList} tone="primary" />
        <StatCard label="Absences enregistrées" value={absences.length} icon={UserX} tone="destructive" />
        <StatCard label="Mes créneaux" value={mySchedule.length} icon={Calendar} tone="accent" />
      </div>
    </div>
  );
}
