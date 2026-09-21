import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { App as CapacitorApp } from "@capacitor/app";

// =========================
// LAYOUT
// =========================

import Layout from "./components/Layout";
import ScrollTop from "./components/ScrollTop";

// =========================
// PUBLIC PAGES
// =========================

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Mentors from "./pages/Mentors";
import BookMentor from "./pages/BookMentor";
import MentorProfile from "./pages/MentorProfile";
import Resources from "./pages/Resources";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import RefundPolicy from "./pages/RefundPolicy";

// =========================
// BOOKING
// =========================

import BookingForm from "./pages/BookingForm";

// =========================
// AUTH
// =========================

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// =========================
// STUDENT
// =========================

import StudentDashboard from "./pages/StudentDashboard";
import StudentBookings from "./pages/StudentBookings";
import MyProfile from "./pages/MyProfile";
import Progress from "./pages/Progress";
import ReviewForm from "./pages/ReviewForm";

// =========================
// MENTOR
// =========================

import MentorDashboard from "./pages/MentorDashboard";

// =========================
// ADMIN
// =========================

import AdminDashboard from "./pages/AdminDashboard";
import AdminStudents from "./pages/AdminStudents";
import AdminMentors from "./pages/AdminMentors";
import AdminServices from "./pages/AdminServices";
import AdminAnnouncements from "./pages/AdminAnnouncements";
import AdminPayments from "./pages/AdminPayments";
import AdminBookings from "./pages/AdminBookings";
import AdminResources from "./pages/AdminResources";
import AdminContactMessages from "./pages/AdminContactMessages";

// =========================
// OTHER
// =========================

import Settings from "./pages/Settings";
import Chat from "./pages/Chat";

// =========================
// PROTECTED ROUTES
// =========================

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

function App() {
  useEffect(() => {
    const setupBackButton = async () => {
      await CapacitorApp.addListener("backButton", ({ canGoBack }) => {
        if (canGoBack) {
          window.history.back();
        } else {
          CapacitorApp.exitApp();
        }
      });
    };

    setupBackButton();

    return () => {
      CapacitorApp.removeAllListeners();
    };
  }, []);

  return (
    <>
      {/* Scroll to top whenever route changes */}
      <ScrollTop />

      
      <Routes>

        {/* ================================================= */}
        {/* NAVBAR + FOOTER */}
        {/* ================================================= */}

        <Route element={<Layout />}>

          {/* ================================================= */}
          {/* PUBLIC PAGES */}
          {/* ================================================= */}

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/services" element={<Services />} />

          <Route path="/resources" element={<Resources />} />

          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />

          <Route
            path="/terms-conditions"
            element={<TermsConditions />}
          />

          <Route
            path="/refund-policy"
            element={<RefundPolicy />}
          />

          {/* ================================================= */}
          {/* MENTORS */}
          {/* ================================================= */}

          <Route
            path="/mentors"
            element={<Mentors />}
          />

          <Route
            path="/book-mentor"
            element={<BookMentor />}
          />

          <Route
            path="/mentor/:id"
            element={<MentorProfile />}
          />

          {/* ================================================= */}
          {/* BOOKING */}
          {/* ================================================= */}

          <Route
            path="/booking"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <BookMentor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking/:id"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <BookingForm />
              </ProtectedRoute>
            }
          />

          {/* ================================================= */}
          {/* SETTINGS */}
          {/* ================================================= */}

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN DASHBOARD */}
          {/* ================================================= */}

          <Route
            path="/admin-dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN STUDENTS */}
          {/* ================================================= */}

          <Route
            path="/admin/students"
            element={
              <AdminRoute>
                <AdminStudents />
              </AdminRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN MENTORS */}
          {/* ================================================= */}

          <Route
            path="/admin/mentors"
            element={
              <AdminRoute>
                <AdminMentors />
              </AdminRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN SERVICES */}
          {/* ================================================= */}

          <Route
            path="/admin/services"
            element={
              <AdminRoute>
                <AdminServices />
              </AdminRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN BOOKINGS */}
          {/* ================================================= */}

          <Route
            path="/admin/bookings"
            element={
              <AdminRoute>
                <AdminBookings />
              </AdminRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN RESOURCES */}
          {/* ================================================= */}

          <Route
            path="/admin/resources"
            element={
              <AdminRoute>
                <AdminResources />
              </AdminRoute>
            }
          />

          {/* ================================================= */}
          {/* ADMIN PAYMENTS */}
          {/* ================================================= */}

          <Route
            path="/admin/payments"
            element={
              <AdminRoute>
                <AdminPayments />
              </AdminRoute>
            }
          />
          <Route
  path="/admin/announcements"
  element={
    <AdminRoute>
      <AdminAnnouncements />
    </AdminRoute>
  }
/>
          <Route
  path="/admin/contact-messages"
  element={
    <AdminRoute>
      <AdminContactMessages />
    </AdminRoute>
  }
/>
        </Route>

        {/* ================================================= */}
        {/* AUTH */}
        {/* ================================================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* ================================================= */}
        {/* STUDENT DASHBOARD */}
        {/* ================================================= */}

        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* MENTOR DASHBOARD */}
        {/* ================================================= */}

        <Route
          path="/mentor-dashboard"
          element={
            <ProtectedRoute allowedRoles={["mentor"]}>
              <MentorDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* STUDENT PROFILE */}
        {/* ================================================= */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <MyProfile />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* STUDENT PROGRESS */}
        {/* ================================================= */}

        <Route
          path="/progress"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Progress />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* STUDENT BOOKINGS */}
        {/* ================================================= */}

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentBookings />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* CHAT */}
        {/* ================================================= */}

        <Route
          path="/chat/:bookingId"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />

        {/* ================================================= */}
        {/* REVIEW */}
        {/* ================================================= */}

        <Route
          path="/review/:bookingId"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <ReviewForm />
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;