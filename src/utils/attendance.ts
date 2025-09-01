import { AttendanceRecord } from '../types'

export function calculateTotalHours(checkIn: string, checkOut: string, breakStart?: string, breakEnd?: string): number {
  if (!checkIn || !checkOut) return 0

  const [checkInHour, checkInMin] = checkIn.split(':').map(Number)
  const [checkOutHour, checkOutMin] = checkOut.split(':').map(Number)
  
  const checkInMinutes = checkInHour * 60 + checkInMin
  const checkOutMinutes = checkOutHour * 60 + checkOutMin
  
  let totalMinutes = checkOutMinutes - checkInMinutes
  
  if (breakStart && breakEnd) {
    const [breakStartHour, breakStartMin] = breakStart.split(':').map(Number)
    const [breakEndHour, breakEndMin] = breakEnd.split(':').map(Number)
    
    const breakStartMinutes = breakStartHour * 60 + breakStartMin
    const breakEndMinutes = breakEndHour * 60 + breakEndMin
    
    const breakDuration = breakEndMinutes - breakStartMinutes
    totalMinutes -= breakDuration
  }
  
  return Math.round((totalMinutes / 60) * 100) / 100
}

export function determineAttendanceStatus(checkIn: string, standardStartTime = '09:00'): AttendanceRecord['status'] {
  if (!checkIn) return 'absent'
  
  const [checkInHour, checkInMin] = checkIn.split(':').map(Number)
  const [standardHour, standardMin] = standardStartTime.split(':').map(Number)
  
  const checkInMinutes = checkInHour * 60 + checkInMin
  const standardMinutes = standardHour * 60 + standardMin
  
  if (checkInMinutes <= standardMinutes + 15) return 'present'
  if (checkInMinutes <= standardMinutes + 30) return 'late'
  
  return 'half-day'
}

export function formatTime(time: string): string {
  if (!time) return '--'
  return time
}

export function getCurrentTime(): string {
  const now = new Date()
  return now.toTimeString().slice(0, 5)
}

export function getCurrentDate(): string {
  const now = new Date()
  return now.toISOString().split('T')[0]
}
