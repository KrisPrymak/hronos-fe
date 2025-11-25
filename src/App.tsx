import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Layout } from "./components/layout";
import { ProtectedRoute } from "./components/protected-route";
import {
  HomePage,
  ReportsPage,
  EmployeesPage,
  DepartmentsPage,
  WorkTimePage,
  ProjectsPage,
  CalendarPage,
  FeedbackPage,
  ProfilePage,
  AdminPage,
  NewsPage,
  LoginPage,
  RegisterPage,
} from "./pages";
import { AdminDepartmentsPage } from "./pages/admin-page/admin-departments-page";
import { AdminProjectsPage } from "./pages/admin-page/admin-projects-page";
import { AdminUsersPage } from "./pages/admin-page/admin-users-page";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="departments" element={<DepartmentsPage />} />
          <Route path="my-work-time" element={<WorkTimePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="admin/users" element={<AdminUsersPage />} />
          <Route path="admin/departments" element={<AdminDepartmentsPage />} />
          <Route path="admin/projects" element={<AdminProjectsPage />} />
          <Route path="news" element={<NewsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
