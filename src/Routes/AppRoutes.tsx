import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from './PublicLayout';
import AdminLayout from './AdminLayout';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import Homepage from '../Pages/Homepages/Homepage';
import LoginPage from '../Pages/Public/LoginPage';

// Admin Pages
import AdminDashboard from '../Pages/Admin/AdminDashboard';
import AdminApplications from '../Pages/Admin/AdminApplications';
import AdminUsers from '../Pages/Admin/AdminUsers';

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<PublicLayout />}>
                <Route path="/" element={<Homepage />} />
                <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/admin/applications" element={<AdminApplications />} />
                    <Route path="/admin/users" element={<AdminUsers />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
