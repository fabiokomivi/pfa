import { useAuth } from "@/contexts/AuthContext";
import AdminDashboard from "./AdminDashboard.jsx";
import CenseurDashboard from "./CenseurDashboard.jsx";
import TeacherDashboard from "./TeacherDashboard.jsx";
import StudentDashboard from "./StudentDashboard.jsx";
import ParentDashboard from "./ParentDashboard.jsx";

export default function RoleDashboard() {
  const { user } = useAuth();
  switch (user?.role) {
    case "ADMIN": return <AdminDashboard />;
    case "CENSEUR": return <CenseurDashboard />;
    case "ENSEIGNANT": return <TeacherDashboard />;
    case "ELEVE": return <StudentDashboard />;
    case "PARENT": return <ParentDashboard />;
    default: return null;
  }
}
