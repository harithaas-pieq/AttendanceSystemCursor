import { useState } from 'react'
import { Clock, Calendar, CheckCircle, LogIn, LogOut, History } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useAppContext } from '../../context/AppContext'
import { getCurrentTime, getCurrentDate } from '../../utils/attendance'

export function EmployeePanel() {
  const { user } = useAuth()
  const { employees, attendanceRecords, dispatch } = useAppContext()
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  // Find employee record by empId
  const employee = employees.find(emp => emp.empId === user?.empId)
  
  // Get today's attendance record
  const today = getCurrentDate()
  const todayRecord = attendanceRecords.find(
    record => record.employeeId === employee?.id && record.date === today
  )

  // Get recent attendance records (last 7 days)
  const recentRecords = attendanceRecords
    .filter(record => record.employeeId === employee?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 7)

  async function handleCheckIn() {
    if (!employee) return
    
    setIsCheckingIn(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const currentTime = getCurrentTime()
    
    if (todayRecord) {
      // Update existing record
      const updatedRecord = {
        ...todayRecord,
        checkIn: currentTime,
        status: 'present' as const
      }
      dispatch({ type: 'UPDATE_ATTENDANCE', payload: updatedRecord })
    } else {
      // Create new record
      const newRecord = {
        id: crypto.randomUUID(),
        employeeId: employee.id,
        date: today,
        checkIn: currentTime,
        checkOut: null,
        breakStart: null,
        breakEnd: null,
        status: 'present' as const,
        notes: '',
        totalHours: 0
      }
      dispatch({ type: 'ADD_ATTENDANCE', payload: newRecord })
    }
    
    setIsCheckingIn(false)
  }

  async function handleCheckOut() {
    if (!employee || !todayRecord) return
    
    setIsCheckingOut(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const currentTime = getCurrentTime()
    
    // Calculate total hours
    const checkInTime = todayRecord.checkIn
    let totalHours = 0
    
    if (checkInTime) {
      const [checkInHour, checkInMin] = checkInTime.split(':').map(Number)
      const [checkOutHour, checkOutMin] = currentTime.split(':').map(Number)
      
      const checkInMinutes = checkInHour * 60 + checkInMin
      const checkOutMinutes = checkOutHour * 60 + checkOutMin
      
      let workMinutes = checkOutMinutes - checkInMinutes
      
      // Deduct break time if exists
      if (todayRecord.breakStart && todayRecord.breakEnd) {
        const [breakStartHour, breakStartMin] = todayRecord.breakStart.split(':').map(Number)
        const [breakEndHour, breakEndMin] = todayRecord.breakEnd.split(':').map(Number)
        
        const breakStartMinutes = breakStartHour * 60 + breakStartMin
        const breakEndMinutes = breakEndHour * 60 + breakEndMin
        
        workMinutes -= (breakEndMinutes - breakStartMinutes)
      }
      
      totalHours = Math.round((workMinutes / 60) * 100) / 100
    }
    
    const updatedRecord = {
      ...todayRecord,
      checkOut: currentTime,
      totalHours
    }
    
    dispatch({ type: 'UPDATE_ATTENDANCE', payload: updatedRecord })
    setIsCheckingOut(false)
  }

  if (!employee) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Employee Record Not Found</h2>
          <p className="mt-2 text-gray-600">Please contact your administrator to set up your employee profile.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, {employee.firstName}!
            </h1>
            <p className="mt-2 text-gray-600">
              {employee.empId} • {employee.department} • {employee.role}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>{new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="mt-1 text-lg font-semibold text-gray-900">
              {new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Today's Status */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-blue-600" />
          Today's Attendance
        </h2>

        {todayRecord ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <LogIn className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-sm text-gray-500">Check In</p>
              <p className="text-xl font-bold text-gray-900">
                {todayRecord.checkIn || '--'}
              </p>
            </div>

            <div className="text-center">
              <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <LogOut className="h-6 w-6 text-red-600" />
              </div>
              <p className="text-sm text-gray-500">Check Out</p>
              <p className="text-xl font-bold text-gray-900">
                {todayRecord.checkOut || '--'}
              </p>
            </div>

            <div className="text-center">
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-sm text-gray-500">Total Hours</p>
              <p className="text-xl font-bold text-gray-900">
                {todayRecord.totalHours}h
              </p>
            </div>

            <div className="text-center">
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-sm text-gray-500">Status</p>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                todayRecord.status === 'present' ? 'bg-green-100 text-green-800' :
                todayRecord.status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                todayRecord.status === 'half-day' ? 'bg-orange-100 text-orange-800' :
                'bg-red-100 text-red-800'
              }`}>
                {todayRecord.status}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Clock className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">No attendance record for today</h3>
            <p className="mt-1 text-sm text-gray-500">Start your day by checking in below.</p>
          </div>
        )}

        {/* Check In/Out Buttons */}
        <div className="mt-8 flex justify-center space-x-4">
          {!todayRecord?.checkIn ? (
            <button
              onClick={handleCheckIn}
              disabled={isCheckingIn}
              className="btn btn-success flex items-center px-8 py-3 text-lg"
            >
              <LogIn className="h-5 w-5 mr-2" />
              {isCheckingIn ? 'Checking In...' : 'Check In'}
            </button>
          ) : !todayRecord?.checkOut ? (
            <button
              onClick={handleCheckOut}
              disabled={isCheckingOut}
              className="btn btn-danger flex items-center px-8 py-3 text-lg"
            >
              <LogOut className="h-5 w-5 mr-2" />
              {isCheckingOut ? 'Checking Out...' : 'Check Out'}
            </button>
          ) : (
            <div className="text-center">
              <div className="inline-flex items-center px-6 py-3 rounded-lg bg-gray-100 text-gray-600">
                <CheckCircle className="h-5 w-5 mr-2" />
                Day completed
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Attendance History */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <History className="h-5 w-5 mr-2 text-blue-600" />
            Recent Attendance History
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check In
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check Out
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Hours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentRecords.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.checkIn || '--'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.checkOut || '--'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.totalHours}h
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      record.status === 'present' ? 'bg-green-100 text-green-800' :
                      record.status === 'late' ? 'bg-yellow-100 text-yellow-800' :
                      record.status === 'half-day' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentRecords.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No attendance records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
