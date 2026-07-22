import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Navigate, useNavigate } from "react-router-dom";
import { School, LogIn, UserPlus } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui-jsx/Button";
import { Input, Label } from "@/components/ui-jsx/Form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { Modal } from "@/components/ui-jsx/Modal";
import { parentsRepository } from "@/repository/parents.repository";
import { studentsRepository } from "@/repository/students.repository";
import { enrollmentsRepository } from "@/repository/enrollments.repository";
import { toast } from "sonner";
import { ROLES } from "@/lib/roles";
const schema = z.object({
  username: z.string().min(1, "Nom d'utilisateur trop court"),
  password: z.string().min(3, "Mot de passe trop court"),
});

const enrollSchema = z.object({
  first_name: z.string().min(1, "Requis"),
  last_name: z.string().min(1, "Requis"),
  username: z.string().min(1, "Requis"),
  password: z.string().min(1, "Requis"),
  telephone: z.string().min(1, "Requis"),
  email: z.string().email("Email invalide"),

});

const demoAccounts = [
  { role: "Administrateur", email: "admin@scolabf.bf", password: "admin" },
  { role: "Censeur", email: "censeur@scolabf.bf", password: "censeur" },
  { role: "Enseignant", email: "prof@scolabf.bf", password: "prof" },
  { role: "Élève", email: "eleve@scolabf.bf", password: "eleve" },
  { role: "Parent", email: "parent@scolabf.bf", password: "parent" },
];

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [openEnroll, setOpenEnroll] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { username: "", password: "" },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      await login(values.username, values.password);
      toast.success("Bienvenue !");
      navigate("/dashboard", { replace: true });
    } catch (e) {
      toast.error(e.response?.data?.message || "Connexion impossible");
    } finally {
      setSubmitting(false);
    }
  };

  const useDemo = (acc) => {
    setValue("username", acc.email);
    setValue("password", acc.password);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="hidden lg:flex flex-col justify-between p-10 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-destructive/30 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-accent text-accent-foreground grid place-items-center">
            <School className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xl font-semibold">ScolaBF</div>
            <div className="text-sm opacity-80">Gestion académique · Burkina Faso</div>
          </div>
        </div>
        <div className="relative">
          <h2 className="text-4xl font-bold leading-tight">
            La plateforme des <br /> établissements secondaires <br /> burkinabé.
          </h2>
          <p className="mt-4 max-w-md opacity-90">
            Inscriptions, notes, paiements, emploi du temps, absences — tout centralisé
            avec un accès dédié pour chaque acteur : administration, censeur, enseignants, élèves et parents.
          </p>
        </div>
        <div className="relative text-xs opacity-70">© {new Date().getFullYear()} ScolaBF</div>
      </div>

      <div className="flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Connexion</CardTitle>
            <CardDescription>Accédez à votre espace personnel</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label>Nom d'utilisateur</Label>
                <Input type="text" placeholder="Nom d'utilisateur" {...register("username")} />
                {errors.username && <p className="text-xs text-destructive">{errors.username.message}</p>}
              </div>
              <div className="space-y-2">
                <Label>Mot de passe</Label>
                <Input type="password" placeholder="••••••••" {...register("password")} />
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                <LogIn className="h-4 w-4" />
                {submitting ? "Connexion..." : "Se connecter"}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm">
              <button
                type="button"
                onClick={() => setOpenEnroll(true)}
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                <UserPlus className="h-4 w-4" />
                Je n'ai pas de compte
              </button>
            </div>

            
          </CardContent>
        </Card>
      </div>

      <ParentEnrollmentModal open={openEnroll} onOpenChange={setOpenEnroll} />
    </div>
  );
}

function ParentEnrollmentModal({ open, onOpenChange }) {
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(enrollSchema),
    defaultValues: {
      first_name: "", last_name: "", telephone: "", email: "",
      username: "", password: ""
    },
  });

  const onSubmit = async (v) => {
    setSubmitting(true);
    try {
      const { data: parent } = await parentsRepository.create({
        first_name: v.first_name,
        last_name: v.last_name,
        telephone: v.telephone,
        email: v.email,
        username: v.username,
        password: v.password,
        is_active: true,
        role: ROLES.PARENT,
      });

      toast.success("Compte créé avec succès ! Vous pouvez maintenant vous connecter.");
      reset();
      onOpenChange(false);
    } catch (e) {
      toast.error(e.response?.data?.message || "Compte non créé. Veuillez réessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldErr = (name) => errors[name] && <p className="text-xs text-destructive">{errors[name].message}</p>;

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Creation de compte parent"
      description="Renseignez vos informations."
      className="max-w-2xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
        <div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Prénom</Label>
              <Input {...register("first_name")} />
              {fieldErr("first_name")}
            </div>
            <div className="space-y-1.5">
              <Label>Nom</Label>
              <Input {...register("last_name")} />
              {fieldErr("last_name")}
            </div>
            <div className="space-y-1.5">
              <Label>Nom d'utilisateur</Label>
              <Input {...register("username")} />
              {fieldErr("username")}
            </div>
            <div className="space-y-1.5">
              <Label>Mot de passe</Label>
              <Input type='password' placeholder="••••••••" {...register("password")} />
              {fieldErr("password")}
            </div>
            <div className="space-y-1.5">
              <Label>Téléphone</Label>
              <Input placeholder="+226..." {...register("telephone")} />
              {fieldErr("telephone")}
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" {...register("email")} />
              {fieldErr("email")}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Envoi..." : "Creer mon compte"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
