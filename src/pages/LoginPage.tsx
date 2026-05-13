import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LOB } from '../types';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [lob, setLob] = useState<LOB>('BHPS');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login(email, password, lob);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  const handleDemoLogin = async (demoEmail: string, demoLob: LOB) => {
    setError('');
    try {
      await login(demoEmail, 'password123', demoLob);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Right Side - Illustration */}
        <div className="hidden lg:flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="w-96 h-96 bg-gradient-to-br from-teal-100 to-teal-50 rounded-full flex items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-6xl mb-4">🌍</div>
                <p className="text-gray-600 text-sm">Global Distribution Network</p>
              </div>
            </div>
          </div>
        </div>

        {/* Left Side - Form */}
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-auto lg:mx-0">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-orange-600">
              <span className="text-orange-500">∞</span> asianpaints
            </h1>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Access the Reporting Portal
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Please enter your credentials to proceed.
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Hierarchy ID/Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@asianpaints.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            {/* LOB Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Line of Business (LOB) <span className="text-red-500">*</span>
              </label>
              <select
                value={lob}
                onChange={(e) => setLob(e.target.value as LOB)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition"
              >
                <option value="BHPS">BHPS</option>
                <option value="APPS">APPS</option>
                <option value="4 PICS">4 PICS</option>
                <option value="End Consumer Data">End Consumer Data</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition duration-200 mt-6"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Demo Logins */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-600 mb-3 font-semibold">DEMO CREDENTIALS:</p>
            <div className="space-y-2">
              <button
                onClick={() => handleDemoLogin('lob_manager@bhps.com', 'BHPS')}
                disabled={isLoading}
                className="w-full text-left text-xs p-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded border border-blue-200 disabled:opacity-50"
              >
                <div className="font-semibold">LOB Manager (BHPS)</div>
                <div>lob_manager@bhps.com</div>
              </button>
              <button
                onClick={() => handleDemoLogin('user@bhps.com', 'BHPS')}
                disabled={isLoading}
                className="w-full text-left text-xs p-2 bg-green-50 hover:bg-green-100 text-green-700 rounded border border-green-200 disabled:opacity-50"
              >
                <div className="font-semibold">User (BHPS)</div>
                <div>user@bhps.com</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
