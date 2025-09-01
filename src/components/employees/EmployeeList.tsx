import { useState } from 'react'
import { Pencil, Trash2, Plus, UserCheck } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import { Employee } from '../../types'

interface EmployeeListProps {
  onEditEmployee: (employee: Employee) => void
  onAddEmployee: () => void
  onManageAttendance: (employee: Employee) => void
}

export function EmployeeList({ onEditEmployee, onAddEmployee, onManageAttendance }: EmployeeListProps) {
  const { employees, dispatch } = useAppContext()
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  function handleDeleteEmployee(employeeId: string) {
    if (deleteConfirm === employeeId) {
      dispatch({ type: 'DELETE_EMPLOYEE', payload: employeeId })
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(employeeId)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  if (employees.length === 0) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <Plus className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-medium text-gray-900">No employees</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding your first employee.</p>
          <div className="mt-6">
            <button onClick={onAddEmployee} className="btn btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Employee
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Employees</h2>
        <button onClick={onAddEmployee} className="btn btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          Add Employee
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Reporting To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {employees.map((employee) => {
              const manager = employee.reportingTo 
                ? employees.find(emp => emp.id === employee.reportingTo)
                : null
              
              return (
                <tr key={employee.id} className="hover:bg-gray-50">
                  <td className="font-medium text-primary-600">
                    {employee.empId}
                  </td>
                  <td className="font-medium">
                    {employee.firstName} {employee.lastName}
                  </td>
                  <td className="text-gray-600">{employee.role}</td>
                  <td>{employee.department}</td>
                  <td>
                    {manager ? `${manager.firstName} ${manager.lastName} (${manager.empId})` : 'Top Level'}
                  </td>
                <td>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onManageAttendance(employee)}
                      className="btn btn-sm btn-secondary"
                      title="Manage Attendance"
                    >
                      <UserCheck className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onEditEmployee(employee)}
                      className="btn btn-sm btn-secondary"
                      title="Edit Employee"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteEmployee(employee.id)}
                      className={`btn btn-sm ${deleteConfirm === employee.id ? 'btn-danger' : 'btn-secondary'}`}
                      title={deleteConfirm === employee.id ? 'Click again to confirm' : 'Delete Employee'}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
