import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppModal from './components/WhatsAppModal';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import CollegePredictor from './pages/CollegePredictor';
import Documents from './pages/Documents';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminStudentDetail from './pages/admin/AdminStudentDetail';
import {
  AdminPredictorsPage,
  AdminEnquiriesPage,
  AdminPaymentsPage,
  AdminDocumentsPage,
  AdminBookingsPage,
  AdminAuditLogsPage,
} from './pages/admin/AdminRecordsPages';
import { AdminCollegesPage, AdminContentPage } from './pages/admin/AdminContentManager';
import LogoPage from './pages/LogoPage';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home onOpenWhatsApp={() => setWhatsAppOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/services"
            element={<Services onOpenWhatsApp={() => setWhatsAppOpen(true)} />}
          />
          <Route path="/alumni" element={<Navigate to="/" replace />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/college-predictor" element={<CollegePredictor />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route
            path="/contact"
            element={<Contact onOpenWhatsApp={() => setWhatsAppOpen(true)} />}
          />
          <Route path="/logo" element={<LogoPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute requireAdmin>
                <AdminStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students/:id"
            element={
              <ProtectedRoute requireAdmin>
                <AdminStudentDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/predictors"
            element={
              <ProtectedRoute requireAdmin>
                <AdminPredictorsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/enquiries"
            element={
              <ProtectedRoute requireAdmin>
                <AdminEnquiriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute requireAdmin>
                <AdminPaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/documents"
            element={
              <ProtectedRoute requireAdmin>
                <AdminDocumentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute requireAdmin>
                <AdminBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/colleges"
            element={
              <ProtectedRoute requireAdmin>
                <AdminCollegesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/content"
            element={
              <ProtectedRoute requireAdmin>
                <AdminContentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/audit-logs"
            element={
              <ProtectedRoute requireAdmin>
                <AdminAuditLogsPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer onOpenWhatsApp={() => setWhatsAppOpen(true)} />
      <WhatsAppModal isOpen={whatsAppOpen} onClose={() => setWhatsAppOpen(false)} />
      <ToastContainer position="top-right" autoClose={3500} theme="colored" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}

