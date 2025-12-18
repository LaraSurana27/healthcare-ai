import React, { useState } from 'react';
import { Activity, AlertCircle } from 'lucide-react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const LoginPage = ({ onSwitchToRegister }) => {
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await api.login(formData);
      localStorage.setItem("token", response.access_token)
      login(response.user, response.access_token);
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen flex items-center justify-center p-4
        bg-gradient-to-br
        from-teal-100 via-indigo-100 to-emerald-100
        dark:from-slate-900 dark:via-slate-950 dark:to-black
      "
    >
      <Card className="max-w-md w-full animate-scale-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-100 dark:bg-teal-900 mb-4">
            <Activity className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          </div>

          <h1 className="text-3xl font-bold">
            Welcome Back
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Sign in to access your health dashboard
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Email address"
              className="input"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="••••••••"
              className="input"
            />
          </div>

          {/* Error */}
          {errors.submit && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800">
              <AlertCircle className="w-5 h-5 text-rose-600" />
              <p className="text-rose-600 text-sm">
                {errors.submit}
              </p>
            </div>
          )}

          {/* Button */}
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-2"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm mt-6 text-gray-600 dark:text-gray-400">
          Don&apos;t have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="font-semibold text-teal-600 dark:text-teal-400 hover:underline"
          >
            Create Account
          </button>
        </p>
      </Card>
    </div>
  );
};

export default LoginPage;
