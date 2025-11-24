// src/components/FeeManager.jsx
import React, { useState } from 'react';

const FeeManager = () => {
  const [feeRecords, setFeeRecords] = useState([
    { id: 1, student: 'Aarav Sharma', batch: 'NEET 2024', amount: 15000, paid: 12000, due: 3000, status: 'Partial', dueDate: '2024-02-15' },
    { id: 2, student: 'Priya Patel', batch: 'JEE Advanced', amount: 18000, paid: 18000, due: 0, status: 'Paid', dueDate: '2024-02-10' },
    { id: 3, student: 'Rohan Kumar', batch: 'Foundation IX', amount: 12000, paid: 0, due: 12000, status: 'Overdue', dueDate: '2024-01-31' },
    { id: 4, student: 'Neha Gupta', batch: 'CA Foundation', amount: 16000, paid: 16000, due: 0, status: 'Paid', dueDate: '2024-02-20' }
  ]);

  const [selectedStatus, setSelectedStatus] = useState('All');

  const statusFilters = ['All', 'Paid', 'Partial', 'Overdue'];

  const filteredRecords = selectedStatus === 'All' 
    ? feeRecords 
    : feeRecords.filter(record => record.status === selectedStatus);

  const totalRevenue = feeRecords.reduce((sum, record) => sum + record.paid, 0);
  const totalDue = feeRecords.reduce((sum, record) => sum + record.due, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Fee Management</h1>
            <p className="text-gray-600 mt-2">Manage student fees, track payments, and send reminders</p>
          </div>
          <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold">
            + Record Payment
          </button>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Total Collected</p>
              <p className="text-2xl font-bold mt-1">₹{totalRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
          </div>
          <p className="text-sm opacity-90 mt-2">+12% from last month</p>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Pending Dues</p>
              <p className="text-2xl font-bold mt-1">₹{totalDue.toLocaleString()}</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-sm opacity-90 mt-2">8 students have pending fees</p>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">This Month</p>
              <p className="text-2xl font-bold mt-1">₹84,500</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <p className="text-sm opacity-90 mt-2">+18% from last month</p>
        </div>
      </div>

      {/* Status Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-4">
        <div className="flex space-x-2 overflow-x-auto">
          {statusFilters.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ${
                selectedStatus === status
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Fee Records Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Student</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Batch</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Paid</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Due</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Due Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {record.student.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{record.student}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{record.batch}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">₹{record.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">₹{record.paid.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">₹{record.due.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      record.status === 'Paid' 
                        ? 'bg-green-100 text-green-800'
                        : record.status === 'Partial'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 text-xs">Collect</button>
                      <button className="text-green-600 hover:text-green-900 text-xs">Remind</button>
                      <button className="text-purple-600 hover:text-purple-900 text-xs">Receipt</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Send Reminders', desc: 'Bulk WhatsApp/SMS', color: 'from-orange-500 to-red-500' },
          { title: 'Generate Invoice', desc: 'Create fee receipts', color: 'from-green-500 to-emerald-600' },
          { title: 'Export Report', desc: 'Download Excel', color: 'from-blue-500 to-purple-600' },
          { title: 'Fee Structure', desc: 'Manage plans', color: 'from-purple-500 to-pink-600' }
        ].map((action, index) => (
          <button key={index} className={`bg-gradient-to-r ${action.color} text-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}>
            <div className="text-center">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">+</span>
              </div>
              <div className="font-semibold">{action.title}</div>
              <div className="text-xs opacity-90 mt-1">{action.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FeeManager;