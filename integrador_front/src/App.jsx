import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { UsuariosPage, UserProfilePage, LocaisPage, ModelosEquipamentosPage, MicrocontroladoresPage, ModelosSensoresPage, SensoresPage, LeiturasPage, ManutencoesPage, AuditoriaPage } from './pages';
import './App.css';

function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, loading, user, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole === 'ADMIN' && !isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Carregando...</p>
      </div>
    );
  }

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      {/* Protected routes with layout */}
      <Route element={<MainLayout />}>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <UserProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sensores"
          element={
            <ProtectedRoute>
              <SensoresPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leituras"
          element={
            <ProtectedRoute>
              <LeiturasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manutencoes"
          element={
            <ProtectedRoute>
              <ManutencoesPage />
            </ProtectedRoute>
          }
        />
        {/* Admin only routes */}
        <Route
          path="/microcontroladores"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <MicrocontroladoresPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modelos-equipamentos"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <ModelosEquipamentosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modelos-sensores"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <ModelosSensoresPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/locais"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <LocaisPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <UsuariosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/auditoria"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AuditoriaPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;