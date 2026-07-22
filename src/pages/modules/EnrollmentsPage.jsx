import { useMemo, useState, useEffect } from "react";
import CrudTable from "@/components/CrudTable";
import { makeForm, z } from "@/components/FormFactory";
import { useEnrollments } from "@/hooks/useEnrollments";
import { useStudents } from "@/hooks/useStudents";
import { useParents } from "@/hooks/useParents";
import { useSchoolYears } from "@/hooks/useSchoolYears";
import { useLevels } from "@/hooks/useLevels";
import { Badge } from "@/components/ui-jsx/Badge";
import { Card, CardContent } from "@/components/ui-jsx/Card";
import { Label, Select } from "@/components/ui-jsx/Form";
import { Check } from "lucide-react";
import { Button } from "@/components/ui-jsx/Button";
import EnrollmentReviewModal from "@/components/EnrollmentReviewModal";

const schema = z.object({
  student: z.string().min(1, "Élève requis"),
  school_year: z.string().min(1, "Année scolaire requise"),
  level: z.string().min(1, "Niveau requis"),
  classroom: z.string().optional().or(z.literal("")),
  state: z.enum(["true", "false"]),
  enrolled_at: z.string().min(1, "Date requise"),
});

function getStudentLabel(s) {
  if (!s) return "—";
  const first = s.user_details?.first_name || s.firstName || "";
  const last = s.user_details?.last_name || s.lastName || "";
  const name = `${first} ${last}`.trim();
  return name || s.user_details?.username || s.registration_number || s.id;
}

function getEnrollmentStudentName(row) {
  const details = row.student_details;
  if (!details) return "—";
  const first = details.user_details?.first_name || "";
  const last = details.user_details?.last_name || "";
  const name = `${first} ${last}`.trim();
  return name || details.user_details?.username || details.registration_number || row.student;
}

export default function EnrollmentsPage() {
  const enrollments = useEnrollments();
  const { items: students } = useStudents();
  const { items: parents } = useParents();
  const schoolYears = useSchoolYears();
  const levels = useLevels();

  const [yearFilter, setYearFilter] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [reviewingEnrollment, setReviewingEnrollment] = useState(null);
  const [validating, setValidating] = useState(false);

  useEffect(() => {
    if (!yearFilter && schoolYears.items.length) {
      const current = schoolYears.items.find((y) => y.current) || schoolYears.items[0];
      setYearFilter(String(current.id));
    }
  }, [schoolYears.items, yearFilter]);

  const Form = useMemo(() => makeForm({
    schema,
    defaultValues: { student: "", school_year: yearFilter || "", level: "", classroom: "", state: "false", enrolled_at: "" },
    fields: [
      { name: "student", label: "Élève", type: "select",
        options: students.map((s) => ({ value: String(s.id), label: getStudentLabel(s) })), span: 2 },
      { name: "school_year", label: "Année scolaire", type: "select",
        options: schoolYears.items.map((y) => ({ value: String(y.id), label: y.label })) },
      { name: "level", label: "Niveau", type: "select",
        options: levels.items.map((l) => ({ value: String(l.id), label: l.name })) },
      { name: "classroom", label: "Classe" },
      { name: "state", label: "Statut", type: "select",
        options: [{ value: "true", label: "Validée" }, { value: "false", label: "En attente" }] },
      { name: "enrolled_at", label: "Date", type: "date" },
    ],
  }), [students, schoolYears.items, levels.items, yearFilter]);

  const yearLabel = (id) => schoolYears.items.find((y) => String(y.id) === String(id))?.name || "—";

  const filtered = {
    ...enrollments,
    items: enrollments.items.filter((r) => {
      const matchYear = yearFilter ? String(r.school_year) === String(yearFilter) : true;
      const matchLevel = levelFilter ? String(r.level) === String(levelFilter) : true;
      return matchYear && matchLevel;
    }),
  };

  const getParent = (enrollment) => {
    const student = enrollment.student_details || {};
    const parentId = enrollment.parent || student.parent || student.parent_id || student.parentId;
    return parents.find((parent) => String(parent.id) === String(parentId));
  };

  const validateEnrollment = async () => {
    if (!reviewingEnrollment || reviewingEnrollment.state) return;
    setValidating(true);
    try {
      await enrollments.update(reviewingEnrollment.id, { ...reviewingEnrollment, state: true });
      setReviewingEnrollment(null);
    } finally {
      setValidating(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 flex flex-wrap items-end gap-4">
          <div className="space-y-1.5 max-w-xs w-full">
            <Label>Année scolaire</Label>
            <Select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
              <option value="">Toutes les années</option>
              {schoolYears.items.map((y) => (
                <option key={y.id} value={String(y.id)}>
                  {y.name} {y.current ? "(courante)" : ""}
                </option>
              ))}
            </Select>
          </div>
          <div className="space-y-1.5 max-w-xs w-full">
            <Label>Niveau</Label>
            <Select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
              <option value="">Tous les niveaux</option>
              {levels.items.map((l) => (
                <option key={l.id} value={String(l.id)}>
                  {l.name}
                </option>
              ))}
            </Select>
          </div>
        </CardContent>
      </Card>

      <CrudTable
        title="Inscriptions"
        subtitle="Gestion des inscriptions par année et niveau"
        resource={filtered}
        FormComponent={Form}
        newLabel="Nouvelle inscription"
        canWrite={["ADMIN"]}
        canCreate={false}
        canEdit={false}
        renderActions={(row) => !row.state && (
          <Button
            variant="ghost"
            onClick={() => setReviewingEnrollment(row)}
            aria-label="Examiner l'inscription"
          >
            <Check className="h-4 w-4 text-green-600" /> Examiner
          </Button>
        )}
        columns={[
          { key: "student", header: "Élève", render: (r) => getEnrollmentStudentName(r) },
          { key: "school_year", header: "Année", render: (r) => yearLabel(r.school_year) },
          { key: "level", header: "Niveau", render: (r) => r.level_details?.name || "—" },
          { key: "classroom", header: "Classe", render: (r) => r.classroom || "—" },
          { key: "state", header: "Statut", render: (r) => (
            <Badge variant={r.state ? "success" : "warning"}>
              {r.state ? "Validée" : "En attente"}
            </Badge>
          )},
          { key: "enrolled_at", header: "Date" },
        ]}
      />

      <EnrollmentReviewModal
        enrollment={reviewingEnrollment}
        parent={reviewingEnrollment ? getParent(reviewingEnrollment) : null}
        open={Boolean(reviewingEnrollment)}
        onOpenChange={(open) => !open && setReviewingEnrollment(null)}
        onValidate={validateEnrollment}
        validating={validating}
      />
    </div>
  );
}
