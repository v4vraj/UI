import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { MOCK_VISUALIZATIONS } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

const VisualizationsPage: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [pincode, setPincode] = useState('');

  const itemsPerPage = 6;

  if (!user) return null;

  // Filter visualizations by LOB
  const userVisualizations = MOCK_VISUALIZATIONS.filter(v => v.lobId === user.lob);

  // Filter by date range and pincode
  const filteredVisualizations = useMemo(() => {
    return userVisualizations.filter(v => {
      const vizDate = new Date(v.dateCreated);
      const startDate = dateRange.start ? new Date(dateRange.start) : null;
      const endDate = dateRange.end ? new Date(dateRange.end) : null;

      if (startDate && vizDate < startDate) return false;
      if (endDate && vizDate > endDate) return false;

      // Simulate pincode filtering (in real app, this would be part of the data)
      if (pincode && !v.id.includes(pincode)) return false;

      return true;
    });
  }, [userVisualizations, dateRange, pincode]);

  const totalPages = Math.ceil(filteredVisualizations.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedVisualizations = filteredVisualizations.slice(
    startIdx,
    startIdx + itemsPerPage
  );

  const handleDownloadPDF = (vizId: string) => {
    // Simulate PDF download
    console.log(`Downloading PDF for visualization ${vizId}`);
    alert(`PDF download initiated for visualization ${vizId}`);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };

  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPincode(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-6">
            <h1 className="text-2xl font-bold text-gray-900">Visualizations</h1>
            <p className="text-gray-600 text-sm">
              Viewing {user.role === 'LOB Manager' ? 'all' : 'assigned'} visualizations for{' '}
              <span className="font-semibold">{user.lob}</span>
            </p>
          </div>
        </header>

        <div className="p-8 space-y-6">
          {/* Filters */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date Range <span className="text-xs text-gray-500">(Max 1 month)</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  name="start"
                  value={dateRange.start}
                  onChange={handleDateChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="Start date"
                />
                <span className="self-center text-gray-500">-</span>
                <input
                  type="date"
                  name="end"
                  value={dateRange.end}
                  onChange={handleDateChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                  placeholder="End date"
                />
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pincode <span className="text-xs text-gray-500">(Optional)</span>
              </label>
              <input
                type="text"
                value={pincode}
                onChange={handlePincodeChange}
                placeholder="Enter pincode"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          {/* Visualizations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedVisualizations.length > 0 ? (
              paginatedVisualizations.map((viz) => (
                <div key={viz.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Images Section */}
                  <div className="grid grid-cols-2 gap-2 p-4 bg-gray-50">
                    {/* Input Image */}
                    <div>
                      <p className="text-xs font-semibold text-gray-700 mb-2">Input Image</p>
                      <img
                        src={viz.inputImage}
                        alt="Input"
                        className="w-full h-32 object-cover rounded border border-gray-200"
                      />
                    </div>
                    {/* Output Image */}
                    <div>
                      <p className="text-xs font-semibold text-gray-700 mb-2">Output Image</p>
                      <img
                        src={viz.outputImage}
                        alt="Output"
                        className="w-full h-32 object-cover rounded border border-gray-200"
                      />
                    </div>
                  </div>

                  {/* Products Section */}
                  <div className="p-4">
                    <p className="text-xs font-semibold text-gray-700 mb-3">Products Used</p>
                    <div className="space-y-2 mb-4">
                      {viz.productsUsed.map((product, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          {product.color && (
                            <div
                              className="w-6 h-6 rounded border border-gray-300"
                              style={{ backgroundColor: product.color }}
                            />
                          )}
                          <div className="text-xs">
                            <p className="font-semibold text-gray-900">{product.sku}</p>
                            <p className="text-gray-600">{product.name}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Meta Info */}
                    <div className="text-xs text-gray-600 mb-4 py-2 border-t border-gray-200">
                      <p>Created: {format(new Date(viz.dateCreated), 'MMM dd, yyyy')}</p>
                      <p>By: {viz.createdBy}</p>
                    </div>

                    {/* Download Button */}
                    {user.role === 'LOB Manager' || user.role === 'User' ? (
                      <button
                        onClick={() => handleDownloadPDF(viz.id)}
                        className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg text-sm font-semibold transition-colors"
                      >
                        <Download size={16} />
                        Download PDF
                      </button>
                    ) : null}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-600 text-lg">No visualizations found</p>
                <p className="text-gray-500 text-sm">Try adjusting your filters</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {filteredVisualizations.length > 0 && (
            <div className="flex items-center justify-center gap-2 py-6">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx + 1}
                    onClick={() => setCurrentPage(idx + 1)}
                    className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                      currentPage === idx + 1
                        ? 'bg-teal-600 text-white'
                        : 'bg-white border border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default VisualizationsPage;
