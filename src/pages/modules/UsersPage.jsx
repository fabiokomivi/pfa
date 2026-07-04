import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useUsers } from "@/hooks/useUsers";
import { ROLE_LABELS } from "@/lib/roles";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(3),
  role: z.enum(["ADMIN", "CENSEUR", "ENSEIGNANT", "ELEVE", "PARENT"]),
});
const Form = makeForm({
  schema,
  defaultValues: { name: "", email: "", password: "", role: "ENSEIGNANT" },
  fields: [
    { name: "name", label: "Nom complet", span: 2 },
    { name: "email", label: "Email" },
    { name: "password", label: "Mot de passe" },
    { name: "role", label: "Rôle", type: "select", span: 2,
      options: Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label })) },
  ],
});
export default function UsersPage() {
  const users = useUsers();
  return (
    <CrudTable title="Utilisateurs & rôles" subtitle="Gestion des accès à la plateforme"
      resource={users} FormComponent={Form} newLabel="Nouvel utilisateur"
      canWrite={["ADMIN"]}
      columns={[
        { key: "name", header: "Nom" },
        { key: "email", header: "Email" },
        { key: "role", header: "Rôle", render: (r) => ROLE_LABELS[r.role] || r.role },
      ]}
    />
  );
}
