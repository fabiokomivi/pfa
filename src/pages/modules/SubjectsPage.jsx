import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useSubjects } from "@/hooks/useSubjects";

const schema = z.object({
  name: z.string().min(1),
  coefficient: z.number().min(1).max(10),
});
const Form = makeForm({
  schema,
  defaultValues: { name: "", coefficient: 1 },
  fields: [
    { name: "name", label: "Nom de la matière", span: 2 },
    { name: "coefficient", label: "Coefficient", type: "number", span: 2 },
  ],
});
export default function SubjectsPage() {
  const subjects = useSubjects();
  return (
    <CrudTable title="Matières" resource={subjects} FormComponent={Form} newLabel="Nouvelle matière"
      columns={[
        { key: "name", header: "Nom" },
        { key: "coefficient", header: "Coefficient" },
      ]}
    />
  );
}
