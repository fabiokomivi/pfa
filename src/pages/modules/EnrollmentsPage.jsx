import { useMemo } from "react";
import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useEnrollments } from "@/hooks/useEnrollments";
import { useStudents } from "@/hooks/useStudents";

const schema = z.object({
  studentId: z.string().min(1),
  schoolYear: z.string().min(1),
  classroom: z.string().min(1),
  status: z.enum(["VALIDE", "EN_ATTENTE", "REJETE"]),
  date: z.string().optional().or(z.literal("")),
});

export default function EnrollmentsPage() {
  const enrollments = useEnrollments();
  const { items: students } = useStudents();
  const Form = useMemo(() => makeForm({
    schema,
    defaultValues: { studentId: "", schoolYear: "2025-2026", classroom: "", status: "EN_ATTENTE", date: "" },
    fields: [
      { name: "studentId", label: "Élève", type: "select",
        options: students.map((s) => ({ value: s.id, label: `${s.firstName} ${s.lastName}` })), span: 2 },
      { name: "schoolYear", label: "Année scolaire" },
      { name: "classroom", label: "Classe" },
      { name: "status", label: "Statut", type: "select",
        options: [{ value: "VALIDE", label: "Validée" }, { value: "EN_ATTENTE", label: "En attente" }, { value: "REJETE", label: "Rejetée" }] },
      { name: "date", label: "Date", type: "date" },
    ],
  }), [students]);

  const studentName = (id) => {
    const s = students.find((x) => x.id === id);
    return s ? `${s.firstName} ${s.lastName}` : "—";
  };
  return (
    <CrudTable title="Inscriptions" resource={enrollments} FormComponent={Form} newLabel="Nouvelle inscription"
      columns={[
        { key: "student", header: "Élève", render: (r) => studentName(r.studentId) },
        { key: "schoolYear", header: "Année" },
        { key: "classroom", header: "Classe" },
        { key: "status", header: "Statut" },
        { key: "date", header: "Date" },
      ]}
    />
  );
}
