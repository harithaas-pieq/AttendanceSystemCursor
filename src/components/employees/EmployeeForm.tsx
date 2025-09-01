import { useForm } from 'react-hook-form'
import { X } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import { Employee, EmployeeFormData } from '../../types'

interface EmployeeFormProps {
  employee?: Employee
  onClose: () => void
}

export function EmployeeForm({ employee, onClose }: EmployeeFormProps) {
  const { dispatch } = useAppContext()
  const isEditing = !!employee

  const { employees } = useAppContext()
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<EmployeeFormData>({
    defaultValues: employee ? {
      empId: employee.empId,
      firstName: employee.firstName,
      lastName: employee.lastName,
      role: employee.role,
      department: employee.department,
      reportingTo: employee.reportingTo || ''
    } : {
      empId: '',
      firstName: '',
      lastName: '',
      role: '',
      department: '',
      reportingTo: ''
    }
  })

  // Generate next employee ID
  function generateNextEmpId() {
    const existingIds = employees.map(emp => emp.empId).sort()
    const lastId = existingIds[existingIds.length - 1]
    if (!lastId) return 'EMP001'
    
    const num = parseInt(lastId.substring(3)) + 1
    return `EMP${num.toString().padStart(3, '0')}`
  }

  async function onSubmit(data: EmployeeFormData) {
    try {
      const employeeData: Employee = {
        id: employee?.id || crypto.randomUUID(),
        empId: data.empId || generateNextEmpId(),
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
        department: data.department,
        reportingTo: data.reportingTo || null
      }

      if (isEditing) {
        dispatch({ type: 'UPDATE_EMPLOYEE', payload: employeeData })
      } else {
        dispatch({ type: 'ADD_EMPLOYEE', payload: employeeData })
      }

      onClose()
    } catch (error) {
      console.error('Error saving employee:', error)
    }
  }

  const departments = [
    'Engineering',
    'Human Resources',
    'Marketing',
    'Sales',
    'Finance',
    'Operations',
    'Customer Support'
  ]

  const roles = [
    'Software Developer',
    'Senior Software Developer',
    'Team Lead',
    'Engineering Manager',
    'HR Manager',
    'HR Executive',
    'Marketing Manager',
    'Sales Manager',
    'Finance Manager',
    'Operations Manager',
    'CEO',
    'CTO',
    'Other'
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {isEditing ? 'Edit Employee' : 'Add New Employee'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee ID *
            </label>
            <input
              {...register('empId', { required: 'Employee ID is required' })}
              className="input"
              placeholder={isEditing ? undefined : generateNextEmpId()}
              readOnly={isEditing}
            />
            {errors.empId && (
              <p className="mt-1 text-sm text-red-600">{errors.empId.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name *
              </label>
              <input
                {...register('firstName', { required: 'First name is required' })}
                className="input"
                placeholder="John"
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name *
              </label>
              <input
                {...register('lastName', { required: 'Last name is required' })}
                className="input"
                placeholder="Doe"
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role *
            </label>
            <select
              {...register('role', { required: 'Role is required' })}
              className="input"
            >
              <option value="">Select Role</option>
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            {errors.role && (
              <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department *
            </label>
            <select
              {...register('department', { required: 'Department is required' })}
              className="input"
            >
              <option value="">Select Department</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && (
              <p className="mt-1 text-sm text-red-600">{errors.department.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reports To
            </label>
            <select
              {...register('reportingTo')}
              className="input"
            >
              <option value="">Select Manager (Optional)</option>
              {employees
                .filter(emp => emp.id !== employee?.id) // Don't show self
                .map(emp => (
                  <option key={emp.id} value={emp.id}>
                    {emp.firstName} {emp.lastName} ({emp.empId})
                  </option>
                ))}
            </select>
            {errors.reportingTo && (
              <p className="mt-1 text-sm text-red-600">{errors.reportingTo.message}</p>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary">
              {isSubmitting ? 'Saving...' : (isEditing ? 'Update' : 'Add')} Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
