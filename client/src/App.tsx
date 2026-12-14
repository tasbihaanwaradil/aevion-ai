// import Footer from "./components/footer";
import LenisScroll from "./components/lenis";
// import Navbar from "./components/navbar";

import { Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import UseCases from "./pages/UseCases";
import Login from "./components/Login";

import LinkedInPostGenerator from "./pages/LinkedInPostGenerator";
import AcademicEmailGenerator from "./pages/AcademicEmailGenerator";
import TimetableReminder from "./pages/Reminder";
import PdfToSlidesConverter from "./pages/Pdf-to-SlideConverter";

import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import NewTearcherAccount from "./pages/NewTearcherAccount";

import TeacherLogin from "./pages/Teacherlogin";
import ForgotPassword from "./pages/ForgotPassword";
import TeacherDashboard from "./pages/TeacherDahboard";
import ResetPassword from "./pages/ResetPassword";

import QuizLaunch from "./pages/QuizLaunch";
import LaunchSpace from "./pages/LaunchSpace";
import Library from "./pages/Library";
import Rooms from "./pages/Rooms";
import Reports from "./pages/Reports";
import LiveResults from "./pages/LiveResults";
import QuizGenerator from "./pages/Quizgenerator";
import QuizEditor from "./pages/QuizEditor";
import StudentJoin from "./pages/StudentJoin";

import LinkedInHistory from "./pages/LinkedInHistory";
import AcademicEmailHistory from "./pages/AcademicEmailHistory";
import ReminderAgent from "./pages/ReminderAgent";
import SlideGenerator from "./pages/Slidegenerator";
import SlideHistory from "./pages/SlideHistory";
import PdfToSlideGenerator from "./pages/Pdftoslidegenerator";

import PublicReport from "./pages/PublicReport";
import ContactSection from "./sections/contact-section";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";

import { Toaster } from "react-hot-toast";

// Authentication Providers
import { AuthProvider } from "./context/AuthContext";
import { TeacherAuthProvider } from "./context/TeacherAuthContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

// Admin Pages and Protection
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

export default function App() {
  return (
    <AuthProvider>
      <TeacherAuthProvider>
        <AdminAuthProvider>
          <Toaster />
          <LenisScroll />

          {/* <Navbar /> */}

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/UseCases" element={<UseCases />} />
            <Route path="/login" element={<Login />} />

            {/* AI Tools */}
            <Route
              path="/LinkedInPostGenerator"
              element={<LinkedInPostGenerator />}
            />

            <Route
              path="/AcademicEmailGenerator"
              element={<AcademicEmailGenerator />}
            />

            <Route path="/QuizGenerator" element={<QuizGenerator />} />

            <Route path="/Slidegenerator" element={<SlideGenerator />} />

            <Route
              path="/Pdf-to-SlideConverter"
              element={<PdfToSlidesConverter />}
            />

            <Route
              path="/Pdftoslidegenerator"
              element={<PdfToSlideGenerator />}
            />

            {/* Teacher Dashboard and Account Routes */}
            <Route path="/Reminder" element={<TimetableReminder />} />
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/Settings" element={<Settings />} />

            <Route path="/NewTeacherAccount" element={<NewTearcherAccount />} />

            <Route path="/Teacherlogin" element={<TeacherLogin />} />
            <Route path="/ForgotPassword" element={<ForgotPassword />} />
            <Route path="/ResetPassword" element={<ResetPassword />} />
            <Route path="/TeacherDashboard" element={<TeacherDashboard />} />

            {/* Quiz Routes */}
            <Route path="/QuizLaunch" element={<QuizLaunch />} />
            <Route path="/LaunchSpace" element={<LaunchSpace />} />
            <Route path="/Library" element={<Library />} />
            <Route path="/Rooms" element={<Rooms />} />
            <Route path="/Reports" element={<Reports />} />

            <Route path="/LiveResults" element={<LiveResults />} />
            <Route path="/LiveResults/:id" element={<LiveResults />} />

            <Route path="/Quiz/Edit/:id" element={<QuizEditor />} />
            <Route path="/join" element={<StudentJoin />} />
            <Route path="/Report/:shareCode" element={<PublicReport />} />

            {/* History Routes */}
            <Route path="/LinkedInHistory" element={<LinkedInHistory />} />

            <Route
              path="/AcademicEmailHistory"
              element={<AcademicEmailHistory />}
            />

            <Route path="/ReminderAgent" element={<ReminderAgent />} />

            <Route path="/SlideHistory" element={<SlideHistory />} />

            {/* Other Routes */}
            <Route path="/contact-us" element={<ContactSection />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />

            {/* Admin Authentication */}
            <Route path="/AdminLogin" element={<AdminLogin />} />

            {/* Protected Admin Dashboard */}
            <Route
              path="/AdminDashboard"
              element={
                <ProtectedAdminRoute>
                  <AdminDashboard />
                </ProtectedAdminRoute>
              }
            />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          {/* <Footer /> */}
        </AdminAuthProvider>
      </TeacherAuthProvider>
    </AuthProvider>
  );
}
