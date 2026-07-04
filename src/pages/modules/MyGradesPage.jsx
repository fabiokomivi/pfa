import { PageHeader } from "@/components/ui-jsx/PageBits";
import { Card, CardContent } from "@/components/ui-jsx/Card";
import { useAuth } from "@/contexts/AuthContext";
import { useGrades } from "@/hooks/useGrades";
import { useSubjects } from "@/hooks/useSubjects";

export default function MyGradesPage() {
  const { user } = useAuth();
  const { items: grades } = useGrades();
  const { items: subjects } = useSubjects();
  const mine = grades.filter((g) => g.studentId === user?.studentId);
  return (
    <div>
      <PageHeader title="Mes notes" subtitle="Vos évaluations par matière" />
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="px-4 py-3">Matière</th>
                <th className="px-4 py-3">Note /20</th>
                <th className="px-4 py-3">Trimestre</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {mine.map((g) => (
                <tr key={g.id} className="border-t">
                  <td className="px-4 py-3">{subjects.find((s) => s.id === g.subjectId)?.name || "—"}</td>
                  <td className="px-4 py-3 font-semibold">{g.value}</td>
                  <td className="px-4 py-3">{g.term}</td>
                  <td className="px-4 py-3">{g.date}</td>
                </tr>
              ))}
              {mine.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-6 text-center text-muted-foreground">Aucune note enregistrée</td></tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
