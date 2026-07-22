import { useMemo, useState } from "react";
import {
  GraduationCap, Users, BookOpen, CreditCard, CalendarDays, Plus,
  ClipboardList, CheckCircle2, Clock, XCircle, School, Layers,
} from "lucide-react";
import { PageHeader, StatCard, SectionCard, EmptyState } from "@/components/ui-jsx/PageBits";
import { Button } from "@/components/ui-jsx/Button";
import { Input, Label, Select } from "@/components/ui-jsx/Form";
import { Modal } from "@/components/ui-jsx/Modal";
import { Badge } from "@/components/ui-jsx/Badge";
import { useStudents } from "@/hooks/useStudents";
import { useTeachers } from "@/hooks/useTeachers";
import { useSubjects } from "@/hooks/useSubjects";
import { usePayments } from "@/hooks/usePayments";
import { useEnrollments } from "@/hooks/useEnrollments";
import { useSchoolYears } from "@/hooks/useSchoolYears";

function SectionTitle({ icon: Icon, title, description, action }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-4 mt-8 first:mt-0">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg grid place-items-center bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold leading-tight">{title}</h3>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

export default function AdminDashboard() {
  const { items: students } = useStudents();
  const { items: teachers } = useTeachers();
  const { items: subjects } = useSubjects();
  const { items: payments } = usePayments();
  const { items: enrollments } = useEnrollments();
  const { items: schoolYears, create: createYear, update: updateYear } = useSchoolYears();

  const current = schoolYears.find((y) => y.current) || schoolYears[0];
  const [selectedYearId, setSelectedYearId] = useState("");
  const activeYearId = selectedYearId || current?.id;
  const activeYear = schoolYears.find((y) => y.id === activeYearId);

  const [openYear, setOpenYear] = useState(false);
  const [newYear, setNewYear] = useState("");

  const yearEnrollments = useMemo(
    () => enrollments.filter((e) => !activeYear || e.school_year_details.id === activeYear.id),
    [enrollments, activeYear],
  );
  const countByStatus = (s) => yearEnrollments.filter((e) => e.state === s).length;
  const validated = countByStatus(true);
  const pending = countByStatus(false);
  const totalEnrollments = yearEnrollments.length;

  const classrooms = useMemo(
    () => Array.from(new Set(students.map((s) => s.classroom).filter(Boolean))),
    [students],
  );
  const totalPayments = payments.reduce((s, p) => s + Number(p.amount || 0), 0);

  const handleAddYear = async (e) => {
    e.preventDefault();
    if (!newYear.trim()) return;
    await createYear({ name: newYear.trim(), current: schoolYears.length === 0 });
    setNewYear("");
    setOpenYear(false);
  };

  const handleSetCurrent = async () => {
    if (!activeYear) return;
    await Promise.all(
      schoolYears.map((y) =>
        y.current !== (y.id === activeYear.id)
          ? updateYear(y.id, { ...y, current: y.id === activeYear.id })
          : null,
      ).filter(Boolean),
    );
  };

  return (
    <div>
      <PageHeader
        title="Tableau de bord — Administration"
        subtitle="Vue d'ensemble de l'établissement"
      />

      {/* === Année scolaire === */}
      <SectionTitle
        icon={CalendarDays}
        title="Année scolaire"
        description="Gestion et sélection de l'année académique"
        action={
          <Button size="sm" onClick={() => setOpenYear(true)}>
            <Plus className="h-4 w-4" /> Ajouter une année
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-3">
        <SectionCard title="Année courante">
          <div className="text-3xl font-bold text-primary">{current?.name || "—"}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {current?.name ? "Année active de l'établissement" : "Aucune année définie"}
          </p>
        </SectionCard>
        <SectionCard title="Sélection">
          <div className="space-y-2">
            <Label>Année à consulter</Label>
            <Select
              value={activeYearId || ""}
              onChange={(e) => setSelectedYearId(e.target.value)}
            >
              {schoolYears.length === 0 && <option value="">— Aucune —</option>}
              {schoolYears.map((y) => (
                <option key={y.id} value={y.id}>
                  {y.name} {y.current ? "(courante)" : ""}
                </option>
              ))}
            </Select>
            {activeYear && !activeYear.current && (
              <Button size="sm" variant="outline" className="w-full" onClick={handleSetCurrent}>
                Définir comme courante
              </Button>
            )}
          </div>
        </SectionCard>
        <SectionCard title="Historique">
          <ul className="space-y-1 text-sm">
            {schoolYears.map((y) => (
              <li key={y.id} className="flex items-center justify-between">
                <span>{y.name}</span>
                {y.current && <Badge>Courante</Badge>}
              </li>
            ))}
            {schoolYears.length === 0 && (
              <li className="text-muted-foreground text-xs">Aucune année enregistrée</li>
            )}
          </ul>
        </SectionCard>
      </div>

      {/* === Inscriptions === */}
      <SectionTitle
        icon={ClipboardList}
        title="Inscriptions"
        description={activeYear ? `Année ${activeYear.name}` : "Toutes années confondues"}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total inscriptions" value={yearEnrollments.length} icon={ClipboardList} tone="primary" />
        <StatCard label="Validées" value={validated} icon={CheckCircle2} tone="success" />
        <StatCard label="En attente" value={pending} icon={Clock} tone="warning" />
      </div>
      <div className="mt-4">
        <SectionCard title="Dernières inscriptions">
          {yearEnrollments.length === 0 ? (
            <EmptyState title="Aucune inscription" description="Aucune inscription pour cette année." />
          ) : (
            <ul className="divide-y">
              {yearEnrollments.slice(0, 6).map((e) => {
                const st = students.find((s) => s.id === e.studentId);
                return (
                  <li key={e.id} className="py-2 flex justify-between text-sm">
                    <span>
                      {st ? `${st.firstName} ${st.lastName}` : e.studentId} — {e.classroom}
                    </span>
                    <span className="text-muted-foreground">{e.status} · {e.date}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>
      </div>

      {/* === Académique === */}
      <SectionTitle
        icon={School}
        title="Académique"
        description="Effectifs, classes et matières"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Élèves" value={students.length} icon={GraduationCap} tone="primary" />
        <StatCard label="Classes" value={classrooms.length} icon={Layers} tone="accent" />
        <StatCard label="Enseignants" value={teachers.length} icon={Users} tone="success" />
        <StatCard label="Matières" value={subjects.length} icon={BookOpen} tone="warning" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 mt-4">
        <SectionCard title="Classes actives">
          {classrooms.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune classe</p>
          ) : (
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {classrooms.map((c) => {
                const n = students.filter((s) => s.classroom === c).length;
                return (
                  <li key={c} className="flex justify-between rounded-md border px-3 py-2">
                    <span>{c}</span>
                    <span className="text-muted-foreground">{n} élèves</span>
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>
        <SectionCard title="Répartition des matières">
          <ul className="space-y-2 text-sm">
            {subjects.map((s) => (
              <li key={s.id} className="flex justify-between">
                <span>{s.name}</span>
                <span className="text-muted-foreground">coef. {s.coefficient}</span>
              </li>
            ))}
            {subjects.length === 0 && (
              <li className="text-muted-foreground text-xs">Aucune matière</li>
            )}
          </ul>
        </SectionCard>
      </div>

      {/* === Finances === */}
      <SectionTitle
        icon={CreditCard}
        title="Finances"
        description="Aperçu des paiements"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total encaissé (FCFA)"
          value={totalPayments.toLocaleString("fr-FR")}
          icon={CreditCard}
          tone="success"
        />
        <StatCard label="Nombre de paiements" value={payments.length} icon={ClipboardList} tone="primary" />
        <StatCard
          label="Ticket moyen (FCFA)"
          value={payments.length ? Math.round(totalPayments / payments.length).toLocaleString("fr-FR") : 0}
          icon={CreditCard}
          tone="accent"
        />
      </div>
      <div className="mt-4">
        <SectionCard title="Derniers paiements">
          <ul className="divide-y">
            {payments.slice(0, 5).map((p) => (
              <li key={p.id} className="py-2 flex justify-between text-sm">
                <span>{p.description || "Paiement"}</span>
                <span className="font-medium">
                  {Number(p.amount).toLocaleString("fr-FR")} FCFA
                </span>
              </li>
            ))}
            {payments.length === 0 && (
              <li className="py-2 text-sm text-muted-foreground">Aucun paiement</li>
            )}
          </ul>
        </SectionCard>
      </div>

      <Modal
        open={openYear}
        onOpenChange={setOpenYear}
        title="Ajouter une année scolaire"
        description="Format recommandé : AAAA-AAAA (ex. 2026-2027)"
      >
        <form onSubmit={handleAddYear} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Libellé</Label>
            <Input
              value={newYear}
              onChange={(e) => setNewYear(e.target.value)}
              placeholder="2026-2027"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpenYear(false)}>
              Annuler
            </Button>
            <Button type="submit">Ajouter</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
