import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { ClipboardList, BookOpen, GraduationCap, Bell, User, ArrowRight, Calendar, Award, Zap } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Button } from '@/src/components/ui/button';
import { Link } from 'react-router-dom';

export function StudentDashboard() {
  const { user } = useAuth();

  const stats = [
    { title: 'Overall Attendance', value: '85%', icon: ClipboardList, color: 'text-ios-success', trend: '+2.5%' },
    { title: 'Active Courses', value: '6', icon: BookOpen, color: 'text-ios-primary', trend: 'Current' },
    { title: 'Current CGPA', value: '8.4', icon: GraduationCap, color: 'text-ios-warning', trend: '+0.2' },
    { title: 'New Notices', value: '3', icon: Bell, color: 'text-ios-danger', trend: 'New' },
  ];

  const performanceData = [
    { name: 'Sem 1', gpa: 7.8 },
    { name: 'Sem 2', gpa: 8.1 },
    { name: 'Sem 3', gpa: 7.9 },
    { name: 'Sem 4', gpa: 8.4 },
    { name: 'Sem 5', gpa: 8.6 },
  ];

  const recentNotices = [
    { id: 1, title: 'Mid-Semester Exams Schedule Released', date: 'Oct 15, 2023', type: 'Academic', priority: 'High' },
    { id: 2, title: 'Library Closure for Maintenance', date: 'Oct 12, 2023', type: 'General', priority: 'Low' },
    { id: 3, title: 'Guest Lecture on AI Ethics', date: 'Oct 10, 2023', type: 'Event', priority: 'Medium' },
  ];

  const todayClasses = [
    { id: 1, time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 301', status: 'Upcoming' },
    { id: 2, time: '11:00 AM - 12:30 PM', subject: 'Database Management', room: 'Lab 2', status: 'Upcoming' },
    { id: 3, time: '02:00 PM - 03:30 PM', subject: 'Software Engineering', room: 'Room 205', status: 'Upcoming' },
  ];

  const quickActions = [
    { label: 'View Timetable', icon: Calendar, to: '/student/timetable', color: 'bg-ios-primary/10 text-ios-primary' },
    { label: 'Check Grades', icon: Award, to: '/student/grades', color: 'bg-ios-warning/10 text-ios-warning' },
    { label: 'Attendance', icon: ClipboardList, to: '/student/attendance', color: 'bg-ios-success/10 text-ios-success' },
    { label: 'Notices', icon: Bell, to: '/student/notices', color: 'bg-ios-danger/10 text-ios-danger' },
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name}</h1>
          <p className="text-ios-text-secondary mt-1">Here's an overview of your academic progress.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-ios-text-secondary bg-ios-card border border-ios-border px-4 py-2 rounded-full">
          <span className="w-2 h-2 rounded-full bg-ios-success animate-pulse" />
          Semester 5 • Fall 2026
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-ios-border overflow-hidden group hover:bg-ios-card-hover/30 transition-all">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-ios-text-secondary uppercase tracking-wider">{stat.title}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold">{stat.value}</h3>
                  <span className="text-[10px] font-bold text-ios-success">{stat.trend}</span>
                </div>
              </div>
              <div className={`p-3 rounded-2xl bg-ios-card-hover group-hover:scale-110 transition-transform ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-ios-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Academic Performance</CardTitle>
              <CardDescription>GPA trend over semesters</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs font-bold text-ios-primary">
              Full Report <ArrowRight className="ml-2 w-3 h-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0A84FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0A84FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#38383A" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#8E8E93', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#8E8E93', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1C1C1E', border: '1px solid #38383A', borderRadius: '12px' }}
                    itemStyle={{ color: '#0A84FF' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="gpa" 
                    stroke="#0A84FF" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorGpa)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-ios-border">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-ios-primary flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <Link key={action.label} to={action.to}>
                  <div className={`flex flex-col items-center justify-center p-4 rounded-2xl border border-ios-border hover:bg-ios-card-hover transition-all group ${action.color}`}>
                    <action.icon className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">{action.label}</span>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card className="border-ios-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Today's Classes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayClasses.map((cls) => (
                <div key={cls.id} className="flex items-center justify-between p-3 rounded-xl bg-ios-card-hover/30 border border-ios-border/50">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold">{cls.subject}</h4>
                    <p className="text-[10px] text-ios-text-secondary flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {cls.time}
                    </p>
                  </div>
                  <div className="text-[10px] font-bold px-2 py-1 rounded-md bg-ios-card border border-ios-border">
                    {cls.room}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-ios-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Notices</CardTitle>
              <CardDescription>Important updates from administration</CardDescription>
            </div>
            <Link to="/student/notices">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-ios-primary">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentNotices.map((notice) => (
              <div key={notice.id} className="flex flex-col p-4 rounded-2xl border border-ios-border bg-ios-card-hover/20 hover:bg-ios-card-hover/40 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      notice.priority === 'High' ? 'bg-ios-danger' : 
                      notice.priority === 'Medium' ? 'bg-ios-warning' : 'bg-ios-success'
                    }`} />
                    <span className="text-[10px] font-bold text-ios-text-secondary uppercase tracking-widest">{notice.type}</span>
                  </div>
                  <span className="text-[10px] text-ios-text-secondary font-medium">{notice.date}</span>
                </div>
                <h4 className="text-sm font-bold group-hover:text-ios-primary transition-colors">{notice.title}</h4>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-ios-border">
          <CardHeader>
            <CardTitle>Enrolled Courses</CardTitle>
            <CardDescription>Your current semester load</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { code: 'CS301', name: 'Data Structures', progress: 75, instructor: 'Dr. Alan Turing' },
              { code: 'CS302', name: 'Database Management', progress: 60, instructor: 'Prof. Edgar Codd' },
              { code: 'CS303', name: 'Software Engineering', progress: 90, instructor: 'Dr. Margaret Hamilton' },
            ].map((course) => (
              <div key={course.code} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-ios-primary/10 text-ios-primary">{course.code}</span>
                    <span className="text-xs font-bold">{course.name}</span>
                  </div>
                  <span className="text-[10px] font-bold text-ios-text-secondary">{course.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-ios-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-ios-primary transition-all duration-500" 
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
            <Link to="/student/courses">
              <Button variant="outline" className="w-full mt-2 text-xs font-bold h-10 rounded-xl">
                Manage All Courses
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
