import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Layout
import MainLayout from "./layout/MainLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import IssueBook from "./pages/IssueBook";
import AssignBooks from "./pages/AssignBooks";

// Auth
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute";

const toastConfig = {
  position: "top-right",
  autoClose: 5000,
  hideProgressBar: false,
  newestOnTop: false,
  closeOnClick: true,
  rtl: false,
  pauseOnFocusLoss: true,
  draggable: true,
  pauseOnHover: true,
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes are accessible without authentication. */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/reset-password/:uidb64/:token"
          element={<ResetPassword />}
        />

        {/* Protected routes are rendered inside the main dashboard layout. */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />

          {/* Book management routes */}
          <Route path="add-book" element={<AddBook />} />
          <Route path="edit-book/:id" element={<EditBook />} />

          {/* Student management routes */}
          <Route path="student-list" element={<StudentList />} />
          <Route path="add-student" element={<AddStudent />} />
          <Route path="edit-student/:id" element={<EditStudent />} />

          {/* Book issue and assigned-books routes */}
          <Route path="issue-book" element={<IssueBook />} />
          <Route path="assign-books" element={<AssignBooks />} />
        </Route>

        {/* Redirect unknown paths to login page. */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      <ToastContainer {...toastConfig} />
    </BrowserRouter>
  );
};

export default App;