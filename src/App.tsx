import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Login } from './pages/Login';
import { StudentDashboard } from './pages/student/Dashboard';
import { StudentAttendance } from './pages/student/Attendance';
import { StudentGrades } from './pages/student/Grades';
import { StudentCourses } from './pages/student/Courses';
import { StudentTimetable } from './pages/student/Timetable';
import { StudentNotices } from './pages/student/Notices';
import { TeacherDashboard } from './pages/teacher/Dashboard';
import { TeacherAttendanceEntry } from './pages/teacher/AttendanceEntry';
import { TeacherGradesEntry } from './pages/teacher/GradesEntry';
import { TeacherTimetable } from './pages/teacher/Timetable';
import { TeacherNotices } from './pages/teacher/Notices';
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminManageUsers } from './pages/admin/ManageUsers';
import { AdminSettings } from './pages/admin/Settings';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Student Routes */}
          <Route path="/student" element={<DashboardLayout allowedRoles={['student']} />}>
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="courses" element={<StudentCourses />} />
            <Route path="grades" element={<StudentGrades />} />
            <Route path="timetable" element={<StudentTimetable />} />
            <Route path="notices" element={<StudentNotices />} />
          </Route>

          {/* Teacher Routes */}
          <Route path="/teacher" element={<DashboardLayout allowedRoles={['teacher']} />}>
            <Route index element={<Navigate to="/teacher/dashboard" replace />} />
            <Route path="dashboard" element={<TeacherDashboard />} />
            <Route path="attendance" element={<TeacherAttendanceEntry />} />
            <Route path="grades" element={<TeacherGradesEntry />} />
            <Route path="timetable" element={<TeacherTimetable />} />
            <Route path="notices" element={<TeacherNotices />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardLayout allowedRoles={['admin']} />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AdminManageUsers />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
