import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useStudents } from "@/hooks/useStudents";

const schema = z.object({
  registration_number: z.string().min(1, "Matricule requis"),
  username: z.string().min(1, "Nom d'utilisateur requis"),
  first_name: z.string().min(1, "Prénom requis"),
  last_name: z.string().min(1, "Nom requis"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  classroom: z.string().min(1, "Classe requise"),
  gender: z.enum(["M", "F"]),
  birth_date: z.string().optional().or(z.literal("")),
});

const Form = makeForm({
  schema,
  defaultValues: {
    registration_number: "", username: "", first_name: "", last_name: "", email: "", classroom: "", gender: "M", birth_date: "",
  },
  fields: [
    { name: "registration_number", label: "Matricule" },
    { name: "username", label: "Nom d'utilisateur" },
    { name: "first_name", label: "Prénom" },
    { name: "last_name", label: "Nom" },
    { name: "email", label: "Email" },
    { name: "classroom", label: "Classe" },
    { name: "gender", label: "Genre", type: "select", options: [{ value: "M", label: "Masculin" }, { value: "F", label: "Féminin" }] },
    { name: "birth_date", label: "Date de naissance", type: "date" },
  ],
});

function getUserDetails(item = {}) {
  item = item || {};
  const user = item.user_details || {};
  return {
    username: user.username || item.username || "",
    first_name: user.first_name || item.first_name || item.firstName || "",
    last_name: user.last_name || item.last_name || item.lastName || "",
    email: user.email || item.email || "",
  };
}

function getStudentFormInitial(initial = {}) {
  const user = getUserDetails(initial);
  return {
    registration_number: initial.registration_number || initial.matricule || "",
    ...user,
    classroom: initial.classroom || "",
    gender: initial.gender || "M",
    birth_date: initial.birth_date || initial.birthDate || "",
  };
}

function StudentForm({ initial, onSubmit, submitting }) {
  return <Form initial={getStudentFormInitial(initial)} onSubmit={onSubmit} submitting={submitting} />;
}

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
        { key: "registration_number", header: "Matricule", render: (r) => r.registration_number || r.matricule || "—" },
        { key: "name", header: "Nom complet", render: (r) => {
          const user = getUserDetails(r);
          return `${user.first_name} ${user.last_name}`.trim() || user.username || "—";
        } },
        { key: "email", header: "Email", render: (r) => getUserDetails(r).email || "—" },
        { key: "classroom", header: "Classe", render: (r) => r.classroom || "—" },
        { key: "gender", header: "Genre", render: (r) => r.gender === "MALE" ? "Masculin" : "Féminin" },
        { key: "birth_date", header: "Naissance", render: (r) => r.birth_date || r.birthDate || "—" },
      ]}
    />
  );
}
