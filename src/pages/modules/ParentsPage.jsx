import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useParents } from "@/hooks/useParents";

// Form schema uses the field names produced by the form (snake_case)
const schema = z.object({
  username: z.string().min(1),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  telephone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
});

const Form = makeForm({
  schema,
  defaultValues: { username: "", first_name: "", last_name: "", telephone: "", email: "" },
  fields: [
    { name: "username", label: "Nom d'utilisateur" },
    { name: "first_name", label: "Prénom" },
    { name: "last_name", label: "Nom" },
    { name: "telephone", label: "Téléphone" },
    { name: "email", label: "Email" },
  ],
});

function getUserDetails(item = {}) {
  item = item || {};
  const ud = item.user_details || {};
  return {
    username: ud.username || item.username || ud.user_name || item.user_name || "",
    first_name: ud.first_name || item.firstName || item.first_name || "",
    last_name: ud.last_name || item.lastName || item.last_name || "",
    email: ud.email || item.email || "",
  };
}

function getParentFormInitial(initial = {}) {
  const user = getUserDetails(initial);
  return {
    username: user.username,
    first_name: user.first_name,
    last_name: user.last_name,
    telephone: initial.telephone || initial.phone || "",
    email: user.email,
  };
}

function ParentForm({ initial, onSubmit, submitting }) {
  return <Form initial={getParentFormInitial(initial)} onSubmit={onSubmit} submitting={submitting} />;
}

export default function ParentsPage() {
  const parents = useParents();
  return (
    <CrudTable
      title="Parents d'élèves"
      resource={parents}
      FormComponent={ParentForm}
      newLabel="Nouveau parent"
      columns={[
        {
          key: "name",
          header: "Nom",
          render: (r) => {
            const u = getUserDetails(r);
            const name = `${u.first_name || u.username || "—"} ${u.last_name || ""}`.trim();
            return name || "—";
          },
        },
        { key: "telephone", header: "Téléphone", render: (r) => r.telephone || r.phone || "—" },
        { key: "email", header: "Email", render: (r) => getUserDetails(r).email || "—" },
      ]}
    />
  );
}
