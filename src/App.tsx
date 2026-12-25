import { useEffect } from "react";

import { App as AntApp } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AuthLayout } from "./components/auth-layout";
import { Layout } from "./components/layout";
import { ProtectedRoute } from "./components/protected-route";
import { RoleProtectedRoute } from "./components/role-protected-route";
import {
  HomePage,
  ReportsPage,
  EmployeesPage,
  DepartmentsPage,
  PositionsPage,
  WorkTimePage,
  ProjectsPage,
  CalendarPage,
  FeedbackPage,
  ProfilePage,
  AdminPage,
  NewsPage,
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
  ResetPasswordPage,
} from "./pages";
import { AdminDepartmentsPage } from "./pages/admin-page/admin-departments-page";
import { AdminNewsPage } from "./pages/admin-page/admin-news-page";
import { AdminPositionsPage } from "./pages/admin-page/admin-positions-page";
import { AdminProjectsPage } from "./pages/admin-page/admin-projects-page";
import { AdminUsersPage } from "./pages/admin-page/admin-users-page";
import { setNotificationApi } from "./shared/helpers/utils/notification-api";
import { Role } from "./shared/types/role.enum";

function AppContent() {
  const { notification } = AntApp.useApp();

  useEffect(() => {
    setNotificationApi(notification);
  }, [notification]);

  return (
    <Router>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Доступно всем пользователям */}
          <Route index element={<HomePage />} />
          <Route path="employees" element={<EmployeesPage />} />
          <Route path="departments" element={<DepartmentsPage />} />
          <Route path="positions" element={<PositionsPage />} />
          <Route path="my-work-time" element={<WorkTimePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="news" element={<NewsPage />} />

          {/* Доступно только ADMIN и SUPER_ADMIN */}
          <Route
            path="reports"
            element={
              <RoleProtectedRoute requiredRole={Role.ADMIN}>
                <ReportsPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="admin"
            element={
              <RoleProtectedRoute requiredRole={Role.ADMIN}>
                <AdminPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="admin/departments"
            element={
              <RoleProtectedRoute requiredRole={Role.SUPER_ADMIN}>
                <AdminDepartmentsPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="admin/news"
            element={
              <RoleProtectedRoute requiredRole={Role.ADMIN}>
                <AdminNewsPage />
              </RoleProtectedRoute>
            }
          />

          {/* Доступно только SUPER_ADMIN */}
          <Route
            path="admin/positions"
            element={
              <RoleProtectedRoute requiredRole={Role.SUPER_ADMIN}>
                <AdminPositionsPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="admin/users"
            element={
              <RoleProtectedRoute requiredRole={Role.SUPER_ADMIN}>
                <AdminUsersPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="admin/projects"
            element={
              <RoleProtectedRoute requiredRole={Role.SUPER_ADMIN}>
                <AdminProjectsPage />
              </RoleProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AntApp>
      <AppContent />
    </AntApp>
  );
}

export default App;
