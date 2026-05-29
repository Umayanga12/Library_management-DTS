import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import LoginPage from './pages/login/page';
import DashboardPage from './pages/dashboard/page';
import BookPage from './pages/book/page';
import MemberPage from './pages/member/page';
import IssuePage from './pages/issue/page';
import SideNavbar from './components/sidenavbar';
import { Toaster } from './components/ui/sonner';

function AppLayout() {
  const user = localStorage.getItem("user");
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideNavbar />
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        
        {/* Layout wrapper for authenticated pages */}
        <Route element={<AppLayout />}>
        
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/books" element={<BookPage />} />
          <Route path="/members" element={<MemberPage />} />
          <Route path="/issued" element={<IssuePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
