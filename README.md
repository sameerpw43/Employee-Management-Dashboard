# Employee Management Dashboard

A modern, feature-rich Employee Management Dashboard built with React.js. This application provides a complete solution for managing employee records with authentication, CRUD operations, search/filter capabilities, and a premium dark-themed UI.

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

### Authentication
- Secure login with form validation
- Protected routes (dashboard access only after login)
- Session persistence using localStorage
- Demo credentials provided

### Dashboard
- Summary cards showing Total, Active, and Inactive employees
- Real-time statistics updates

### Employee Management
- **View**: Employee list with profile images, details, and status
- **Add**: Create new employees with image upload
- **Edit**: Modify existing employee information
- **Delete**: Remove employees with confirmation dialog
- **Print**: Print-friendly employee list

### Search & Filter
- Real-time search by employee name
- Filter by gender (Male/Female/Other)
- Filter by status (Active/Inactive)
- Combined filtering support

### UI/UX
- Modern dark theme with vibrant accents
- Responsive design for all screen sizes
- Smooth animations and transitions
- Loading and empty states
- Form validation with error messages

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Library |
| Vite | Build Tool & Dev Server |
| React Router v6 | Client-side routing |
| Context API | State management |
| localStorage | Data persistence |
| Vanilla CSS | Styling (custom design system) |

## 📁 Project Structure

```
assignment/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Root component with routing
    ├── index.css             # Global styles & design system
    ├── contexts/
    │   ├── AuthContext.jsx   # Authentication state
    │   └── EmployeeContext.jsx # Employee CRUD state
    ├── components/
    │   ├── DashboardLayout.jsx/css
    │   ├── ProtectedRoute.jsx
    │   ├── EmployeeTable.jsx/css
    │   ├── EmployeeForm.jsx/css
    │   ├── SearchFilter.jsx/css
    │   ├── SummaryCards.jsx/css
    │   ├── ConfirmModal.jsx/css
    │   ├── EmptyState.jsx/css
    │   └── LoadingSpinner.jsx/css
    ├── pages/
    │   ├── LoginPage.jsx/css
    │   └── DashboardPage.jsx/css
    ├── data/
    │   └── mockData.js       # Initial data & states list
    └── utils/
        └── helpers.js        # Utility functions
```

## 🏃 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or extract the project**
   ```bash
   cd assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Demo Credentials
```
Email: demo@example.com
Password: password123
```

## 📋 Usage Guide

### Login
1. Enter the demo credentials or any valid format
2. Click "Sign In" to access the dashboard

### Managing Employees
1. **Add**: Click "Add Employee" button, fill the form, upload optional image
2. **Edit**: Click the ✏️ icon on any employee row
3. **Delete**: Click the 🗑️ icon, confirm in the modal
4. **Toggle Status**: Use the toggle switch to activate/deactivate

### Search & Filter
- Type in the search box to find employees by name
- Use dropdown filters for gender and status
- Filters work together for precise results

### Print
- Click "Print List" to open the print dialog
- The UI adapts for print-friendly output

## 🎨 Design Decisions

1. **Dark Theme**: Modern, professional appearance with reduced eye strain
2. **CSS Custom Properties**: Consistent theming and easy customization
3. **Context API**: Lightweight state management suitable for this scope
4. **localStorage**: Simple persistence without backend complexity
5. **Vite**: Faster builds and better DX than Create React App
6. **Component-based CSS**: Co-located styles for maintainability

## 📝 Assumptions

1. Employee age must be 18+ years
2. Profile images are stored as base64 (max 5MB)
3. Single user system (no multi-tenancy)
4. Mock authentication (no real backend)
5. Data persists in browser localStorage

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 📄 License

This project is created for educational/assignment purposes.

---

**Built with ❤️ using React.js**
