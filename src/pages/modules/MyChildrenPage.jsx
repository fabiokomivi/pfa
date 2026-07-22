import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, FileText, Trash2, UploadCloud, CheckCircle, XCircle, Clock, BookOpen, Calendar } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/ui-jsx/PageBits";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { Button } from "@/components/ui-jsx/Button";
import { Input, Label, Select } from "@/components/ui-jsx/Form";
import { Modal } from "@/components/ui-jsx/Modal";
import { Badge } from "@/components/ui-jsx/Badge";
import { useAuth } from "@/contexts/AuthContext";
import { useStudents } from "@/hooks/useStudents";
import { useGrades } from "@/hooks/useGrades";
import { useAbsences } from "@/hooks/useAbsences";
import { usePayments } from "@/hooks/usePayments";
import { useLevels } from "@/hooks/useLevels";
import { useSchoolYears } from "@/hooks/useSchoolYears";
import { useEnrollments } from "@/hooks/useEnrollments";

const MAX_DOCS = 3;
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

const schema = z.object({
  first_name: z.string().trim().min(2, "Prénom requis").max(60),
  last_name: z.string().trim().min(2, "Nom requis").max(60),
  birth_date: z.string().min(1, "Date de naissance requise"),
  email: z.string().trim().email("Email invalide").max(120),
  gender: z.enum(["MALE", "FEMALE"], "Genre requis"),
  telephone: z
    .string()
    .trim()
    .min(8, "Téléphone invalide")
    .max(20)
    .regex(/^[+0-9 ]+$/, "Chiffres uniquement"),
  school_year: z.string().min(1, "Année requise"),
  level: z.string().min(1, "Niveau requis"),
});

function EnrollmentForm({ onSubmitted, onCancel }) {
  const { user } = useAuth();
  const { items: levels } = useLevels();
  const { items: schoolYears } = useSchoolYears();
  const { create } = useEnrollments({ autoLoad: false });
  const currentYear = schoolYears.find((y) => y.current);
  const [documents, setDocuments] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: "",
      last_name: "",
      birth_date: "",
      email: "",
      telephone: "",
      school_year: currentYear?.id || "",
      level: "",
      gender: "MALE",
    },
  });

  const onFiles = (e) => {
    const files = Array.from(e.target.files || []);
    const remaining = MAX_DOCS - documents.length;
    if (remaining <= 0) {
      toast.error(`Maximum ${MAX_DOCS} documents`);
      return;
    }
    const accepted = [];
    for (const f of files.slice(0, remaining)) {
      if (f.size > MAX_SIZE) {
        toast.error(`${f.name} dépasse 5 Mo`);
        continue;
      }
      accepted.push({ name: f.name, size: f.size, type: f.type, file: f });
    }
    setDocuments((prev) => [...prev, ...accepted]);
    e.target.value = "";
  };

  const removeDoc = (idx) => setDocuments((prev) => prev.filter((_, i) => i !== idx));

  const submit = async (values) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined && value !== null) formData.append(key, value);
      });

      formData.append("parent", user?.id);
      formData.append("createdAt", new Date().toISOString());
      documents.forEach((document) => {
        formData.append("documents", document.file, document.name);
      });
      console.log(formData)
      await create(formData);
      onSubmitted?.();
    } catch {
      /* toast déjà géré */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Prénom</Label>
          <Input {...register("first_name")} />
          {errors.first_name && <p className="text-xs text-destructive">{errors.first_name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Nom</Label>
          <Input {...register("last_name")} />
          {errors.last_name && <p className="text-xs text-destructive">{errors.last_name.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Date de naissance</Label>
          <Input type="date" {...register("birth_date")} />
          {errors.birth_date && <p className="text-xs text-destructive">{errors.birth_date.message}</p>}
        </div>
       
        <div className="space-y-1.5">
          <Label>Genre</Label>
          <Select {...register("gender")}>
            <option value="MALE">Masculin</option>
            <option value="FEMALE">Féminin</option>
          </Select>
          {errors.gender && <p className="text-xs text-destructive">{errors.gender.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input type="email" {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Téléphone</Label>
          <Input {...register("telephone")} placeholder="+226 70 00 00 00" />
          {errors.telephone && <p className="text-xs text-destructive">{errors.telephone.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Année scolaire</Label>
          <Select {...register("school_year")}>
            <option value="">— Choisir —</option>
            {schoolYears.map((y) => (
              <option key={y.id} value={y.id}>
                {y.name}
              </option>
            ))}
          </Select>
          {errors.school_year && <p className="text-xs text-destructive">{errors.school_year.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label>Niveau</Label>
          <Select {...register("level")}>
            <option value="">— Choisir —</option>
            {levels.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </Select>
          {errors.level && <p className="text-xs text-destructive">{errors.level.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Documents (max {MAX_DOCS})</Label>
        <label
          className={`flex flex-col items-center justify-center gap-2 rounded-md border border-dashed p-4 text-sm text-muted-foreground transition-colors ${
            documents.length >= MAX_DOCS ? "opacity-50" : "cursor-pointer hover:bg-muted/40"
          }`}
        >
          <UploadCloud className="h-5 w-5" />
          <span>Cliquez pour ajouter (PDF, image) — 5 Mo max</span>
          <input
            type="file"
            multiple
            className="hidden"
            accept=".pdf,image/*"
            disabled={documents.length >= MAX_DOCS}
            onChange={onFiles}
          />
        </label>
        {documents.length > 0 && (
          <ul className="space-y-1.5">
            {documents.map((d, i) => (
              <li key={i} className="flex items-center justify-between rounded-md border bg-card px-3 py-2 text-sm">
                <span className="flex items-center gap-2 truncate">
                  <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="truncate">{d.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {(d.size / 1024).toFixed(0)} Ko
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeDoc(i)}
                  className="text-muted-foreground hover:text-destructive"
                  aria-label="Retirer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Envoi…" : "Envoyer la demande"}
        </Button>
      </div>
    </form>
  );
}

export default function MyChildrenPage() {
  const { user } = useAuth();
  const { items: students } = useStudents();
  const { items: grades } = useGrades();
  const { items: absences } = useAbsences();
  const { items: payments } = usePayments();
  const { items: levels } = useLevels();
  const { items: schoolYears } = useSchoolYears();
  const { items: requests, reload } = useEnrollments();
  const [open, setOpen] = useState(false);

  const parentId = user?.parentId;
  const kids = useMemo(() => students.filter((s) => s.parentId === parentId), [students, parentId]);
  const myRequests = useMemo(
    () => requests.filter((r) => r.parentId === parentId || r.parentId === user?.id),
    [requests, parentId, user],
  );

  const currentYear = schoolYears.find((y) => y.current);
  const [filterYear, setFilterYear] = useState(currentYear?.id || "");
  const [filterLevel, setFilterLevel] = useState("");

  const filteredRequests = useMemo(() => {
    return myRequests.filter((r) => {
      const requestYearId = r.school_year_details?.id || r.school_year;
      const matchYear = !filterYear || String(requestYearId) === String(filterYear);
      const matchLevel = !filterLevel || String(r.level) === String(filterLevel);
      return matchYear && matchLevel;
    });
  }, [myRequests, filterYear, filterLevel]);
  const levelName = (id) => levels.find((l) => l.id === id)?.name || "—";
  const yearLabel = (id) => schoolYears.find((y) => y.id === id)?.name || "—";
  const statusVariant = (s) =>
    s === true ? "success" : s === false ? "warning" : "destructive";


  return (
    <div>
      <PageHeader
        title="Mes enfants"
        subtitle="Suivi scolaire et inscription"
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Inscrire un enfant
          </Button>
        }
      />

      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Label>Année</Label>
          <Select value={filterYear} onChange={(e) => setFilterYear(e.target.value)}>
            <option value="">— Toutes —</option>
            {schoolYears.map((y) => (
              <option key={y.id} value={y.id}>
                {y.name} {y.current ? "(courante)" : ""}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Label>Niveau</Label>
          <Select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}>
            <option value="">— Tous —</option>
            {levels.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </Select>
        </div>

        <div className="ml-auto">
          <Button variant="outline" onClick={() => { setFilterYear(""); setFilterLevel(""); }}>
            Réinitialiser
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {kids.map((k) => {
          const kGrades = grades.filter((g) => g.studentId === k.id);
          const avg = kGrades.length
            ? (kGrades.reduce((s, g) => s + Number(g.value), 0) / kGrades.length).toFixed(2)
            : "—";
          const kAbs = absences.filter((a) => a.studentId === k.id).length;
          const kPay = payments.filter((p) => p.studentId === k.id).reduce((s, p) => s + Number(p.amount), 0);
          return (
            <Card key={k.id}>
              <CardHeader>
                <CardTitle>
                  {k.user_details.first_name} {k.user_details.last_name}{" "}
                  <span className="text-sm font-normal text-muted-foreground">— {k.earliest_enrollment_level.name}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-4 text-sm">
                <div><div className="text-muted-foreground">Matricule</div><div className="font-medium">{k.registration_number}</div></div>
              </CardContent>
            </Card>
          );
        })}
        {kids.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              Aucun enfant rattaché à votre compte.
            </CardContent>
          </Card>
        )}

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Demandes d'inscription</h2>
          {filteredRequests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center text-muted-foreground">
                Aucune demande envoyée pour le moment.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredRequests.map((r) => {
                const isApproved = r.state === true;
                const isPending = r.state === false;
                const requestYearId = r.school_year_details?.id || r.school_year;
                const isCurrentYear = currentYear ? currentYear.id === requestYearId : false;
                const statusIcon = isApproved ? <CheckCircle className="h-5 w-5 text-green-500" /> : isPending ? <Clock className="h-5 w-5 text-amber-500" /> : <XCircle className="h-5 w-5 text-destructive" />;

                return (
                  <Card key={r.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-3 p-4">
                      <div className="mt-1">{statusIcon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-semibold truncate">
                              {r.student_details.user_details.first_name} {r.student_details.user_details.last_name}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1">Inscription {r.state === true ? "approuvée" : r.state === false ? "rejetée" : "en attente"}</p>
                          </div>
                          <Badge variant={statusVariant(r.state)} className="shrink-0">
                            {r.state === true ? "Approuvée" : r.state === false ? "En attente" : "Rejetée"}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <BookOpen className="h-4 w-4" />
                            <span>{levelName(r.level)}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{r.enrolled_at}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <FileText className="h-4 w-4" />
                            <span>{r.documents?.length || 0} document(s)</span>
                          </div>
                          {r.createdAt && (
                            <div className="flex items-center gap-1.5 text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>{new Date(r.createdAt).toLocaleDateString("fr-FR")}</span>
                            </div>
                          )}
                          
                        </div>
                        {isApproved && isCurrentYear && (
                          <div className="mt-3 rounded-md border border-green-400 bg-green-100 px-3 py-2 text-sm font-medium text-green-700">
                            Procéder au paiement
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Inscrire un enfant"
        description="Renseignez les informations et joignez jusqu'à 3 documents justificatifs."
      >
        <EnrollmentForm
          onCancel={() => setOpen(false)}
          onSubmitted={() => {
            setOpen(false);
            reload();
          }}
        />
      </Modal>
    </div>
  );
}
