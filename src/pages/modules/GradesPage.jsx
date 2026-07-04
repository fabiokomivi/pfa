import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useGrades } from "@/hooks/useGrades";
import { useStudents } from "@/hooks/useStudents";
import { useSubjects } from "@/hooks/useSubjects";
import { useMemo } from "react";

const baseSchema = z.object({
  studentId: z.string().min(1),
  subjectId: z.string().min(1),
  value: z.number().min(0).max(20),
  term: z.enum(["T1", "T2", "T3"]),
  date: z.string().optional().or(z.literal("")),
});

export default function GradesPage() {
  const grades = useGrades();
  const { items: students } = useStudents();
  const { items: subjects } = useSubjects();

  const Form = useMemo(() => makeForm({
    schema: baseSchema,
    defaultValues: { studentId: "", subjectId: "", value: 0, term: "T1", date: "" },
    fields: [
      { name: "studentId", label: "Élève", type: "select",
        options: students.map((s) => ({ value: s.id, label: `${s.firstName} ${s.lastName} (${s.classroom})` })) },
      { name: "subjectId", label: "Matière", type: "select",
        options: subjects.map((s) => ({ value: s.id, label: s.name })) },
      { name: "value", label: "Note /20", type: "number" },
      { name: "term", label: "Trimestre", type: "select",
        options: [{ value: "T1", label: "T1" }, { value: "T2", label: "T2" }, { value: "T3", label: "T3" }] },
      { name: "date", label: "Date", type: "date", span: 2 },
    ],
  }), [students, subjects]);

  const studentName = (id) => {
    const s = students.find((x) => x.id === id);
    return s ? `${s.firstName} ${s.lastName}` : "—";
  };
  const subjectName = (id) => subjects.find((s) => s.id === id)?.name || "—";

  return (
    <CrudTable
      title="Notes" subtitle="Saisie et suivi des évaluations"
      resource={grades} FormComponent={Form} newLabel="Nouvelle note"
      canWrite={["ADMIN", "CENSEUR", "ENSEIGNANT"]}
      columns={[
        { key: "student", header: "Élève", render: (r) => studentName(r.studentId) },
        { key: "subject", header: "Matière", render: (r) => subjectName(r.subjectId) },
        { key: "value", header: "Note /20" },
        { key: "term", header: "Trimestre" },
        { key: "date", header: "Date" },
      ]}
    />
  );
}
