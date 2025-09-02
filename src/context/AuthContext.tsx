import { createContext, useContext, useReducer, ReactNode } from 'react'
import { User, LoginFormData, SignupFormData } from '../types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'SIGNUP_START' }
  | { type: 'SIGNUP_SUCCESS'; payload: User }
  | { type: 'SIGNUP_FAILURE' }

interface AuthContextType extends AuthState {
  login: (data: LoginFormData) => Promise<boolean>
  signup: (data: SignupFormData, createEmployeeRecord?: (userId: string, empId: string, firstName: string, lastName: string, email: string) => void) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
    case 'SIGNUP_START':
      return { ...state, isLoading: true }
    case 'LOGIN_SUCCESS':
    case 'SIGNUP_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false
      }
    case 'LOGIN_FAILURE':
    case 'SIGNUP_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false
      }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false
      }
    default:
      return state
  }
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false
}

// Mock users for development
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'admin@company.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin'
  },
  {
    id: '2', 
    email: 'john.doe@company.com',
    password: 'employee123',
    firstName: 'John',
    lastName: 'Doe',
    role: 'employee',
    empId: 'EMP001'
  },
  {
    id: '3', 
    email: 'jane.smith@company.com',
    password: 'employee123',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'employee',
    empId: 'EMP002'
  }
]

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  async function login(data: LoginFormData): Promise<boolean> {
    dispatch({ type: 'LOGIN_START' })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = mockUsers.find(
      u => u.email === data.email && u.password === data.password
    )
    
    if (user) {
      const { password, ...userWithoutPassword } = user
      dispatch({ type: 'LOGIN_SUCCESS', payload: userWithoutPassword })
      localStorage.setItem('user', JSON.stringify(userWithoutPassword))
      return true
    } else {
      dispatch({ type: 'LOGIN_FAILURE' })
      return false
    }
  }

  async function signup(data: SignupFormData, createEmployeeRecord?: (userId: string, empId: string, firstName: string, lastName: string, email: string) => void): Promise<boolean> {
    dispatch({ type: 'SIGNUP_START' })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === data.email)
    if (existingUser) {
      dispatch({ type: 'SIGNUP_FAILURE' })
      return false
    }
    
    // Generate employee ID for new employee
    const existingEmpIds = mockUsers
      .filter(u => u.role === 'employee' && u.empId)
      .map(u => u.empId!)
      .sort()
    
    const lastEmpId = existingEmpIds[existingEmpIds.length - 1]
    const nextEmpNumber = lastEmpId ? parseInt(lastEmpId.substring(3)) + 1 : 1
    const empId = `EMP${nextEmpNumber.toString().padStart(3, '0')}`
    
    // Create new employee user
    const newUser: User = {
      id: crypto.randomUUID(),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'employee',
      empId
    }
    
    // Add to mock users (in real app, this would be API call)
    mockUsers.push({ ...newUser, password: data.password })
    
    // Auto-create employee record in the system
    if (createEmployeeRecord) {
      createEmployeeRecord(newUser.id, empId, data.firstName, data.lastName, data.email)
    }
    
    dispatch({ type: 'SIGNUP_SUCCESS', payload: newUser })
    localStorage.setItem('user', JSON.stringify(newUser))
    return true
  }

  function logout() {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem('user')
  }

  // Check for existing session on mount
  const checkExistingSession = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser)
        dispatch({ type: 'LOGIN_SUCCESS', payload: user })
      } catch (error) {
        localStorage.removeItem('user')
      }
    }
  }

  // Initialize session check
  if (!state.isAuthenticated && !state.isLoading) {
    checkExistingSession()
  }

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
