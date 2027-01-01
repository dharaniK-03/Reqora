import { Navigate, Route, Routes, Link } from 'react-router-dom';
import { LoginPage, ResetPasswordPage, SetPasswordPage } from '../features/auth/AuthPages';
import ProfilePage from '../features/auth/ProfilePage';
import NotificationsPage from '../features/notifications/NotificationsPage';
import { Workspace } from '../components/ui/Shared';
import DashboardPage from '../features/admin/DashboardPage';
import UsersPage from '../features/admin/UsersPage';
import ConfigurationPage from '../features/admin/ConfigurationPage';
import LogsPage from '../features/admin/LogsPage';

function ProjectsPreview() {
  return <Workspace><div className="page-heading"><div><h1>Projects</h1><p>Project workspace</p></div></div>
    <section className="panel"><p>Project screens are planned for Module 1.</p><Link to="/notifications">View notifications</Link></section>
  </Workspace>;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/set-password" element={<SetPasswordPage />} />
    <Route path="/reset-password" element={<ResetPasswordPage />} />
    <Route path="/profile" element={<ProfilePage />} />
    <Route path="/notifications" element={<NotificationsPage />} />
    <Route path="/projects" element={<ProjectsPreview />} />
    <Route path="/admin" element={<DashboardPage />} />
    <Route path="/admin/users" element={<UsersPage />} />
    <Route path="/admin/configuration" element={<ConfigurationPage />} />
    <Route path="/admin/logs" element={<LogsPage />} />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>;
}
