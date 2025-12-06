import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login as PlaceholderLogin, Signup as PlaceholderSignup } from './pages/placeholders';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import StoreList from './pages/StoreList';
import OwnerDashboard from './pages/OwnerDashboard';


// Protected Route Component
const ProtectedRoute = ({ children, roles }: { children: JSX.Element, roles?: string[] }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  // Redirect logic for root
  const getHomeElement = () => {
    if (!user) return <Navigate to="/login" />;
    if (user.role === 'ADMIN') return <Navigate to="/admin" />;
    if (user.role === 'STORE_OWNER') return <Navigate to="/my-store" />;
    return <Navigate to="/stores" />;
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/" element={getHomeElement()} />

      <Route path="/admin" element={
        <ProtectedRoute roles={['ADMIN']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />

      <Route path="/stores" element={
        <ProtectedRoute roles={['USER', 'ADMIN', 'STORE_OWNER']}>
          <StoreList />
        </ProtectedRoute>
      } />

      <Route path="/my-store" element={
        <ProtectedRoute roles={['STORE_OWNER']}>
          <OwnerDashboard />
        </ProtectedRoute>
      } />
    </Routes>
  );
};

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
