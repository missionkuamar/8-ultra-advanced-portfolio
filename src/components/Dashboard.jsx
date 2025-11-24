// src/components/Dashboard.jsx
import React from 'react';

const Dashboard = () => {
  const stats = [
    { name: 'Total Students', value: '1,248', change: '+12%', color: 'blue' },
    { name: 'Active Batches', value: '24', change: '+3', color: 'green' },
    { name: 'Monthly Revenue', value: '$45.2K', change: '+18%', color: 'purple' },
    { name: 'Attendance Rate', value: '94%', change: '+2%', color: 'orange' }
  ];

  const recentActivities = [
    { student: 'Aarav Sharma', action: 'Fee Paid', time: '2 min ago', amount: '$500' },
    { student: 'Priya Patel', action: 'New Enrollment', time: '15 min ago', amount: '' },
    { student: 'Rohan Kumar', action: 'Batch Changed', time: '1 hour ago', amount: '' },
    { student: 'Neha Gupta', action: 'Fee Reminder', time: '2 hours ago', amount: '' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-100">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your coaching center today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`bg-${stat.color}-100 p-3 rounded-full`}>
                <div className={`w-6 h-6 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-full flex items-center justify-center`}>
                  <span className="text-white text-xs font-bold">↑</span>
                </div>
              </div>
            </div>
            <p className={`text-sm text-${stat.color}-600 mt-2`}>{stat.change} from last month</p>
          </div>
        ))}
      </div>

      {/* Charts and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Overview</h3>
          <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold text-xl">$</span>
              </div>
              <p className="text-gray-600">Interactive Revenue Chart</p>
              <p className="text-sm text-gray-500">(Premium Feature)</p>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {activity.student.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.student}</p>
                    <p className="text-sm text-gray-500">{activity.action}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{activity.time}</p>
                  {activity.amount && (
                    <p className="text-green-600 font-semibold">{activity.amount}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Add Student', 'Create Batch', 'Send Notification', 'Generate Report'].map((action, index) => (
            <button key={index} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-center">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-xl">+</span>
                </div>
                <span className="font-semibold">{action}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;