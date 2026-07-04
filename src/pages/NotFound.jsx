import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-background text-foreground px-6">
      <div className="text-center">
        <div className="text-7xl font-bold text-primary">404</div>
        <h1 className="mt-2 text-xl font-semibold">Page introuvable</h1>
        <p className="mt-2 text-sm text-muted-foreground">La page demandée n'existe pas.</p>
        <Link to="/dashboard" className="mt-6 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          Retour au tableau de bord
        </Link>
      </div>
    </div>
  );
}
