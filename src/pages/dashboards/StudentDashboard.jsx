import { ClipboardList, UserX, Calendar } from "lucide-react";
import { PageHeader, StatCard } from "@/components/ui-jsx/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { useAuth } from "@/contexts/AuthContext";
import { useGrades } from "@/hooks/useGrades";
import { useAbsences } from "@/hooks/useAbsences";
import { useSubjects } from "@/hooks/useSubjects";

export default function StudentDashboard() {
  const { user } = useAuth();
  const { items: grades } = useGrades();
  const { items: absences } = useAbsences();
  const { items: subjects } = useSubjects();
  const my = grades.filter((g) => g.studentId === user?.studentId);
  const myAbs = absences.filter((a) => a.studentId === user?.studentId);
  const avg = my.length ? (my.reduce((s, g) => s + Number(g.value), 0) / my.length).toFixed(2) : "—";
  return (
    <div>
      <PageHeader title={`Bienvenue ${user?.name}`} subtitle="Espace élève" />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Moyenne générale" value={avg} icon={ClipboardList} tone="primary" />
        <StatCard label="Notes" value={my.length} icon={ClipboardList} tone="accent" />
        <StatCard label="Absences" value={myAbs.length} icon={UserX} tone="destructive" />
      </div>
      <Card className="mt-6">
        <CardHeader><CardTitle>Mes dernières notes</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead className="text-left text-muted-foreground">
              <tr><th className="py-2">Matière</th><th>Note /20</th><th>Trimestre</th></tr>
            </thead>
            <tbody>
              {my.map((g) => (
                <tr key={g.id} className="border-t">
                  <td className="py-2">{subjects.find((s) => s.id === g.subjectId)?.name || "—"}</td>
                  <td className="font-medium">{g.value}</td>
                  <td>{g.term}</td>
                </tr>
              ))}
              {my.length === 0 && <tr><td colSpan={3} className="py-4 text-center text-muted-foreground">Aucune note</td></tr>}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
