import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useStudents } from "@/hooks/useStudents";

const schema = z.object({
  matricule: z.string().min(1, "Requis"),
  firstName: z.string().min(1, "Requis"),
  lastName: z.string().min(1, "Requis"),
  classroom: z.string().min(1, "Requis"),
  gender: z.enum(["M", "F"]),
  birthDate: z.string().optional().or(z.literal("")),
});

const StudentForm = makeForm({
  schema,
  defaultValues: { matricule: "", firstName: "", lastName: "", classroom: "", gender: "M", birthDate: "" },
  fields: [
    { name: "matricule", label: "Matricule" },
    { name: "classroom", label: "Classe", placeholder: "3e A, Tle D..." },
    { name: "firstName", label: "Prénom" },
    { name: "lastName", label: "Nom" },
    { name: "gender", label: "Genre", type: "select", options: [{ value: "M", label: "Masculin" }, { value: "F", label: "Féminin" }] },
    { name: "birthDate", label: "Date de naissance", type: "date" },
  ],
});

export default function StudentsPage() {
  const students = useStudents();
  return (
    <CrudTable
      title="Élèves"
      subtitle="Fichiers des élèves inscrits"
      resource={students}
      FormComponent={StudentForm}
      newLabel="Nouvel élève"
      columns={[
        { key: "matricule", header: "Matricule" },
        { key: "name", header: "Nom complet", render: (r) => `${r.firstName} ${r.lastName}` },
        { key: "classroom", header: "Classe" },
        { key: "gender", header: "Genre", render: (r) => r.gender === "M" ? "Masculin" : "Féminin" },
        { key: "birthDate", header: "Naissance" },
      ]}
    />
  );
}
