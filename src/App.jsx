import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import WelcomePage from "./pages/WelcomePage.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";
import RoleDashboard from "./pages/dashboards/RoleDashboard.jsx";
import StudentsPage from "./pages/modules/StudentsPage.jsx";
import ClassesPage from "./pages/modules/ClassesPage.jsx";
import LevelsPage from "./pages/modules/LevelsPage.jsx";
import TeachersPage from "./pages/modules/TeachersPage.jsx";
import ParentsPage from "./pages/modules/ParentsPage.jsx";
import SubjectsPage from "./pages/modules/SubjectsPage.jsx";
import GradesPage from "./pages/modules/GradesPage.jsx";
import EnrollmentsPage from "./pages/modules/EnrollmentsPage.jsx";
import PaymentsPage from "./pages/modules/PaymentsPage.jsx";
import SchedulePage from "./pages/modules/SchedulePage.jsx";
import AbsencesPage from "./pages/modules/AbsencesPage.jsx";
import UsersPage from "./pages/modules/UsersPage.jsx";
import MyGradesPage from "./pages/modules/MyGradesPage.jsx";
import MyChildrenPage from "./pages/modules/MyChildrenPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<RoleDashboard />} />

          {/* Admin only */}
          <Route element={<RoleRoute roles={["ADMIN"]} />}>
            <Route path="/utilisateurs" element={<UsersPage />} />
          </Route>

          {/* Admin + Censeur */}
          <Route element={<RoleRoute roles={["ADMIN", "CENSEUR"]} />}>
            <Route path="/eleves" element={<StudentsPage />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/niveaux" element={<LevelsPage />} />
            <Route path="/enseignants" element={<TeachersPage />} />
            <Route path="/parents" element={<ParentsPage />} />
            <Route path="/matieres" element={<SubjectsPage />} />
            <Route path="/inscriptions" element={<EnrollmentsPage />} />
            <Route path="/paiements" element={<PaymentsPage />} />
            <Route path="/emploi-du-temps" element={<SchedulePage />} />
          </Route>

          {/* Admin + Censeur + Enseignant */}
          <Route element={<RoleRoute roles={["ADMIN", "CENSEUR", "ENSEIGNANT"]} />}>
            <Route path="/notes" element={<GradesPage />} />
            <Route path="/absences" element={<AbsencesPage />} />
          </Route>

          {/* Élève */}
          <Route element={<RoleRoute roles={["ELEVE"]} />}>
            <Route path="/mes-notes" element={<MyGradesPage />} />
          </Route>

          {/* Parent */}
          <Route element={<RoleRoute roles={["PARENT"]} />}>
            <Route path="/mes-enfants" element={<MyChildrenPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
