import { Routes, Route } from 'react-router-dom';
import { OpenRoutes, ProtectedRoute, AdminRoute } from '@guards/AuthGuards';
import { LandingLayout } from '@layout/LandingLayout';
import { DashboardLayout } from '@layout/DashboardLayout';
import { HomePage } from '@pages/landing/HomePage';
import { LoginPage } from '@pages/auth/LoginPage';
import { TasksPage } from '@pages/tasks/TasksPage';
import { UsersPage } from '@pages/users/UsersPage';
import { NotFoundPage } from '@pages/errors/NotFoundPage';
import { ForbiddenPage } from '@pages/errors/ForbiddenPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<OpenRoutes />}>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/tasks" element={<TasksPage />} />
          <Route element={<AdminRoute />}>
            <Route path="/users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="/403" element={<ForbiddenPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
