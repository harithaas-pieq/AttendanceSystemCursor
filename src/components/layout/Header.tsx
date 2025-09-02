import { Users, ArrowLeft, LogOut, User, BarChart3, UserCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

interface HeaderProps {
  currentView: 'dashboard' | 'employees' | 'attendance'
  onNavigate: (view: 'dashboard' | 'employees' | 'attendance') => void
  selectedEmployee?: { firstName: string; lastName: string } | null
}

export function Header({ currentView, onNavigate, selectedEmployee }: HeaderProps) {
  const { user, logout } = useAuth()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-gray-900">
              Attendance System
            </h1>
            
            {selectedEmployee && (
              <div className="flex items-center text-gray-600">
                <ArrowLeft className="h-4 w-4 mr-1" />
                <span className="text-sm">
                  {selectedEmployee.firstName} {selectedEmployee.lastName}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user?.role === 'admin' && (
              <nav className="flex space-x-2">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentView === 'dashboard'
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </button>
                
                <button
                  onClick={() => onNavigate('employees')}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentView === 'employees'
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Employees
                </button>
                
                {currentView === 'attendance' && (
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="flex items-center px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                  </button>
                )}
              </nav>
            )}

            {/* User Menu */}
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
              <div className="flex items-center space-x-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-700">
                  {user?.firstName} {user?.lastName}
                </span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  {user?.role}
                </span>
              </div>
              <button
                onClick={logout}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
