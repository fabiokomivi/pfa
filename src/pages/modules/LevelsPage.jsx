import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useLevels } from "@/hooks/useLevels";

const schema = z.object({
  name: z.string().min(1, "Nom requis"),
  description: z.string().min(1, "Description requise"),
});

const Form = makeForm({
  schema,
  defaultValues: { name: "", description: "" },
  fields: [
    { name: "name", label: "Nom du niveau", span: 2, placeholder: "Ex: 6e, 5e, Tle..." },
    { name: "description", label: "Description", span: 2, placeholder: "Description du niveau" },
  ],
});

export default function LevelsPage() {
  const levels = useLevels();
  return (
    <CrudTable
      title="Niveaux"
      subtitle="Gestion des niveaux scolaires"
      resource={levels}
      FormComponent={Form}
      newLabel="Nouveau niveau"
      canWrite={["ADMIN"]}
      columns={[
        { key: "name", header: "Nom" },
        { key: "description", header: "Description" },
      ]}
    />
  );
}
