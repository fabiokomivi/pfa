import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useTeachers } from "@/hooks/useTeachers";

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  subject: z.string().min(1),
  phone: z.string().optional().or(z.literal("")),
});
const Form = makeForm({
  schema,
  defaultValues: { firstName: "", lastName: "", subject: "", phone: "" },
  fields: [
    { name: "firstName", label: "Prénom" },
    { name: "lastName", label: "Nom" },
    { name: "subject", label: "Matière principale", span: 2 },
    { name: "phone", label: "Téléphone", span: 2 },
  ],
});
export default function TeachersPage() {
  const teachers = useTeachers();
  return (
    <CrudTable title="Enseignants" subtitle="Corps enseignant"
      resource={teachers} FormComponent={Form} newLabel="Nouvel enseignant"
      columns={[
        { key: "name", header: "Nom", render: (r) => `${r.firstName} ${r.lastName}` },
        { key: "subject", header: "Matière" },
        { key: "phone", header: "Téléphone" },
      ]}
    />
  );
}
