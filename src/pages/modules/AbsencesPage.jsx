import { useMemo } from "react";
import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useAbsences } from "@/hooks/useAbsences";
import { useStudents } from "@/hooks/useStudents";

const schema = z.object({
  studentId: z.string().min(1),
  date: z.string().min(1),
  justified: z.enum(["true", "false"]).transform((v) => v === "true"),
  motif: z.string().optional().or(z.literal("")),
});

export default function AbsencesPage() {
  const absences = useAbsences();
  const { items: students } = useStudents();
  const Form = useMemo(() => makeForm({
    schema,
    defaultValues: { studentId: "", date: "", justified: "false", motif: "" },
    fields: [
      { name: "studentId", label: "Élève", type: "select",
        options: students.map((s) => ({ value: s.id, label: `${s.firstName} ${s.lastName}` })), span: 2 },
      { name: "date", label: "Date", type: "date" },
      { name: "justified", label: "Justifiée ?", type: "select",
        options: [{ value: "false", label: "Non" }, { value: "true", label: "Oui" }] },
      { name: "motif", label: "Motif", span: 2 },
    ],
  }), [students]);

  const studentName = (id) => {
    const s = students.find((x) => x.id === id);
    return s ? `${s.firstName} ${s.lastName}` : "—";
  };
  return (
    <CrudTable title="Absences" subtitle="Registre disciplinaire"
      resource={absences} FormComponent={Form} newLabel="Nouvelle absence"
      canWrite={["ADMIN", "CENSEUR", "ENSEIGNANT"]}
      columns={[
        { key: "student", header: "Élève", render: (r) => studentName(r.studentId) },
        { key: "date", header: "Date" },
        { key: "justified", header: "Justifiée", render: (r) => r.justified ? "Oui" : "Non" },
        { key: "motif", header: "Motif" },
      ]}
    />
  );
}
