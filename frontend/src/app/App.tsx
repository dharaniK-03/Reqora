import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage, ResetPasswordPage, SetPasswordPage } from '../features/auth/AuthPages';
import ProfilePage from '../features/auth/ProfilePage';
import NotificationsPage from '../features/notifications/NotificationsPage';
import DashboardPage from '../features/admin/DashboardPage';
import UsersPage from '../features/admin/UsersPage';
import ConfigurationPage from '../features/admin/ConfigurationPage';
import LogsPage from '../features/admin/LogsPage';
import ProjectsPage from '../features/projects/ProjectsPage';
import ProjectForm from '../features/projects/ProjectForm';
import ProjectWorkspace from '../features/projects/ProjectWorkspace';
import StakeholdersPage from '../features/projects/StakeholdersPage';
import { ProjectProvider } from '../features/projects/ProjectStore';

export default function App() {
  return <ProjectProvider><Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/set-password" element={<SetPasswordPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
    <Route path="/profile" element={<ProfilePage />} />
    <Route path="/notifications" element={<NotificationsPage />} />
    <Route path="/projects" element={<ProjectsPage />} />
    <Route path="/projects/new" element={<ProjectForm />} />
    <Route path="/projects/:key/edit" element={<ProjectForm />} />
    <Route path="/projects/:key" element={<ProjectWorkspace />} />
    <Route path="/projects/:key/stakeholders" element={<StakeholdersPage />} />
    <Route path="/projects/:key/modules/:moduleNumber" element={<ProjectWorkspace />} />
    <Route path="/admin" element={<DashboardPage />} />
    <Route path="/admin/users" element={<UsersPage />} />
    <Route path="/admin/configuration" element={<ConfigurationPage />} />
    <Route path="/admin/logs" element={<LogsPage />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes></ProjectProvider>;
}
