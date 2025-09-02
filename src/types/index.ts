export interface Employee {
  id: string
  empId: string
  firstName: string
  lastName: string
  role: string
  department: string
  reportingTo: string | null // Employee ID of the manager
}

export interface AttendanceRecord {
  id: string
  employeeId: string
  date: string
  checkIn: string | null
  checkOut: string | null
  breakStart: string | null
  breakEnd: string | null
  status: 'present' | 'absent' | 'late' | 'half-day'
  notes: string
  totalHours: number
}

export interface AttendanceFormData {
  date: string
  checkIn: string
  checkOut: string
  breakStart: string
  breakEnd: string
  status: AttendanceRecord['status']
  notes: string
}

export interface EmployeeFormData {
  empId: string
  firstName: string
  lastName: string
  role: string
  department: string
  reportingTo: string | null
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'employee'
  empId?: string // Only for employees
}

export interface LoginFormData {
  email: string
  password: string
}

export interface SignupFormData {
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
}
