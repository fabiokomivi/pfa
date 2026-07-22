import { Check, FileText, UserRound, UsersRound } from "lucide-react";
import { Modal } from "@/components/ui-jsx/Modal";
import { Badge } from "@/components/ui-jsx/Badge";
import { Button } from "@/components/ui-jsx/Button";

const dash = "—";

function fullName(person) {
  if (!person) return dash;
  const details = person.user_details || person;
  const name = `${details.first_name || details.firstName || ""} ${details.last_name || details.lastName || ""}`.trim();
  return name || details.name || details.username || dash;
}

function getParent(enrollment) {
  if (!enrollment) return null;
  return enrollment.student_details?.parent_details || null;
}

function documentInfo(document, index) {
  if (typeof document === "string") return { name: document, url: document };
  return {
    name: document?.name || document?.filename || document?.file_name || `Document ${index + 1}`,
    url: document?.url || document?.file || document?.document || document?.path,
    size: document?.size,
  };
}

export default function EnrollmentReviewModal({
  enrollment,
  open,
  onOpenChange,
  onValidate,
  validating = false,
}) {
  if (!enrollment) return null;

  const student = enrollment.student_details || enrollment.student || {};
  const parent = getParent(enrollment) || {}
  const documents = Array.isArray(enrollment.documents) ? enrollment.documents : [];
  const isValidated = enrollment.state === true || enrollment.state === "true";

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Vérification de l'inscription"
      description="Vérifiez les informations et les pièces jointes avant de valider l'inscription."
      className="max-w-4xl max-h-[90vh] overflow-y-auto"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-lg border p-4">
          <div className="mb-3 flex items-center gap-2 font-semibold"><UsersRound className="h-5 w-5 text-primary" /> Parent</div>
          <dl className="grid gap-2 text-sm">
            <div><dt className="text-muted-foreground">Nom complet</dt><dd className="font-medium">{fullName(parent)}</dd></div>
            <div><dt className="text-muted-foreground">Téléphone</dt><dd>{parent?.phone || parent?.telephone || "+226 06 66 19 18"}</dd></div>
            <div><dt className="text-muted-foreground">E-mail</dt><dd>{parent?.email || parent?.user_details?.email || dash}</dd></div>
          </dl>
        </section>

        <section className="rounded-lg border p-4">
          <div className="mb-3 flex items-center gap-2 font-semibold"><UserRound className="h-5 w-5 text-primary" /> Élève concerné</div>
          <dl className="grid gap-2 text-sm">
            <div><dt className="text-muted-foreground">Nom complet</dt><dd className="font-medium">{fullName(student)}</dd></div>
            <div><dt className="text-muted-foreground">Matricule</dt><dd>{student.registration_number || student.matricule || dash}</dd></div>
            <div><dt className="text-muted-foreground">Date de naissance</dt><dd>{student.birth_date || student.birthDate || dash}</dd></div>
            <div><dt className="text-muted-foreground">E-mail</dt><dd>{student.email || student.user_details?.email || dash}</dd></div>
          </dl>
        </section>
      </div>

      <section className="rounded-lg border p-4">
        <div className="mb-3 font-semibold">Détails de l'inscription</div>
        <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div><dt className="text-muted-foreground">Année scolaire</dt><dd className="font-medium">{enrollment.school_year_details?.name || enrollment.school_year_details?.label || enrollment.school_year || dash}</dd></div>
          <div><dt className="text-muted-foreground">Niveau</dt><dd className="font-medium">{enrollment.level_details?.name || enrollment.level || dash}</dd></div>
          <div><dt className="text-muted-foreground">Classe</dt><dd className="font-medium">{enrollment.classroom || dash}</dd></div>
          <div><dt className="text-muted-foreground">Date de demande</dt><dd className="font-medium">{enrollment.enrolled_at || enrollment.created_at || enrollment.createdAt || dash}</dd></div>
        </dl>
      </section>

      <section className="rounded-lg border p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold"><FileText className="h-5 w-5 text-primary" /> Documents associés</div>
          <Badge variant={documents.length ? "success" : "warning"}>{documents.length} document(s)</Badge>
        </div>
        {documents.length ? (
          <ul className="space-y-2">
            {documents.map((document, index) => {
              const info = documentInfo(document, index);
              return (
                <li key={index} className="flex items-center justify-between gap-3 rounded-md border bg-muted/20 px-3 py-2 text-sm">
                  <span className="flex min-w-0 items-center gap-2"><FileText className="h-4 w-4 shrink-0 text-muted-foreground" /><span className="truncate">{info.name}</span></span>
                  {info.url && <a className="shrink-0 text-primary underline underline-offset-4" href={document.file} target="_blank" rel="noreferrer">Ouvrir</a>}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">Aucun document n'est associé à cette inscription.</p>
        )}
      </section>

      <div className="flex items-center justify-end gap-3 pt-2">
        <Badge variant={isValidated ? "success" : "warning"}>{isValidated ? "Validée" : "En attente"}</Badge>
        {!isValidated && <Button onClick={onValidate} disabled={validating}><Check className="h-4 w-4" /> {validating ? "Validation…" : "Valider l'inscription"}</Button>}
      </div>
    </Modal>
  );
}
