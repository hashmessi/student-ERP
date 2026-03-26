import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/context/AuthContext';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  ClipboardList, 
  Bell, 
  Users, 
  Settings,
  LogOut,
  GraduationCap
} from 'lucide-react';

export function Sidebar() {
  const { role, logout, user } = useAuth();

  const studentLinks = [
    { to: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/student/attendance', icon: ClipboardList, label: 'Attendance' },
    { to: '/student/courses', icon: BookOpen, label: 'Courses' },
    { to: '/student/grades', icon: GraduationCap, label: 'Grades' },
    { to: '/student/timetable', icon: Calendar, label: 'Timetable' },
    { to: '/student/notices', icon: Bell, label: 'Notices' },
  ];

  const teacherLinks = [
    { to: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/teacher/attendance', icon: ClipboardList, label: 'Update Attendance' },
    { to: '/teacher/grades', icon: GraduationCap, label: 'Update Grades' },
    { to: '/teacher/timetable', icon: Calendar, label: 'Timetable' },
    { to: '/teacher/notices', icon: Bell, label: 'Notices' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/users', icon: Users, label: 'Manage Users' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const links = role === 'student' ? studentLinks : role === 'teacher' ? teacherLinks : adminLinks;

  return (
    <aside className="w-64 h-screen bg-ios-card border-r border-ios-border flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-ios-primary flex items-center justify-center text-white font-bold">
          E
        </div>
        <span className="text-xl font-semibold tracking-tight">ERP Portal</span>
      </div>

      <div className="px-4 py-2">
        <div className="text-xs font-semibold text-ios-text-secondary uppercase tracking-wider mb-4 px-2">
          Menu
        </div>
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-ios-primary/10 text-ios-primary" 
                    : "text-ios-text-secondary hover:bg-ios-card-hover hover:text-ios-text"
                )
              }
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-ios-border">
        <div className="flex items-center gap-3 px-3 py-3 mb-2">
          <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full bg-ios-card-hover" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{user?.name}</span>
            <span className="text-xs text-ios-text-secondary capitalize">{role}</span>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-ios-danger hover:bg-ios-danger/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
