import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useParents } from "@/hooks/useParents";

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
});
const Form = makeForm({
  schema,
  defaultValues: { firstName: "", lastName: "", phone: "", email: "" },
  fields: [
    { name: "firstName", label: "Prénom" },
    { name: "lastName", label: "Nom" },
    { name: "phone", label: "Téléphone" },
    { name: "email", label: "Email" },
  ],
});
export default function ParentsPage() {
  const parents = useParents();
  return (
    <CrudTable title="Parents d'élèves" resource={parents} FormComponent={Form} newLabel="Nouveau parent"
      columns={[
        { key: "name", header: "Nom", render: (r) => `${r.firstName} ${r.lastName}` },
        { key: "phone", header: "Téléphone" },
        { key: "email", header: "Email" },
      ]}
    />
  );
}
