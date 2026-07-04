import { Link } from "react-router-dom";
import { Button } from "@/components/ui-jsx/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-background text-foreground px-6">
      <div className="text-center">
        <div className="text-7xl font-bold text-primary">404</div>
        <h1 className="mt-2 text-xl font-semibold">Page introuvable</h1>
        <p className="mt-2 text-sm text-muted-foreground">La page demandée n'existe pas.</p>
        <Button asChild className="mt-6">
          <Link to="/dashboard">Retour au tableau de bord</Link>
        </Button>
      </div>
    </div>
  );
}
