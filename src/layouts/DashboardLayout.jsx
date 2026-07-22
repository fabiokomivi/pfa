import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CreditCard, Calendar, UserX, UserCog, Baby, LogOut, School, Layers, DoorOpen
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ROLE_LABELS } from "@/lib/roles";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard, roles: ["ADMIN", "CENSEUR", "ENSEIGNANT", "ELEVE", "PARENT"] },
  { to: "/niveaux", label: "Niveaux", icon: Layers, roles: ["ADMIN"] },
  { to: "/classes", label: "Classes", icon: DoorOpen, roles: ["ADMIN"] },
  { to: "/eleves", label: "Élèves", icon: GraduationCap, roles: ["ADMIN", "CENSEUR"] },
  { to: "/enseignants", label: "Enseignants", icon: Users, roles: ["ADMIN", "CENSEUR"] },
  { to: "/parents", label: "Parents", icon: Users, roles: ["ADMIN", "CENSEUR"] },
  { to: "/matieres", label: "Matières", icon: BookOpen, roles: ["ADMIN", "CENSEUR"] },
  { to: "/inscriptions", label: "Inscriptions", icon: ClipboardList, roles: ["ADMIN", "CENSEUR"] },
  { to: "/notes", label: "Notes", icon: ClipboardList, roles: ["ADMIN", "CENSEUR", "ENSEIGNANT"] },
  { to: "/paiements", label: "Paiements", icon: CreditCard, roles: ["ADMIN", "CENSEUR"] },
  { to: "/emploi-du-temps", label: "Emploi du temps", icon: Calendar, roles: ["ADMIN", "CENSEUR"] },
  { to: "/absences", label: "Absences", icon: UserX, roles: ["ADMIN", "CENSEUR", "ENSEIGNANT"] },
  { to: "/mes-notes", label: "Mes notes", icon: ClipboardList, roles: ["ELEVE"] },
  { to: "/mes-enfants", label: "Mes enfants", icon: Baby, roles: ["PARENT"] },
];

export default function DashboardLayout() {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const items = NAV.filter((i) => hasRole(i.roles));

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <aside className="w-64 shrink-0 bg-sidebar text-sidebar-foreground flex flex-col">
        <div className="h-16 flex items-center gap-2 px-5 border-b border-sidebar-border">
          <div className="h-9 w-9 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground grid place-items-center">
            <School className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold leading-tight">ScolaBF</div>
            <div className="text-xs text-sidebar-foreground/70">Gestion académique</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/dashboard"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )
              }
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <div className="px-3 py-2 mb-2 rounded-md bg-sidebar-accent/40">
            <div className="text-sm font-medium truncate">{user?.name}</div>
            <div className="text-xs text-sidebar-foreground/70">{ROLE_LABELS[user?.role]}</div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-destructive hover:text-destructive-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="h-16 flex items-center justify-between px-6 border-b bg-card">
          <h1 className="text-lg font-semibold">Espace {ROLE_LABELS[user?.role]}</h1>
          <div className="text-sm text-muted-foreground">Année scolaire 2025-2026</div>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
