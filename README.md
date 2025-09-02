# Employee Attendance Management System

A comprehensive, modern attendance management system built with React 19, Vite, and Tailwind CSS 3.4.0. Features a beautiful dashboard, complete employee management, and advanced attendance tracking with role-based authentication.

## 🚀 Features

### 🏢 Dashboard & Overview
- ✅ **Executive Dashboard**
  - Real-time attendance statistics
  - Today's attendance overview with visual indicators
  - Department-wise employee organization
  - Quick employee management access
  - Beautiful gradient cards with color-coded metrics

### 👥 Employee Management
- ✅ **Complete CRUD Operations**
  - Auto-generated Employee IDs (EMP001, EMP002, etc.)
  - Add new employees with detailed information
  - Edit existing employee records with validation
  - Delete employees with confirmation
  - Hierarchical reporting structure (Manager-Employee relationships)
  - Department-based organization

### Attendance Tracking
- ✅ **Check-in/Check-out System**
  - Quick check-in functionality
  - Manual time entry for flexibility
  - Break time tracking
  - Automatic hours calculation

- ✅ **Attendance Records Management**
  - Full CRUD operations for attendance records
  - Multiple status types (Present, Absent, Late, Half-day)
  - Notes and comments for each record
  - Historical attendance viewing

### 🔐 Role-Based Authentication System
- ✅ **Two Distinct User Roles**
  - **Admin**: Full system access with dashboard and employee management
  - **Employee**: Limited access to personal check-in/check-out functionality

- ✅ **Admin Panel Features**
  - Comprehensive dashboard with attendance statistics
  - Complete employee CRUD operations (Create, Read, Update, Delete)
  - View all employee check-ins and check-outs
  - Department-wise employee organization
  - Real-time attendance monitoring

- ✅ **Employee Panel Features**
  - Auto-creation of employee record on first-time sign-in
  - Simple check-in/check-out interface
  - Personal attendance history (last 7 days)
  - Real-time status updates
  - No access to other employees' data or admin features

- ✅ **Security & Access Control**
  - Role-based routing and interface rendering
  - Automatic employee ID generation (EMP001, EMP002, etc.)
  - Session management with localStorage
  - Secure separation of admin and employee functionalities

### 🎨 Advanced Features
- 📊 **Smart Calculations**
  - Automatic total hours calculation
  - Break time deduction
  - Status determination based on check-in time

- 🎨 **Modern UI/UX**
  - Beautiful gradient backgrounds and cards
  - Responsive design for all screen sizes
  - Professional interface with Tailwind CSS 3.4.0
  - Intuitive three-tab navigation (Dashboard, Employees, Attendance)
  - Real-time form validation with React Hook Form
  - Smooth animations and hover effects

### 🗂️ Navigation Structure
- **Dashboard**: Executive overview with statistics and quick access
- **Employees**: Complete employee management and CRUD operations  
- **Attendance**: Individual employee attendance tracking and history

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6.0.1
- **Styling**: Tailwind CSS 3.4.0 (with custom color palette)
- **Form Management**: React Hook Form 7.53.0
- **State Management**: React Context API with useReducer
- **Icons**: Lucide React 0.453.0
- **Date Utilities**: date-fns 4.1.0

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (primary-500 to primary-700)
- **Success**: Green gradient for positive actions
- **Warning**: Yellow/Orange for alerts
- **Danger**: Red gradient for destructive actions
- **Neutral**: Gray scale for backgrounds and text

### UI Components
- **Gradient Cards**: Beautiful stat cards with gradients
- **Enhanced Buttons**: Multiple variants with hover effects
- **Modern Forms**: Clean inputs with focus states
- **Responsive Tables**: Mobile-friendly data display

## Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Usage Guide

### Employee Management

1. **Adding Employees:**
   - Click "Add Employee" button
   - Fill in required information (name, email, department, position, hire date)
   - Choose active/inactive status
   - Submit to save

2. **Managing Employees:**
   - Use the edit button (pencil icon) to modify employee details
   - Use the delete button (trash icon) to remove employees
   - Click "Manage Attendance" to view/edit attendance records

### Attendance Tracking

1. **Quick Check-in:**
   - Select an employee from the list
   - Click "Quick Check-in" for instant time recording
   - Automatically sets current time and date

2. **Manual Entry:**
   - Click "Add Record" for detailed attendance entry
   - Set custom times for check-in, check-out, and breaks
   - Add notes and select appropriate status
   - System automatically calculates total hours

3. **Editing Records:**
   - View attendance history in the employee's attendance page
   - Edit any record using the pencil icon
   - Delete records with confirmation (trash icon)

## Project Structure

```
src/
├── components/
│   ├── employees/          # Employee-related components
│   │   ├── EmployeeList.tsx
│   │   └── EmployeeForm.tsx
│   ├── attendance/         # Attendance-related components
│   │   ├── AttendanceList.tsx
│   │   └── AttendanceForm.tsx
│   └── layout/            # Layout components
│       └── Header.tsx
├── context/               # State management
│   └── AppContext.tsx
├── types/                 # TypeScript interfaces
│   └── index.ts
├── utils/                 # Utility functions
│   └── attendance.ts
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles and Tailwind imports
```

## Key Features Explained

### State Management
- Uses React Context API for global state
- Reducer pattern for predictable state updates
- Automatic persistence during session

### Form Validation
- React Hook Form for efficient form handling
- Real-time validation with error messages
- Type-safe form data with TypeScript

### Time Calculations
- Automatic calculation of work hours
- Break time deduction
- Smart status determination based on check-in times

### Responsive Design
- Mobile-first approach
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- TypeScript for type safety
- Functional components with hooks
- Consistent naming conventions
- Modular component architecture

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
