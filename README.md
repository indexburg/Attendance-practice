# Student Attendance Tracking App

A professional scaffold for a Student Attendance Tracking application with React frontend and Nest.js backend. This is a practice/testing app with **no authentication** required.

## 📁 Project Structure

```
attendance-practice/
├── backend/                 # Nest.js backend
│   ├── src/
│   │   ├── modules/
│   │   │   ├── students/    # Students module (empty - to be implemented)
│   │   │   └── attendance/  # Attendance module (empty - to be implemented)
│   │   ├── main.ts          # Application entry point
│   │   └── app.module.ts    # Root module
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Table.tsx
│   │   │   └── Form.tsx
│   │   ├── pages/          # Application pages
│   │   │   ├── Dashboard.tsx
│   │   │   ├── AddClass.tsx
│   │   │   ├── TakeAttendance.tsx
│   │   │   └── Reports.tsx
│   │   ├── App.tsx         # Main app component with routing
│   │   └── index.tsx       # React entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── docker-compose.yml       # Docker orchestration
└── README.md
```

## 🚀 Quick Start

### Option 1: Using Docker (Recommended)

1. **Start all services:**
   ```bash
   docker-compose up
   ```

2. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - PostgreSQL: localhost:5432

3. **Stop services:**
   ```bash
   docker-compose down
   ```

### Option 2: Local Development

#### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run start:dev
   ```

   The backend will run on http://localhost:3001

#### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will run on http://localhost:3000

## 📋 Features

### Frontend Pages

1. **Dashboard** (`/`)
   - Overview of today's classes
   - Attendance statistics (total classes, students, attendance rate)
   - Quick access to take attendance

2. **Add Class** (`/add-class`)
   - Form to create new classes
   - Example: "Math Lecture – 7:30 PM"
   - Includes class name, time, date, and optional description

3. **Take Attendance** (`/take-attendance`)
   - Select a class from dropdown
   - Mark students as Present/Absent
   - Real-time statistics (present/absent/pending counts)
   - Save attendance records

4. **Reports** (`/reports`)
   - View attendance records with filters
   - Filter by class and date range
   - Export to CSV (functional)
   - Export to PDF (placeholder for backend integration)
   - Attendance statistics and summaries

### Components

- **Navbar**: Navigation bar with active route highlighting
- **Table**: Reusable table component with customizable columns
- **Form**: Reusable form component with various input types

## 🔧 Backend Structure

The backend is scaffolded with empty modules ready for implementation:

- **Students Module**: `backend/src/modules/students/`
  - `students.controller.ts` (empty)
  - `students.service.ts` (empty)
  - `students.module.ts` (empty)

- **Attendance Module**: `backend/src/modules/attendance/`
  - `attendance.controller.ts` (empty)
  - `attendance.service.ts` (empty)
  - `attendance.module.ts` (empty)

## 🗄️ Database

PostgreSQL is configured in `docker-compose.yml`:
- **Database**: `attendance_db`
- **User**: `attendance_user`
- **Password**: `attendance_password`
- **Port**: `5432`

## 📝 Notes

- **No Authentication**: This is a practice app with no login/signup functionality
- **Mock Data**: Frontend uses mock data for demonstration
- **API Placeholders**: All API calls are commented with placeholders for future backend integration
- **Backend Logic**: All backend modules are empty and ready for your implementation

## 🛠️ Development

### Backend Commands

```bash
cd backend

# Development
npm run start:dev

# Production build
npm run build
npm run start:prod

# Testing
npm run test
```

### Frontend Commands

```bash
cd frontend

# Development
npm start

# Production build
npm run build

# Testing
npm test
```

## 📦 Dependencies

### Backend
- Nest.js 10.x
- TypeScript
- Express

### Frontend
- React 18.x
- React Router DOM 6.x
- TypeScript

## 🔌 API Integration

When implementing backend APIs, update the frontend pages to replace placeholder comments like:

```typescript
// Placeholder for future API call
// fetch('/api/classes').then(...)
```

With actual API calls:

```typescript
const response = await fetch('http://localhost:3001/api/classes');
const data = await response.json();
```

## 📄 License

This is a practice project scaffold. Use as needed for learning and development.

## 🎯 Next Steps

1. Implement backend controllers and services
2. Set up database models and migrations
3. Connect frontend to backend APIs
4. Add validation and error handling
5. Implement PDF export functionality
6. Add more features as needed

---

**Happy Coding! 🚀**

