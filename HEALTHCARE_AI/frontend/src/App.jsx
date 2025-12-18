import React, { useState } from 'react';
import { Loader } from 'lucide-react';

import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import SymptomChecker from './pages/SymptomChecker';
import Chatbot from './pages/Chatbot';
import { useAuth } from './context/AuthContext';

const AppContent = () => {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = useState('login');
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="w-12 h-12 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return authMode === 'login'
      ? <LoginPage onSwitchToRegister={() => setAuthMode('register')} />
      : <RegisterPage onSwitchToLogin={() => setAuthMode('login')} />;
  }

  if (currentPage === 'symptom-checker')
    return <SymptomChecker onBack={() => setCurrentPage('dashboard')} />;

  if (currentPage === 'chatbot')
    return <Chatbot onBack={() => setCurrentPage('dashboard')} />;

  return <Dashboard onNavigate={setCurrentPage} />;
};

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
);

export default App;
