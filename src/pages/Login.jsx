import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Navigate, useNavigate } from "react-router-dom";
import { School, LogIn } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui-jsx/Button";
import { Input, Label } from "@/components/ui-jsx/Form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui-jsx/Card";
import { toast } from "sonner";

const schema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(3, "Mot de passe trop court"),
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
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  if (user) return <Navigate to="/dashboard" replace />;

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      await login(values.email, values.password);
      toast.success("Bienvenue !");
      navigate("/dashboard", { replace: true });
    } catch (e) {
      toast.error(e.response?.data?.message || "Connexion impossible");
    } finally {
      setSubmitting(false);
    }
  };

  const useDemo = (acc) => {
    setValue("email", acc.email);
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
                <Label>Email</Label>
                <Input type="email" placeholder="vous@ecole.bf" {...register("email")} />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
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

            <div className="mt-6">
              <p className="text-xs font-medium text-muted-foreground mb-2">Comptes de démonstration</p>
              <div className="grid grid-cols-1 gap-1">
                {demoAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    onClick={() => useDemo(acc)}
                    className="text-left text-xs px-3 py-2 rounded-md border hover:bg-muted transition-colors"
                  >
                    <span className="font-medium">{acc.role}</span>{" "}
                    <span className="text-muted-foreground">— {acc.email} / {acc.password}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
