import { GraduationCap, Users, BookOpen, CreditCard } from "lucide-react";
import { PageHeader, StatCard } from "@/components/ui-jsx/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { useStudents } from "@/hooks/useStudents";
import { useTeachers } from "@/hooks/useTeachers";
import { useSubjects } from "@/hooks/useSubjects";
import { usePayments } from "@/hooks/usePayments";

export default function AdminDashboard() {
  const { items: students } = useStudents();
  const { items: teachers } = useTeachers();
  const { items: subjects } = useSubjects();
  const { items: payments } = usePayments();

  const totalPayments = payments.reduce((s, p) => s + Number(p.amount || 0), 0);

  return (
    <div>
      <PageHeader title="Tableau de bord — Administration"
        subtitle="Vue d'ensemble de l'établissement" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Élèves" value={students.length} icon={GraduationCap} tone="primary" />
        <StatCard label="Enseignants" value={teachers.length} icon={Users} tone="accent" />
        <StatCard label="Matières" value={subjects.length} icon={BookOpen} tone="success" />
        <StatCard label="Paiements (FCFA)" value={totalPayments.toLocaleString("fr-FR")} icon={CreditCard} tone="warning" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2 mt-6">
        <Card>
          <CardHeader><CardTitle>Derniers paiements</CardTitle></CardHeader>
          <CardContent>
            <ul className="divide-y">
              {payments.slice(0, 5).map((p) => (
                <li key={p.id} className="py-2 flex justify-between text-sm">
                  <span>{p.description || "Paiement"}</span>
                  <span className="font-medium">{Number(p.amount).toLocaleString("fr-FR")} FCFA</span>
                </li>
              ))}
              {payments.length === 0 && <li className="py-2 text-sm text-muted-foreground">Aucun paiement</li>}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Répartition des matières</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {subjects.map((s) => (
                <li key={s.id} className="flex justify-between">
                  <span>{s.name}</span>
                  <span className="text-muted-foreground">coef. {s.coefficient}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
