import { useMemo } from "react";
import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useSchedule } from "@/hooks/useSchedule";
import { useSubjects } from "@/hooks/useSubjects";
import { useTeachers } from "@/hooks/useTeachers";

const schema = z.object({
  classroom: z.string().min(1),
  subjectId: z.string().min(1),
  teacherId: z.string().min(1),
  day: z.enum(["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]),
  start: z.string().min(1),
  end: z.string().min(1),
});

export default function SchedulePage() {
  const schedule = useSchedule();
  const { items: subjects } = useSubjects();
  const { items: teachers } = useTeachers();

  const Form = useMemo(() => makeForm({
    schema,
    defaultValues: { classroom: "", subjectId: "", teacherId: "", day: "Lundi", start: "08:00", end: "10:00" },
    fields: [
      { name: "classroom", label: "Classe" },
      { name: "day", label: "Jour", type: "select",
        options: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"].map((d) => ({ value: d, label: d })) },
      { name: "subjectId", label: "Matière", type: "select",
        options: subjects.map((s) => ({ value: s.id, label: s.name })) },
      { name: "teacherId", label: "Enseignant", type: "select",
        options: teachers.map((t) => ({ value: t.id, label: `${t.firstName} ${t.lastName}` })) },
      { name: "start", label: "Début", type: "time" },
      { name: "end", label: "Fin", type: "time" },
    ],
  }), [subjects, teachers]);

  return (
    <CrudTable title="Emploi du temps" resource={schedule} FormComponent={Form} newLabel="Nouveau créneau"
      columns={[
        { key: "day", header: "Jour" },
        { key: "hour", header: "Horaire", render: (r) => `${r.start} — ${r.end}` },
        { key: "classroom", header: "Classe" },
        { key: "subject", header: "Matière", render: (r) => subjects.find((s) => s.id === r.subjectId)?.name || "—" },
        { key: "teacher", header: "Enseignant", render: (r) => {
          const t = teachers.find((x) => x.id === r.teacherId);
          return t ? `${t.firstName} ${t.lastName}` : "—";
        } },
      ]}
    />
  );
}
