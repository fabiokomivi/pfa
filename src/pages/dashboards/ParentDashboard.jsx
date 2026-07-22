import { Baby, CreditCard } from "lucide-react";
import { PageHeader, StatCard } from "@/components/ui-jsx/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { useAuth } from "@/contexts/AuthContext";
import { useStudents } from "@/hooks/useStudents";
import { usePayments } from "@/hooks/usePayments";

export default function ParentDashboard() {
  const { user } = useAuth();
  const { items: students } = useStudents();
  const { items: payments } = usePayments();
  const kids = students.filter((s) => s.parentId === user?.parentId);
  const kidIds = kids.map((k) => k.id);
  const myPay = payments.filter((p) => kidIds.includes(p.studentId));
  const total = myPay.reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div>
      <PageHeader title={`Bonjour ${user?.last_name} ${user?.first_name}`} subtitle="Espace parent" />
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Mes enfants" value={kids.length} icon={Baby} tone="primary" />
        <StatCard label="Total réglé (FCFA)" value={total.toLocaleString("fr-FR")} icon={CreditCard} tone="success" />
      </div>
      <Card className="mt-6">
        <CardHeader><CardTitle>Mes enfants</CardTitle></CardHeader>
        <CardContent>
          <ul className="divide-y">
            {kids.map((k) => (
              <li key={k.id} className="py-3 flex justify-between">
                <div>
                  <div className="font-medium">{k.firstName} {k.lastName}</div>
                  <div className="text-xs text-muted-foreground">Matricule {k.matricule} · {k.classroom}</div>
                </div>
              </li>
            ))}
            {kids.length === 0 && <li className="py-3 text-sm text-muted-foreground">Aucun enfant rattaché</li>}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
