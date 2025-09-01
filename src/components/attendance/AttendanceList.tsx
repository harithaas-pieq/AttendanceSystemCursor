import { useState } from 'react'
import { Clock, Plus, Pencil, Trash2, Calendar } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import { Employee, AttendanceRecord } from '../../types'
import { formatTime } from '../../utils/attendance'

interface AttendanceListProps {
  employee: Employee
  onAddAttendance: () => void
  onEditAttendance: (attendance: AttendanceRecord) => void
  onQuickCheckIn: () => void
}

export function AttendanceList({ employee, onAddAttendance, onEditAttendance, onQuickCheckIn }: AttendanceListProps) {
  const { attendanceRecords, dispatch } = useAppContext()
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const employeeAttendance = attendanceRecords
    .filter(record => record.employeeId === employee.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const todayAttendance = employeeAttendance.find(
    record => record.date === new Date().toISOString().split('T')[0]
  )

  function handleDeleteAttendance(attendanceId: string) {
    if (deleteConfirm === attendanceId) {
      dispatch({ type: 'DELETE_ATTENDANCE', payload: attendanceId })
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(attendanceId)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  return (
    <div className="space-y-6">
      {/* Employee Header */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {employee.firstName} {employee.lastName}
            </h2>
            <p className="text-gray-600">{employee.department} • {employee.role}</p>
          </div>
          <div className="flex space-x-3">
            {!todayAttendance ? (
              <button onClick={onQuickCheckIn} className="btn btn-success">
                <Clock className="h-4 w-4 mr-2" />
                Quick Check-in
              </button>
            ) : (
              <div className="text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  Checked in at {formatTime(todayAttendance.checkIn || '')}
                </div>
              </div>
            )}
            <button onClick={onAddAttendance} className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Record
            </button>
          </div>
        </div>
      </div>

      {/* Today's Status */}
      {todayAttendance && (
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-blue-900">Today's Attendance</h3>
              <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-blue-600 font-medium">Check In:</span>
                  <p className="text-blue-900">{formatTime(todayAttendance.checkIn || '')}</p>
                </div>
                <div>
                  <span className="text-blue-600 font-medium">Check Out:</span>
                  <p className="text-blue-900">{formatTime(todayAttendance.checkOut || '')}</p>
                </div>
                <div>
                  <span className="text-blue-600 font-medium">Total Hours:</span>
                  <p className="text-blue-900">{todayAttendance.totalHours}h</p>
                </div>
                <div>
                  <span className="text-blue-600 font-medium">Status:</span>
                  <span className={`status-badge ml-1 status-${todayAttendance.status}`}>
                    {todayAttendance.status}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onEditAttendance(todayAttendance)}
              className="btn btn-sm btn-secondary"
            >
              <Pencil className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Attendance History */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Attendance History
          </h3>
        </div>

        {employeeAttendance.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No attendance records</h3>
            <p className="mt-1 text-sm text-gray-500">Start tracking attendance for this employee.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Break</th>
                  <th>Total Hours</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employeeAttendance.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="font-medium">
                      {new Date(record.date).toLocaleDateString()}
                    </td>
                    <td>{formatTime(record.checkIn || '')}</td>
                    <td>{formatTime(record.checkOut || '')}</td>
                    <td>
                      {record.breakStart && record.breakEnd
                        ? `${formatTime(record.breakStart)} - ${formatTime(record.breakEnd)}`
                        : '--'
                      }
                    </td>
                    <td>{record.totalHours}h</td>
                    <td>
                      <span className={`status-badge status-${record.status}`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="max-w-xs truncate" title={record.notes}>
                      {record.notes || '--'}
                    </td>
                    <td>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => onEditAttendance(record)}
                          className="btn btn-sm btn-secondary"
                          title="Edit Record"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteAttendance(record.id)}
                          className={`btn btn-sm ${deleteConfirm === record.id ? 'btn-danger' : 'btn-secondary'}`}
                          title={deleteConfirm === record.id ? 'Click again to confirm' : 'Delete Record'}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
