import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import { Employee, AttendanceRecord, AttendanceFormData } from '../../types'
import { calculateTotalHours, determineAttendanceStatus } from '../../utils/attendance'

interface AttendanceFormProps {
  employee: Employee
  attendance?: AttendanceRecord
  onClose: () => void
}

export function AttendanceForm({ employee, attendance, onClose }: AttendanceFormProps) {
  const { dispatch } = useAppContext()
  const isEditing = !!attendance

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<AttendanceFormData>({
    defaultValues: attendance ? {
      date: attendance.date,
      checkIn: attendance.checkIn || '',
      checkOut: attendance.checkOut || '',
      breakStart: attendance.breakStart || '',
      breakEnd: attendance.breakEnd || '',
      status: attendance.status,
      notes: attendance.notes
    } : {
      date: new Date().toISOString().split('T')[0],
      checkIn: '',
      checkOut: '',
      breakStart: '',
      breakEnd: '',
      status: 'present' as const,
      notes: ''
    }
  })

  const watchedValues = watch()

  async function onSubmit(data: AttendanceFormData) {
    try {
      const totalHours = calculateTotalHours(
        data.checkIn,
        data.checkOut,
        data.breakStart || undefined,
        data.breakEnd || undefined
      )

      const autoStatus = data.checkIn ? determineAttendanceStatus(data.checkIn) : 'absent'

      const attendanceData: AttendanceRecord = {
        id: attendance?.id || crypto.randomUUID(),
        employeeId: employee.id,
        date: data.date,
        checkIn: data.checkIn || null,
        checkOut: data.checkOut || null,
        breakStart: data.breakStart || null,
        breakEnd: data.breakEnd || null,
        status: data.status || autoStatus,
        notes: data.notes,
        totalHours
      }

      if (isEditing) {
        dispatch({ type: 'UPDATE_ATTENDANCE', payload: attendanceData })
      } else {
        dispatch({ type: 'ADD_ATTENDANCE', payload: attendanceData })
      }

      onClose()
    } catch (error) {
      console.error('Error saving attendance:', error)
    }
  }

  // Calculate preview hours
  const previewHours = calculateTotalHours(
    watchedValues.checkIn,
    watchedValues.checkOut,
    watchedValues.breakStart || undefined,
    watchedValues.breakEnd || undefined
  )

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {isEditing ? 'Edit Attendance' : 'Add Attendance'} - {employee.firstName} {employee.lastName}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date *
            </label>
            <input
              type="date"
              {...register('date', { required: 'Date is required' })}
              className="input"
            />
            {errors.date && (
              <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Check In
              </label>
              <input
                type="time"
                {...register('checkIn')}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Check Out
              </label>
              <input
                type="time"
                {...register('checkOut')}
                className="input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Break Start
              </label>
              <input
                type="time"
                {...register('breakStart')}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Break End
              </label>
              <input
                type="time"
                {...register('breakEnd')}
                className="input"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status *
            </label>
            <select
              {...register('status', { required: 'Status is required' })}
              className="input"
            >
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="half-day">Half Day</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              {...register('notes')}
              className="input"
              rows={3}
              placeholder="Optional notes about this attendance record..."
            />
          </div>

          {/* Preview */}
          {previewHours > 0 && (
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Calculated Hours:</span> {previewHours}h
              </p>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary">
              {isSubmitting ? 'Saving...' : (isEditing ? 'Update' : 'Add')} Record
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
