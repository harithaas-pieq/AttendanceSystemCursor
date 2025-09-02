import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import { Header } from './components/layout/Header'
import { AdminDashboard } from './components/admin/AdminDashboard'
import { EmployeePanel } from './components/employee/EmployeePanel'
import { EmployeeList } from './components/employees/EmployeeList'
import { EmployeeForm } from './components/employees/EmployeeForm'
import { AttendanceList } from './components/attendance/AttendanceList'
import { AttendanceForm } from './components/attendance/AttendanceForm'
import { LoginForm } from './components/auth/LoginForm'
import { SignupForm } from './components/auth/SignupForm'
import { Employee, AttendanceRecord } from './types'
import { getCurrentTime, getCurrentDate } from './utils/attendance'

type AdminView = 'dashboard' | 'employees' | 'attendance'

interface ModalState {
  employeeForm: { isOpen: boolean; employee?: Employee }
  attendanceForm: { isOpen: boolean; attendance?: AttendanceRecord }
}

function AuthenticatedApp() {
  const { isAuthenticated } = useAuth()
  const [authView, setAuthView] = useState<'login' | 'signup'>('login')

  if (!isAuthenticated) {
    return authView === 'login' ? (
      <LoginForm onSwitchToSignup={() => setAuthView('signup')} />
    ) : (
      <SignupForm onSwitchToLogin={() => setAuthView('login')} />
    )
  }

  return <AppContent />
}

function AppContent() {
  const { user } = useAuth()
  const [currentView, setCurrentView] = useState<AdminView>('dashboard')
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [modals, setModals] = useState<ModalState>({
    employeeForm: { isOpen: false },
    attendanceForm: { isOpen: false }
  })

  function handleNavigate(view: AdminView) {
    setCurrentView(view)
    if (view === 'dashboard' || view === 'employees') {
      setSelectedEmployee(null)
    }
  }

  // Render appropriate interface based on user role
  if (user?.role === 'employee') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header
          currentView="dashboard"
          onNavigate={() => {}} // Employees don't navigate
          selectedEmployee={null}
        />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <EmployeePanel />
        </main>
      </div>
    )
  }

  // Admin interface
  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Access Denied</h2>
          <p className="mt-2 text-gray-600">You don't have permission to access this area.</p>
        </div>
      </div>
    )
  }

  function handleManageAttendance(employee: Employee) {
    setSelectedEmployee(employee)
    setCurrentView('attendance')
  }

  function handleAddEmployee() {
    setModals(prev => ({
      ...prev,
      employeeForm: { isOpen: true }
    }))
  }

  function handleEditEmployee(employee: Employee) {
    setModals(prev => ({
      ...prev,
      employeeForm: { isOpen: true, employee }
    }))
  }

  function handleAddAttendance() {
    setModals(prev => ({
      ...prev,
      attendanceForm: { isOpen: true }
    }))
  }

  function handleEditAttendance(attendance: AttendanceRecord) {
    setModals(prev => ({
      ...prev,
      attendanceForm: { isOpen: true, attendance }
    }))
  }

  function handleQuickCheckIn() {
    if (!selectedEmployee) return

    const newAttendance: AttendanceRecord = {
      id: crypto.randomUUID(),
      employeeId: selectedEmployee.id,
      date: getCurrentDate(),
      checkIn: getCurrentTime(),
      checkOut: null,
      breakStart: null,
      breakEnd: null,
      status: 'present',
      notes: 'Quick check-in',
      totalHours: 0
    }

    // We'll dispatch this through the context in the AttendanceForm component
    setModals(prev => ({
      ...prev,
      attendanceForm: { isOpen: true, attendance: newAttendance }
    }))
  }

  function closeEmployeeForm() {
    setModals(prev => ({
      ...prev,
      employeeForm: { isOpen: false, employee: undefined }
    }))
  }

  function closeAttendanceForm() {
    setModals(prev => ({
      ...prev,
      attendanceForm: { isOpen: false, attendance: undefined }
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        selectedEmployee={selectedEmployee}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' ? (
          <AdminDashboard 
            onManageEmployee={handleManageAttendance}
            onAddEmployee={handleAddEmployee}
          />
        ) : currentView === 'employees' ? (
          <EmployeeList
            onEditEmployee={handleEditEmployee}
            onAddEmployee={handleAddEmployee}
            onManageAttendance={handleManageAttendance}
          />
        ) : selectedEmployee ? (
          <AttendanceList
            employee={selectedEmployee}
            onAddAttendance={handleAddAttendance}
            onEditAttendance={handleEditAttendance}
            onQuickCheckIn={handleQuickCheckIn}
          />
        ) : null}
      </main>

      {/* Modals */}
      {modals.employeeForm.isOpen && (
        <EmployeeForm
          employee={modals.employeeForm.employee}
          onClose={closeEmployeeForm}
        />
      )}

      {modals.attendanceForm.isOpen && selectedEmployee && (
        <AttendanceForm
          employee={selectedEmployee}
          attendance={modals.attendanceForm.attendance}
          onClose={closeAttendanceForm}
        />
      )}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AuthenticatedApp />
      </AppProvider>
    </AuthProvider>
  )
}

export default App
