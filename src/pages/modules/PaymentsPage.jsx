import { useMemo } from "react";
import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { usePayments } from "@/hooks/usePayments";
import { useStudents } from "@/hooks/useStudents";

const schema = z.object({
  studentId: z.string().min(1),
  amount: z.number().min(1),
  method: z.enum(["ESPECES", "MOBILE_MONEY", "VIREMENT", "CHEQUE"]),
  description: z.string().optional().or(z.literal("")),
  date: z.string().optional().or(z.literal("")),
});

export default function PaymentsPage() {
  const payments = usePayments();
  const { items: students } = useStudents();
  const Form = useMemo(() => makeForm({
    schema,
    defaultValues: { studentId: "", amount: 0, method: "ESPECES", description: "", date: "" },
    fields: [
      { name: "studentId", label: "Élève", type: "select",
        options: students.map((s) => ({ value: s.id, label: `${s.firstName} ${s.lastName}` })), span: 2 },
      { name: "amount", label: "Montant (FCFA)", type: "number" },
      { name: "method", label: "Moyen", type: "select",
        options: [
          { value: "ESPECES", label: "Espèces" },
          { value: "MOBILE_MONEY", label: "Mobile Money" },
          { value: "VIREMENT", label: "Virement" },
          { value: "CHEQUE", label: "Chèque" },
        ] },
      { name: "description", label: "Description", span: 2 },
      { name: "date", label: "Date", type: "date", span: 2 },
    ],
  }), [students]);

  const studentName = (id) => {
    const s = students.find((x) => x.id === id);
    return s ? `${s.firstName} ${s.lastName}` : "—";
  };
  return (
    <CrudTable title="Paiements" subtitle="Suivi des règlements de scolarité"
      resource={payments} FormComponent={Form} newLabel="Nouveau paiement"
      columns={[
        { key: "student", header: "Élève", render: (r) => studentName(r.studentId) },
        { key: "amount", header: "Montant", render: (r) => `${Number(r.amount).toLocaleString("fr-FR")} FCFA` },
        { key: "method", header: "Moyen" },
        { key: "description", header: "Description" },
        { key: "date", header: "Date" },
      ]}
    />
  );
}
