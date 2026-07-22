import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useSubjects } from "@/hooks/useSubjects";

const schema = z.object({
  name: z.string().min(1),
  code: z.string().min(1).max(20),
});
const Form = makeForm({
  schema,
  defaultValues: { name: "", code: "" },
  fields: [
    { name: "name", label: "Nom de la matière", span: 2 },
    { name: "code", label: "Code", span: 2 },
  ],
});
export default function SubjectsPage() {
  const subjects = useSubjects();
  return (
    <CrudTable title="Matières" resource={subjects} FormComponent={Form} newLabel="Nouvelle matière"
      columns={[
        { key: "name", header: "Nom" },
        { key: "code", header: "Code" },
      ]}
    />
  );
}
