// src/App.jsx
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import BatchManager from './components/BatchManager';
import StudentTracker from './components/StudentTracker';
import FeeManager from './components/FeeManager';
import Timetable from './components/Timetable';
import NotificationCenter from './components/NotificationCenter';

function App() {
  const [activeComponent, setActiveComponent] = useState('dashboard');

  const components = {
    dashboard: <Dashboard />,
    batches: <BatchManager />,
    students: <StudentTracker />,
    fees: <FeeManager />,
    timetable: <Timetable />,
    notifications: <NotificationCenter />
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-xl border-b border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="h-8 w-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
                <span className="ml-2 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EduCRM Pro
                </span>
              </div>
              <div className="hidden md:ml-6 md:flex md:space-x-8">
                {Object.keys(components).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveComponent(key)}
                    className={`${
                      activeComponent === key
                        ? 'border-blue-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium capitalize`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold text-sm">
                Premium Edition
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-b">
        <div className="px-2 pt-2 pb-3 space-y-1">
          {Object.keys(components).map((key) => (
            <button
              key={key}
              onClick={() => setActiveComponent(key)}
              className={`${
                activeComponent === key
                  ? 'bg-blue-50 text-blue-700 border-blue-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              } block w-full text-left px-3 py-2 rounded-md text-base font-medium border-l-4 capitalize`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {components[activeComponent]}
      </main>
    </div>
  );
}

export default App;