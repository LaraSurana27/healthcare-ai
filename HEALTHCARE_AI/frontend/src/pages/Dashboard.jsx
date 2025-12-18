import React, { useState } from 'react';
import {
  Activity,
  MessageSquare,
  LogOut,
  ChevronRight,
  Menu,
  X,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import ThemeToggle from '../components/ui/ThemeToggle';

const Dashboard = ({ onNavigate }) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-teal-100 via-indigo-100 to-emerald-100
        dark:from-slate-900 dark:via-slate-950 dark:to-black
        transition-theme
      "
    >
      {/* NAVBAR */}
      <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-white/40 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Activity className="w-8 h-8 text-teal-600 dark:text-teal-400" />
              <span className="text-xl font-bold">
                HealthAI
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
  <ThemeToggle />

  <span className="text-gray-700 dark:text-gray-300">
    Welcome, {user?.name}
  </span>

  <button
    onClick={logout}
    className="flex items-center gap-2 px-4 py-2 rounded-xl text-rose-600
               hover:bg-rose-50 dark:hover:bg-rose-900/20"
  >
    Logout
  </button>
</div>


            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 animate-fade-slide">
              <div className="px-4 py-2 text-gray-700 dark:text-gray-300">
                Welcome, {user?.name}
              </div>
              <button
                onClick={logout}
                className="
                  w-full flex items-center gap-2 px-4 py-2
                  rounded-xl text-rose-600
                  hover:bg-rose-50 dark:hover:bg-rose-900/20
                "
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome */}
        <div className="text-center mb-12 animate-fade-slide">
          <h1 className="text-4xl font-bold mb-4">
            Hello, {user?.name}! 👋
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            How can we help you today?
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Symptom Checker */}
          <Card
            className="
              cursor-pointer
              hover:-translate-y-1
              hover:shadow-2xl
              transition-all duration-300
            "
            onClick={() => onNavigate('symptom-checker')}
          >
            <div className="w-14 h-14 rounded-2xl bg-teal-100 dark:bg-teal-900 flex items-center justify-center mb-6">
              <Activity className="w-7 h-7 text-teal-600 dark:text-teal-400" />
            </div>

            <h2 className="text-2xl font-bold mb-3">
              Symptom Checker
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Analyze your symptoms and get AI-powered health insights with personalized recommendations.
            </p>

            <div className="flex items-center text-teal-600 dark:text-teal-400 font-semibold">
              Start Analysis
              <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </Card>

          {/* Chatbot */}
          <Card
            className="
              cursor-pointer
              hover:-translate-y-1
              hover:shadow-2xl
              transition-all duration-300
            "
            onClick={() => onNavigate('chatbot')}
          >
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center mb-6">
              <MessageSquare className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
            </div>

            <h2 className="text-2xl font-bold mb-3">
              AI Health Assistant
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Chat with our AI for mental health support, general health questions, and wellness advice.
            </p>

            <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold">
              Start Chat
              <ChevronRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </Card>
        </div>

        {/* Disclaimer */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card className="border-l-4 border-amber-500 dark:border-amber-400">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-amber-900 dark:text-amber-300 mb-1">
                  Important Medical Disclaimer
                </h3>
                <p className="text-amber-800 dark:text-amber-400 text-sm">
                  HealthAI provides informational support only and is not a substitute for professional
                  medical advice, diagnosis, or treatment. Always consult with qualified healthcare
                  providers for medical concerns.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
