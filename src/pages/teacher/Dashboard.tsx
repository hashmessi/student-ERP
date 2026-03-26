import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Users, BookOpen, Calendar, ClipboardList, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const performanceData = [
  { name: 'Week 1', avg: 72 },
  { name: 'Week 2', avg: 75 },
  { name: 'Week 3', avg: 70 },
  { name: 'Week 4', avg: 82 },
  { name: 'Week 5', avg: 78 },
  { name: 'Week 6', avg: 85 },
];

export function TeacherDashboard() {
  const { user } = useAuth();

  const stats = [
    { title: 'Total Students', value: '120', icon: Users, color: 'text-ios-primary', trend: '+4% from last month' },
    { title: 'Classes Today', value: '4', icon: Calendar, color: 'text-ios-warning', trend: 'Next: 02:00 PM' },
    { title: 'Pending Grades', value: '15', icon: ClipboardList, color: 'text-ios-danger', trend: 'Due in 2 days' },
    { title: 'Avg. Attendance', value: '92%', icon: TrendingUp, color: 'text-ios-success', trend: '+2% from last week' },
  ];

  const upcomingClasses = [
    { id: 1, time: '09:00 AM', subject: 'Data Structures', room: 'Room 301', section: 'A', duration: '90 min' },
    { id: 2, time: '11:00 AM', subject: 'Algorithms', room: 'Lab 2', section: 'B', duration: '90 min' },
    { id: 3, time: '02:00 PM', subject: 'Software Engineering', room: 'Room 205', section: 'A', duration: '60 min' },
  ];

  const recentSubmissions = [
    { id: 1, student: 'Alice Smith', assignment: 'Assignment 1', course: 'Data Structures', status: 'Pending', time: '2h ago' },
    { id: 2, student: 'Bob Jones', assignment: 'Midterm Project', course: 'Software Engineering', status: 'Graded', time: '5h ago' },
    { id: 3, student: 'Charlie Brown', assignment: 'Lab Report 3', course: 'Algorithms', status: 'Pending', time: '1d ago' },
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Prof. {user?.name}</h1>
          <p className="text-ios-text-secondary mt-1">Manage your courses, students, and academic tasks.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium">Thursday</span>
            <span className="text-xs text-ios-text-secondary">March 26, 2026</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-ios-card border border-ios-border flex items-center justify-center">
            <Calendar className="w-5 h-5 text-ios-primary" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl bg-ios-card-hover ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-ios-text-secondary">Stats</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                <p className="text-sm font-medium text-ios-text-secondary mt-1">{stat.title}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-ios-border/50">
                <p className="text-xs font-medium text-ios-text-secondary flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {stat.trend}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Class Performance</CardTitle>
                <CardDescription>Average test scores across all sections</CardDescription>
              </div>
              <select className="bg-ios-card border border-ios-border rounded-lg px-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-ios-primary">
                <option>Last 6 Weeks</option>
                <option>Last 3 Months</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0A84FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0A84FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#38383A" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#8E8E93" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="#8E8E93" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1C1C1E', 
                      border: '1px solid #38383A',
                      borderRadius: '12px',
                      fontSize: '12px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="avg" 
                    stroke="#0A84FF" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorAvg)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Schedule</CardTitle>
              <button className="text-xs font-medium text-ios-primary hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <CardDescription>Your classes for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((cls) => (
                <div key={cls.id} className="group relative flex items-start gap-4 p-4 rounded-2xl border border-ios-border bg-ios-card-hover/30 hover:bg-ios-card-hover transition-all cursor-pointer">
                  <div className="flex flex-col items-center justify-center min-w-[60px] py-1 rounded-xl bg-ios-card border border-ios-border group-hover:border-ios-primary/50 transition-colors">
                    <span className="text-xs font-bold text-ios-primary">{cls.time.split(' ')[0]}</span>
                    <span className="text-[10px] font-bold text-ios-text-secondary uppercase">{cls.time.split(' ')[1]}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold">{cls.subject}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[11px] font-medium text-ios-text-secondary flex items-center gap-1">
                        <Users className="w-3 h-3" /> Sec {cls.section}
                      </span>
                      <span className="text-[11px] font-medium text-ios-text-secondary flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {cls.duration}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Submissions</CardTitle>
              <CardDescription>Assignments submitted by your students</CardDescription>
            </div>
            <button className="text-xs font-medium text-ios-primary hover:underline">View Grading Queue</button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentSubmissions.map((sub) => (
              <div key={sub.id} className="p-4 rounded-2xl border border-ios-border bg-ios-card-hover/30 hover:bg-ios-card-hover transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    sub.status === 'Pending' ? 'bg-ios-warning/20 text-ios-warning' : 'bg-ios-success/20 text-ios-success'
                  }`}>
                    {sub.status}
                  </span>
                  <span className="text-[10px] font-medium text-ios-text-secondary">{sub.time}</span>
                </div>
                <h4 className="text-sm font-bold truncate">{sub.assignment}</h4>
                <p className="text-xs text-ios-text-secondary mt-1">{sub.student}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-ios-primary bg-ios-primary/10 px-2 py-1 rounded-lg">
                    {sub.course}
                  </span>
                  <button className="text-xs font-bold text-ios-text hover:text-ios-primary transition-colors">Grade</button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

