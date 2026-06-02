import { useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './components/HomePage';
import AuthPage from './components/AuthPage';
import DashboardPage from './components/DashboardPage';
import { clearSession } from './api';

const AUTH_STORAGE_KEY = 'crop_ai_auth';

function readAuthState() {
  return localStorage.getItem(AUTH_STORAGE_KEY) === '1';
}

function persistAuthState(value: boolean) {
  localStorage.setItem(AUTH_STORAGE_KEY, value ? '1' : '0');
}

function AppRoutes({ isAuthed, onAuthSuccess, onLogout }: {
  isAuthed: boolean;
  onAuthSuccess: () => void;
  onLogout: () => void;
}) {
  const location = useLocation();

  if (isAuthed && (location.pathname === '/login' || location.pathname === '/signup')) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<AuthPage mode="login" onAuthSuccess={onAuthSuccess} />} />
      <Route path="/signup" element={<AuthPage mode="signup" onAuthSuccess={onAuthSuccess} />} />
      <Route path="/dashboard" element={isAuthed ? <DashboardPage onLogout={onLogout} /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const [isAuthed, setIsAuthed] = useState(readAuthState);

  function onAuthSuccess() {
    persistAuthState(true);
    setIsAuthed(true);
  }

  function onLogout() {
    persistAuthState(false);
    clearSession();
    setIsAuthed(false);
  }

  return <AppRoutes isAuthed={isAuthed} onAuthSuccess={onAuthSuccess} onLogout={onLogout} />;
}
