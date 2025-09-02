import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'
import { Employee, AttendanceRecord } from '../types'

interface AppState {
  employees: Employee[]
  attendanceRecords: AttendanceRecord[]
}

type AppAction =
  | { type: 'ADD_EMPLOYEE'; payload: Employee }
  | { type: 'UPDATE_EMPLOYEE'; payload: Employee }
  | { type: 'DELETE_EMPLOYEE'; payload: string }
  | { type: 'ADD_ATTENDANCE'; payload: AttendanceRecord }
  | { type: 'UPDATE_ATTENDANCE'; payload: AttendanceRecord }
  | { type: 'DELETE_ATTENDANCE'; payload: string }
  | { type: 'AUTO_CREATE_EMPLOYEE'; payload: { userId: string; empId: string; firstName: string; lastName: string; email: string } }

interface AppContextType extends AppState {
  dispatch: React.Dispatch<AppAction>
  createEmployeeRecord: (userId: string, empId: string, firstName: string, lastName: string, email: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_EMPLOYEE':
      return {
        ...state,
        employees: [...state.employees, action.payload]
      }
    case 'UPDATE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.map(emp =>
          emp.id === action.payload.id ? action.payload : emp
        )
      }
    case 'DELETE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.filter(emp => emp.id !== action.payload),
        attendanceRecords: state.attendanceRecords.filter(
          record => record.employeeId !== action.payload
        )
      }
    case 'ADD_ATTENDANCE':
      return {
        ...state,
        attendanceRecords: [...state.attendanceRecords, action.payload]
      }
    case 'UPDATE_ATTENDANCE':
      return {
        ...state,
        attendanceRecords: state.attendanceRecords.map(record =>
          record.id === action.payload.id ? action.payload : record
        )
      }
    case 'DELETE_ATTENDANCE':
      return {
        ...state,
        attendanceRecords: state.attendanceRecords.filter(
          record => record.id !== action.payload
        )
      }
    case 'AUTO_CREATE_EMPLOYEE':
      // Auto-create employee record when new user signs up
      const newEmployee: Employee = {
        id: action.payload.userId,
        empId: action.payload.empId,
        firstName: action.payload.firstName,
        lastName: action.payload.lastName,
        role: 'Employee',
        department: 'General',
        reportingTo: null
      }
      return {
        ...state,
        employees: [...state.employees, newEmployee]
      }
    default:
      return state
  }
}

const initialState: AppState = {
  employees: [
    {
      id: '1',
      empId: 'EMP001',
      firstName: 'John',
      lastName: 'Doe',
      role: 'Software Developer',
      department: 'Engineering',
      reportingTo: '3' // Reports to Sarah Johnson
    },
    {
      id: '2',
      empId: 'EMP002',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'HR Manager',
      department: 'Human Resources',
      reportingTo: '4' // Reports to Michael Brown
    },
    {
      id: '3',
      empId: 'EMP003',
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: 'Engineering Manager',
      department: 'Engineering',
      reportingTo: null // Top level
    },
    {
      id: '4',
      empId: 'EMP004',
      firstName: 'Michael',
      lastName: 'Brown',
      role: 'HR Director',
      department: 'Human Resources',
      reportingTo: null // Top level
    },
    {
      id: '5',
      empId: 'EMP005',
      firstName: 'Alice',
      lastName: 'Wilson',
      role: 'Senior Software Developer',
      department: 'Engineering',
      reportingTo: '3' // Reports to Sarah Johnson
    }
  ],
  attendanceRecords: [
    {
      id: '1',
      employeeId: '1',
      date: '2024-01-15',
      checkIn: '09:00',
      checkOut: '17:30',
      breakStart: '12:00',
      breakEnd: '13:00',
      status: 'present',
      notes: '',
      totalHours: 7.5
    },
    {
      id: '2',
      employeeId: '2',
      date: '2024-01-15',
      checkIn: '08:45',
      checkOut: '17:00',
      breakStart: '12:30',
      breakEnd: '13:30',
      status: 'present',
      notes: '',
      totalHours: 7.25
    },
    {
      id: '3',
      employeeId: '3',
      date: '2024-01-15',
      checkIn: '09:15',
      checkOut: '18:00',
      breakStart: '12:00',
      breakEnd: '13:00',
      status: 'late',
      notes: 'Traffic delay',
      totalHours: 7.75
    },
    {
      id: '4',
      employeeId: '5',
      date: '2024-01-15',
      checkIn: '09:00',
      checkOut: '13:00',
      breakStart: null,
      breakEnd: null,
      status: 'half-day',
      notes: 'Medical appointment',
      totalHours: 4
    }
  ]
}

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  function createEmployeeRecord(userId: string, empId: string, firstName: string, lastName: string, email: string) {
    dispatch({
      type: 'AUTO_CREATE_EMPLOYEE',
      payload: { userId, empId, firstName, lastName, email }
    })
  }

  return (
    <AppContext.Provider value={{ ...state, dispatch, createEmployeeRecord }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
