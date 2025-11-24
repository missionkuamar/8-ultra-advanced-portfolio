// src/components/Timetable.jsx
import React, { useState } from 'react';

const Timetable = () => {
  const [selectedView, setSelectedView] = useState('weekly');
  const [currentWeek, setCurrentWeek] = useState(new Date());

  // Sample timetable data
  const weeklySchedule = [
    {
      day: 'Monday',
      date: 'Jan 15',
      sessions: [
        { time: '8:00-10:00', batch: 'NEET 2024', subject: 'Physics', teacher: 'Dr. Sharma', room: 'Lab-1', type: 'Regular' },
        { time: '10:00-12:00', batch: 'JEE Advanced', subject: 'Mathematics', teacher: 'Prof. Kumar', room: 'Class-A', type: 'Regular' },
        { time: '2:00-4:00', batch: 'Foundation IX', subject: 'Science', teacher: 'Ms. Patel', room: 'Class-B', type: 'Revision' },
        { time: '4:00-6:00', batch: 'CA Foundation', subject: 'Accounts', teacher: 'Mr. Gupta', room: 'Class-C', type: 'Regular' }
      ]
    },
    {
      day: 'Tuesday',
      date: 'Jan 16',
      sessions: [
        { time: '8:00-10:00', batch: 'NEET 2024', subject: 'Chemistry', teacher: 'Dr. Reddy', room: 'Lab-2', type: 'Practical' },
        { time: '10:00-12:00', batch: 'JEE Advanced', subject: 'Physics', teacher: 'Dr. Verma', room: 'Class-A', type: 'Regular' },
        { time: '2:00-4:00', batch: 'Foundation X', subject: 'Mathematics', teacher: 'Mr. Singh', room: 'Class-B', type: 'Test' }
      ]
    },
    {
      day: 'Wednesday',
      date: 'Jan 17',
      sessions: [
        { time: '8:00-10:00', batch: 'NEET 2024', subject: 'Biology', teacher: 'Dr. Sharma', room: 'Lab-1', type: 'Regular' },
        { time: '10:00-12:00', batch: 'JEE Advanced', subject: 'Chemistry', teacher: 'Prof. Kumar', room: 'Class-A', type: 'Doubt' },
        { time: '4:00-6:00', batch: 'CA Foundation', subject: 'Law', teacher: 'Ms. Joshi', room: 'Class-C', type: 'Regular' }
      ]
    },
    {
      day: 'Thursday',
      date: 'Jan 18',
      sessions: [
        { time: '8:00-10:00', batch: 'NEET 2024', subject: 'Physics', teacher: 'Dr. Verma', room: 'Lab-1', type: 'Test' },
        { time: '10:00-12:00', batch: 'Foundation IX', subject: 'Mathematics', teacher: 'Mr. Singh', room: 'Class-B', type: 'Regular' },
        { time: '2:00-4:00', batch: 'JEE Advanced', subject: 'Mathematics', teacher: 'Prof. Kumar', room: 'Class-A', type: 'Revision' }
      ]
    },
    {
      day: 'Friday',
      date: 'Jan 19',
      sessions: [
        { time: '8:00-10:00', batch: 'NEET 2024', subject: 'Chemistry', teacher: 'Dr. Reddy', room: 'Lab-2', type: 'Regular' },
        { time: '10:00-12:00', batch: 'CA Foundation', subject: 'Economics', teacher: 'Mr. Gupta', room: 'Class-C', type: 'Regular' },
        { time: '4:00-6:00', batch: 'Foundation X', subject: 'Science', teacher: 'Ms. Patel', room: 'Class-B', type: 'Practical' }
      ]
    },
    {
      day: 'Saturday',
      date: 'Jan 20',
      sessions: [
        { time: '9:00-11:00', batch: 'All Batches', subject: 'Special Workshop', teacher: 'Guest Faculty', room: 'Auditorium', type: 'Workshop' },
        { time: '11:00-1:00', batch: 'JEE Advanced', subject: 'Mock Test', teacher: 'Prof. Kumar', room: 'Class-A', type: 'Test' }
      ]
    }
  ];

  const timeSlots = [
    '8:00-10:00', '10:00-12:00', '12:00-2:00', '2:00-4:00', '4:00-6:00', '6:00-8:00'
  ];

  const getSessionForTimeSlot = (day, timeSlot) => {
    const daySchedule = weeklySchedule.find(d => d.day === day);
    if (!daySchedule) return null;
    return daySchedule.sessions.find(session => session.time === timeSlot);
  };

  const getTypeColor = (type) => {
    const colors = {
      'Regular': 'from-blue-500 to-blue-600',
      'Test': 'from-red-500 to-red-600',
      'Practical': 'from-green-500 to-green-600',
      'Revision': 'from-purple-500 to-purple-600',
      'Doubt': 'from-orange-500 to-orange-600',
      'Workshop': 'from-pink-500 to-pink-600'
    };
    return colors[type] || 'from-gray-500 to-gray-600';
  };

  const navigateWeek = (direction) => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeek(newWeek);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-blue-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Timetable Management</h1>
            <p className="text-gray-600 mt-2">Manage class schedules, room allocations, and teacher assignments</p>
          </div>
          <div className="flex space-x-4">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold">
              + Create Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Controls and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* View Toggle */}
        <div className="bg-white rounded-2xl shadow-lg p-6 lg:col-span-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex space-x-2">
              {['weekly', 'daily', 'teacher'].map((view) => (
                <button
                  key={view}
                  onClick={() => setSelectedView(view)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    selectedView === view
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {view.charAt(0).toUpperCase() + view.slice(1)} View
                </button>
              ))}
            </div>
            
            {/* Week Navigation */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigateWeek('prev')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="font-semibold text-gray-900">
                Week of {currentWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
              <button 
                onClick={() => navigateWeek('next')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl shadow-lg p-6">
          <div className="text-center">
            <div className="text-2xl font-bold">24</div>
            <div className="text-sm opacity-90">Classes This Week</div>
          </div>
          <div className="w-full bg-white bg-opacity-20 rounded-full h-2 mt-3">
            <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
          <div className="text-xs opacity-90 mt-2 text-center">85% scheduled</div>
        </div>
      </div>

      {/* Weekly Timetable */}
      {selectedView === 'weekly' && (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-7 bg-gradient-to-r from-gray-50 to-blue-50 border-b border-gray-200">
            <div className="p-4 text-sm font-semibold text-gray-600 text-center">Time</div>
            {weeklySchedule.map((day) => (
              <div key={day.day} className="p-4 text-center border-l border-gray-200">
                <div className="font-semibold text-gray-900">{day.day}</div>
                <div className="text-sm text-gray-500">{day.date}</div>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="divide-y divide-gray-200">
            {timeSlots.map((timeSlot) => (
              <div key={timeSlot} className="grid grid-cols-7">
                {/* Time Label */}
                <div className="p-4 text-sm font-medium text-gray-900 bg-gray-50 flex items-center justify-center">
                  {timeSlot}
                </div>
                
                {/* Day Columns */}
                {weeklySchedule.map((day) => {
                  const session = getSessionForTimeSlot(day.day, timeSlot);
                  return (
                    <div key={`${day.day}-${timeSlot}`} className="p-2 border-l border-gray-200 min-h-[100px]">
                      {session ? (
                        <div className={`bg-gradient-to-r ${getTypeColor(session.type)} text-white rounded-xl p-3 h-full transition-all duration-300 hover:shadow-lg cursor-pointer`}>
                          <div className="text-sm font-semibold mb-1">{session.batch}</div>
                          <div className="text-xs opacity-90 mb-1">{session.subject}</div>
                          <div className="text-xs opacity-80">{session.teacher}</div>
                          <div className="text-xs opacity-80 mt-1 flex justify-between">
                            <span>{session.room}</span>
                            <span className="bg-white bg-opacity-20 px-1 rounded">{session.type}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <button className="text-gray-400 hover:text-blue-600 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily View */}
      {selectedView === 'daily' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Today's Schedule - Monday, Jan 15</h3>
              <div className="space-y-4">
                {weeklySchedule[0].sessions.map((session, index) => (
                  <div key={index} className={`bg-gradient-to-r ${getTypeColor(session.type)} text-white rounded-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-lg mb-1">{session.batch}</div>
                        <div className="text-sm opacity-90 mb-2">{session.subject} with {session.teacher}</div>
                        <div className="flex items-center space-x-4 text-xs opacity-80">
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {session.time}
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {session.room}
                          </span>
                        </div>
                      </div>
                      <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs font-semibold">
                        {session.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Daily Stats */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Today's Summary</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Classes</span>
                  <span className="font-semibold">4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Students Expected</span>
                  <span className="font-semibold">148</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Teachers</span>
                  <span className="font-semibold">4</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rooms Used</span>
                  <span className="font-semibold">3</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg p-6">
              <h4 className="font-semibold mb-2">Next Class</h4>
              <div className="text-sm opacity-90">NEET 2024 - Physics</div>
              <div className="text-xs opacity-80 mt-1">Starts in 15 minutes</div>
              <button className="w-full bg-white text-green-600 py-2 rounded-lg font-semibold mt-4 hover:bg-gray-100 transition-colors">
                Start Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teacher View */}
      {selectedView === 'teacher' && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Teacher Schedule</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Dr. Sharma', 'Prof. Kumar', 'Ms. Patel', 'Mr. Gupta', 'Dr. Reddy', 'Dr. Verma'].map((teacher) => (
              <div key={teacher} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {teacher.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{teacher}</div>
                    <div className="text-sm text-gray-500">8 classes/week</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Today's Classes</span>
                    <span className="font-semibold">2</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Students</span>
                    <span className="font-semibold">85</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Specialization</span>
                    <span className="font-semibold text-blue-600">Subject</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  View Schedule
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Generate Timetable', desc: 'Auto-schedule classes', color: 'from-blue-500 to-blue-600', icon: '📅' },
          { title: 'Room Management', desc: 'Allocate classrooms', color: 'from-green-500 to-green-600', icon: '🏫' },
          { title: 'Teacher Assign', desc: 'Assign faculty', color: 'from-purple-500 to-purple-600', icon: '👨‍🏫' },
          { title: 'Export Schedule', desc: 'Download PDF', color: 'from-orange-500 to-orange-600', icon: '📤' }
        ].map((action, index) => (
          <button key={index} className={`bg-gradient-to-r ${action.color} text-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}>
            <div className="text-center">
              <div className="text-2xl mb-2">{action.icon}</div>
              <div className="font-semibold">{action.title}</div>
              <div className="text-xs opacity-90 mt-1">{action.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Special Events</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Parent-Teacher Meeting', date: 'Jan 25, 2024', type: 'Meeting', batch: 'All Batches' },
            { title: 'Annual Science Fair', date: 'Feb 15, 2024', type: 'Event', batch: 'Foundation' },
            { title: 'NEET Mock Test', date: 'Jan 20, 2024', type: 'Test', batch: 'NEET 2024' }
          ].map((event, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-300">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-semibold text-gray-900">{event.title}</div>
                  <div className="text-sm text-gray-500 mt-1">{event.batch}</div>
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
                  {event.type}
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {event.date}
              </div>
              <button className="w-full mt-3 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                Add to Calendar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timetable;