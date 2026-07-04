import { PageHeader } from "@/components/ui-jsx/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { useAuth } from "@/contexts/AuthContext";
import { useStudents } from "@/hooks/useStudents";
import { useGrades } from "@/hooks/useGrades";
import { useAbsences } from "@/hooks/useAbsences";
import { usePayments } from "@/hooks/usePayments";

export default function MyChildrenPage() {
  const { user } = useAuth();
  const { items: students } = useStudents();
  const { items: grades } = useGrades();
  const { items: absences } = useAbsences();
  const { items: payments } = usePayments();
  const kids = students.filter((s) => s.parentId === user?.parentId);

  return (
    <div>
      <PageHeader title="Mes enfants" subtitle="Suivi scolaire" />
      <div className="grid gap-4">
        {kids.map((k) => {
          const kGrades = grades.filter((g) => g.studentId === k.id);
          const avg = kGrades.length
            ? (kGrades.reduce((s, g) => s + Number(g.value), 0) / kGrades.length).toFixed(2)
            : "—";
          const kAbs = absences.filter((a) => a.studentId === k.id).length;
          const kPay = payments.filter((p) => p.studentId === k.id).reduce((s, p) => s + Number(p.amount), 0);
          return (
            <Card key={k.id}>
              <CardHeader>
                <CardTitle>{k.firstName} {k.lastName} <span className="text-sm font-normal text-muted-foreground">— {k.classroom}</span></CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-4 text-sm">
                <div><div className="text-muted-foreground">Matricule</div><div className="font-medium">{k.matricule}</div></div>
                <div><div className="text-muted-foreground">Moyenne</div><div className="font-medium">{avg}</div></div>
                <div><div className="text-muted-foreground">Absences</div><div className="font-medium">{kAbs}</div></div>
                <div><div className="text-muted-foreground">Payé</div><div className="font-medium">{kPay.toLocaleString("fr-FR")} FCFA</div></div>
              </CardContent>
            </Card>
          );
        })}
        {kids.length === 0 && (
          <Card><CardContent className="p-8 text-center text-muted-foreground">Aucun enfant rattaché à votre compte.</CardContent></Card>
        )}
      </div>
    </div>
  );
}
