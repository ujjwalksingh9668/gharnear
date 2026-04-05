import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SavedProvider } from "./context/SavedContext";
import { AuthProvider } from "./context/AuthContext";

import Landing from "./pages/Landing";
import SearchResults from "./pages/SearchResults";
import SavedRooms from "./pages/SavedRooms";
import RoomDetail from "./pages/RoomDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OwnerLogin from "./pages/OwnerLogin";
import OwnerSignup from "./pages/OwnerSignup";
import OwnerBenefits from "./pages/OwnerBenefits";
import OwnerVerification from "./pages/OwnerVerification";
import OwnerDashboard from "./pages/OwnerDashboard";
import Profile from "./pages/Profile";
import StudentProfile from "./pages/StudentProfile";
import HowItWorks from "./pages/HowItWorks";
import Help from "./pages/Help";

// Admin Pages
import AdminLayout from "./admin/layout/AdminLayout";
import Dashboard from "./admin/pages/Dashboard";
import Owners from "./admin/pages/Owners";
import Rooms from "./admin/pages/Rooms";
import Verifications from "./admin/pages/Verifications";


// Page wrapper for animations
function PageWrapper({ children }) {
  return <div className="page-enter">{children}</div>;
}

export default function App() {
  return (
    <AuthProvider>
    <SavedProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          <Route path="/signup" element={<PageWrapper><Signup /></PageWrapper>} />
          <Route path="/owner-benefits" element={<PageWrapper><OwnerBenefits /></PageWrapper>} />
          <Route path="/owner-login" element={<PageWrapper><OwnerLogin /></PageWrapper>} />
          <Route path="/owner-signup" element={<PageWrapper><OwnerSignup /></PageWrapper>} />
          <Route path="/owner-verification" element={<PageWrapper><OwnerVerification /></PageWrapper>} />
          <Route path="/owner-dashboard" element={<PageWrapper><OwnerDashboard /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/student-profile" element={<PageWrapper><StudentProfile /></PageWrapper>} />
          <Route path="/how-it-works" element={<PageWrapper><HowItWorks /></PageWrapper>} />
          <Route path="/help" element={<PageWrapper><Help /></PageWrapper>} />
          <Route path="/search" element={<PageWrapper><SearchResults /></PageWrapper>} />
          <Route path="/saved" element={<PageWrapper><SavedRooms /></PageWrapper>} />
          <Route path="/room/:id" element={<PageWrapper><RoomDetail /></PageWrapper>} />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
          <Route path="/admin/owners" element={<AdminLayout><Owners /></AdminLayout>} />
          <Route path="/admin/owners/:id" element={<AdminLayout><Owners /></AdminLayout>} />
          <Route path="/admin/rooms" element={<AdminLayout><Rooms /></AdminLayout>} />
          <Route path="/admin/rooms/:id" element={<AdminLayout><Rooms /></AdminLayout>} />
          <Route path="/admin/verifications" element={<AdminLayout><Verifications /></AdminLayout>} />
          <Route path="/admin/verifications/:id" element={<AdminLayout><Verifications /></AdminLayout>} />
        </Routes>
      </BrowserRouter>
    </SavedProvider>
    </AuthProvider>
  );
}
