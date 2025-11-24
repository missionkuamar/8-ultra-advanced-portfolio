// src/components/BatchManager.jsx
import React, { useState } from 'react';

const BatchManager = () => {
  const [batches, setBatches] = useState([
    { id: 1, name: 'NEET 2024 Batch A', subject: 'Medical', students: 45, capacity: 50, timing: '8:00 AM - 10:00 AM', status: 'active' },
    { id: 2, name: 'JEE Advanced 2024', subject: 'Engineering', students: 38, capacity: 40, timing: '10:00 AM - 12:00 PM', status: 'active' },
    { id: 3, name: 'Foundation IX', subject: 'School', students: 25, capacity: 30, timing: '4:00 PM - 6:00 PM', status: 'active' },
    { id: 4, name: 'CA Foundation', subject: 'Commerce', students: 20, capacity: 25, timing: '6:00 PM - 8:00 PM', status: 'active' }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Batch Management</h1>
            <p className="text-gray-600 mt-2">Create and manage all your coaching batches efficiently</p>
          </div>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-semibold"
          >
            + Create New Batch
          </button>
        </div>
      </div>

      {/* Batch Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-4 shadow-lg">
          <p className="text-sm opacity-90">Total Batches</p>
          <p className="text-2xl font-bold mt-1">12</p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-4 shadow-lg">
          <p className="text-sm opacity-90">Active Students</p>
          <p className="text-2xl font-bold mt-1">328</p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl p-4 shadow-lg">
          <p className="text-sm opacity-90">Capacity Used</p>
          <p className="text-2xl font-bold mt-1">84%</p>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl p-4 shadow-lg">
          <p className="text-sm opacity-90">New This Month</p>
          <p className="text-2xl font-bold mt-1">3</p>
        </div>
      </div>

      {/* Batch Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {batches.map((batch) => (
          <div key={batch.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{batch.name}</h3>
                  <p className="text-gray-600 mt-1">{batch.subject}</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                  {batch.status}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Students</span>
                  <span className="font-semibold">{batch.students}/{batch.capacity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Timing</span>
                  <span className="font-semibold">{batch.timing}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full" 
                    style={{ width: `${(batch.students / batch.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex space-x-2 mt-6">
                <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors font-medium">
                  Edit
                </button>
                <button className="flex-1 bg-green-50 text-green-600 py-2 rounded-lg hover:bg-green-100 transition-colors font-medium">
                  Students
                </button>
                <button className="flex-1 bg-purple-50 text-purple-600 py-2 rounded-lg hover:bg-purple-100 transition-colors font-medium">
                  Schedule
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Batch Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Create New Batch</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Batch Name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Select Subject</option>
                <option>Medical</option>
                <option>Engineering</option>
                <option>School</option>
                <option>Commerce</option>
              </select>
              <input type="number" placeholder="Capacity" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <input type="text" placeholder="Timing" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <div className="flex space-x-3">
                <button className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium">
                  Cancel
                </button>
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:shadow-lg transition-all font-medium">
                  Create Batch
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchManager;