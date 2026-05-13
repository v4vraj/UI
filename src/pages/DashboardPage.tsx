import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { MOCK_ANALYTICS } from '../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Sidebar from '../components/Sidebar';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'interiors' | 'exteriors'>('interiors');

  if (!user) return null;

  const analytics = MOCK_ANALYTICS[user.lob];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 text-sm">
                Viewing data for <span className="font-semibold">{user.lob}</span> as{' '}
                <span className="font-semibold">{user.role}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-600 text-sm">Logged in as</p>
              <p className="font-semibold text-gray-900">{user.name}</p>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Tabs */}
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('interiors')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'interiors'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Interiors Visualizations
            </button>
            <button
              onClick={() => setActiveTab('exteriors')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'exteriors'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Exteriors Visualizations
            </button>
          </div>

          {/* Top Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <p className="text-gray-600 text-sm font-medium mb-2">Top 10 Shades used</p>
              <div className="flex flex-wrap gap-2">
                {analytics.topShades.map((shade, idx) => (
                  <div
                    key={idx}
                    className="w-12 h-12 rounded border border-gray-200"
                    style={{ backgroundColor: shade }}
                    title={shade}
                  />
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <p className="text-gray-600 text-sm font-medium mb-2">Top 10 Textures used</p>
              <div className="flex flex-wrap gap-2">
                {analytics.topTextures.map((texture, idx) => (
                  <div
                    key={idx}
                    className="w-12 h-12 rounded border border-gray-200 bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {texture.charAt(0)}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <p className="text-gray-600 text-sm font-medium mb-2">Top 10 Wallpapers used</p>
              <div className="flex flex-wrap gap-2">
                {analytics.topWallpapers.map((wallpaper, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-2 rounded border border-gray-300 bg-gray-100 text-xs text-gray-700"
                  >
                    {wallpaper}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Total Visualizations */}
            <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Visualizations Done</p>
                  <h3 className="text-4xl font-bold text-gray-900 mt-2">
                    {analytics.totalVisualizations.toLocaleString()}
                  </h3>
                  <p className="text-gray-600 text-xs mt-1">Total visualizations done</p>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={analytics.trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={{ fill: '#0ea5e9', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Latest Prompts */}
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-600 text-sm font-medium">Latest 10 Prompts entered</p>
                <span className="text-gray-400">⋮</span>
              </div>

              <div className="space-y-2">
                {analytics.latestPrompts.map((prompt, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-gray-50 rounded border border-gray-200 text-sm text-gray-700"
                  >
                    "{prompt}"
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Pincodes Table */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-600 text-sm font-medium">Top 10 Pincodes with Total Visualizations</p>
              <span className="text-gray-400">⋮</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">Pincode</th>
                    <th className="px-4 py-3 text-left text-gray-700 font-semibold">Total Visualizations</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.topPincodes.map((pincode, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900">{pincode.pincode}</td>
                      <td className="px-4 py-3 text-gray-900 font-semibold">
                        {pincode.visualizations.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
