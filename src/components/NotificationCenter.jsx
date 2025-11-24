// src/components/NotificationCenter.jsx
import React, { useState } from 'react';

const NotificationCenter = () => {
  const [activeTab, setActiveTab] = useState('whatsapp');
  const [message, setMessage] = useState('');
  const [selectedStudents, setSelectedStudents] = useState([]);

  const students = [
    { id: 1, name: 'Aarav Sharma', phone: '+91 98765 43210', selected: false },
    { id: 2, name: 'Priya Patel', phone: '+91 98765 43211', selected: false },
    { id: 3, name: 'Rohan Kumar', phone: '+91 98765 43212', selected: false },
    { id: 4, name: 'Neha Gupta', phone: '+91 98765 43213', selected: false }
  ];

  const templates = [
    { id: 1, name: 'Fee Reminder', content: 'Dear {name}, your fee of {amount} is due on {date}. Please pay at the earliest.' },
    { id: 2, name: 'Class Update', content: 'Class timing for {batch} has been updated. New timing: {time}' },
    { id: 3, name: 'Test Schedule', content: 'Important test scheduled for {subject} on {date}. Please be prepared.' },
    { id: 4, name: 'Holiday Notice', content: 'The center will remain closed on {date} due to {reason}.' }
  ];

  const sentNotifications = [
    { id: 1, type: 'WhatsApp', to: 'Aarav Sharma', message: 'Fee reminder sent', status: 'Delivered', time: '2 hours ago' },
    { id: 2, type: 'SMS', to: 'Priya Patel', message: 'Test schedule update', status: 'Sent', time: '4 hours ago' },
    { id: 3, type: 'WhatsApp', to: 'All Students', message: 'Holiday notice', status: 'Delivered', time: '1 day ago' }
  ];

  const toggleStudentSelection = (studentId) => {
    setSelectedStudents(prev =>
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-100">
        <h1 className="text-3xl font-bold text-gray-900">Notification Center</h1>
        <p className="text-gray-600 mt-2">Send WhatsApp/SMS notifications to students and parents</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Message Composer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Channel Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex space-x-4 mb-6">
              {['whatsapp', 'sms', 'email'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Message Composer */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows="6"
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Type your message here..."
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-gray-500">{message.length}/1000 characters</span>
                  <span className="text-sm text-gray-500">~2 messages</span>
                </div>
              </div>

              {/* Quick Templates */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quick Templates</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      onClick={() => setMessage(template.content)}
                      className="bg-gray-50 hover:bg-gray-100 p-3 rounded-lg text-left transition-colors duration-200 border border-gray-200"
                    >
                      <div className="font-medium text-gray-900">{template.name}</div>
                      <div className="text-sm text-gray-600 truncate">{template.content}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Student Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Students</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {students.map((student) => (
                <div
                  key={student.id}
                  onClick={() => toggleStudentSelection(student.id)}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    selectedStudents.includes(student.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.phone}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 ${
                      selectedStudents.includes(student.id)
                        ? 'bg-blue-500 border-blue-500'
                        : 'border-gray-300'
                    }`}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center mt-4">
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Select All
              </button>
              <span className="text-sm text-gray-500">
                {selectedStudents.length} students selected
              </span>
            </div>
          </div>
        </div>

        {/* Right Column - Preview and History */}
        <div className="space-y-6">
          {/* Message Preview */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
            <div className="bg-gray-50 rounded-xl p-4 min-h-[200px]">
              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <div className="text-sm text-gray-600 mb-2">WhatsApp Message</div>
                <div className="text-gray-800 whitespace-pre-wrap">{message || 'Your message will appear here...'}</div>
                <div className="flex justify-between items-center mt-4 pt-3 border-t">
                  <span className="text-xs text-gray-500">EduCRM Pro</span>
                  <span className="text-xs text-gray-500">Now</span>
                </div>
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl mt-4 font-semibold hover:shadow-lg transition-all duration-300">
              Send to {selectedStudents.length} Students
            </button>
          </div>

          {/* Sent History */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Notifications</h3>
            <div className="space-y-3">
              {sentNotifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    notification.type === 'WhatsApp' 
                      ? 'bg-green-100 text-green-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    {notification.type === 'WhatsApp' ? 'W' : 'S'}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div className="font-medium text-gray-900">{notification.to}</div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        notification.status === 'Delivered' 
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {notification.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Sent', value: '1,248', change: '+12%' },
            { label: 'Delivery Rate', value: '98%', change: '+2%' },
            { label: 'Response Rate', value: '45%', change: '+8%' },
            { label: 'This Month', value: '284', change: '+24%' }
          ].map((stat, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-100 p-4 rounded-xl text-center">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              <div className="text-xs text-green-600 mt-1">{stat.change}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;