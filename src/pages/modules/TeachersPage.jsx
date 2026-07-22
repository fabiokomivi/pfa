import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useTeachers } from "@/hooks/useTeachers";

const schema = z.object({
  username: z.string().min(1, "Nom d'utilisateur requis"),
  first_name: z.string().min(1, "Prénom requis"),
  last_name: z.string().min(1, "Nom requis"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  specialty: z.string().min(1, "Matière requise"),
  telephone: z.string().optional().or(z.literal("")),
});

const Form = makeForm({
  schema,
  defaultValues: { username: "", first_name: "", last_name: "", email: "", specialty: "", telephone: "" },
  fields: [
    { name: "username", label: "Nom d'utilisateur" },
    { name: "first_name", label: "Prénom" },
    { name: "last_name", label: "Nom" },
    { name: "email", label: "Email" },
    { name: "specialty", label: "Matière principale", span: 2 },
    { name: "telephone", label: "Téléphone", span: 2 },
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

function getTeacherFormInitial(initial = {}) {
  return {
    ...getUserDetails(initial),
    specialty: initial?.specialty || "",
    telephone: initial?.telephone || "",
  };
}

function TeacherForm({ initial, onSubmit, submitting }) {
  return <Form initial={getTeacherFormInitial(initial)} onSubmit={onSubmit} submitting={submitting} />;
}

export default function TeachersPage() {
  const teachers = useTeachers();
  return (
    <CrudTable
      title="Enseignants"
      subtitle="Corps enseignant"
      resource={teachers}
      FormComponent={TeacherForm}
      newLabel="Nouvel enseignant"
      columns={[
        { key: "name", header: "Nom", render: (r) => {
          const user = getUserDetails(r);
          return `${user.first_name} ${user.last_name}`.trim() || user.username || "—";
        } },
        { key: "email", header: "Email", render: (r) => getUserDetails(r).email || "—" },
        { key: "specialty", header: "Matière", render: (r) => r.specialty || r.subject || "—" },
        { key: "telephone", header: "Téléphone", render: (r) => r.telephone || r.phone || "—" },
      ]}
    />
  );
}
