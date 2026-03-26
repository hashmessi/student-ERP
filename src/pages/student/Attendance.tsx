import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { ClipboardList, CheckCircle2, XCircle, AlertCircle, Calendar, Filter, Download } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

export function StudentAttendance() {
  const attendanceData = [
    { subject: 'Data Structures', total: 40, attended: 36, percentage: 90, status: 'Good' },
    { subject: 'Database Management', total: 35, attended: 30, percentage: 85.7, status: 'Good' },
    { subject: 'Software Engineering', total: 38, attended: 35, percentage: 92.1, status: 'Excellent' },
    { subject: 'Computer Networks', total: 42, attended: 32, percentage: 76.1, status: 'Warning' },
    { subject: 'Operating Systems', total: 40, attended: 38, percentage: 95, status: 'Excellent' },
  ];

  const recentAttendance = [
    { date: '2026-03-25', subject: 'Data Structures', status: 'Present', time: '09:00 AM' },
    { date: '2026-03-25', subject: 'Database Management', status: 'Present', time: '11:00 AM' },
    { date: '2026-03-24', subject: 'Software Engineering', status: 'Present', time: '10:00 AM' },
    { date: '2026-03-24', subject: 'Computer Networks', status: 'Absent', time: '02:00 PM' },
    { date: '2026-03-23', subject: 'Operating Systems', status: 'Present', time: '10:00 AM' },
  ];

  const summaryStats = [
    { label: 'Overall Attendance', value: '87.8%', icon: ClipboardList, color: 'text-ios-primary' },
    { label: 'Total Present', value: '161', icon: CheckCircle2, color: 'text-ios-success' },
    { label: 'Total Absent', value: '34', icon: XCircle, color: 'text-ios-danger' },
    { label: 'Shortage Warning', value: '1 Subject', icon: AlertCircle, color: 'text-ios-warning' },
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Record</h1>
          <p className="text-ios-text-secondary mt-1">Detailed breakdown of your academic presence.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-10 text-xs font-bold gap-2">
            <Filter className="w-3 h-3" /> Filter
          </Button>
          <Button variant="outline" className="h-10 text-xs font-bold gap-2">
            <Download className="w-3 h-3" /> Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryStats.map((stat) => (
          <Card key={stat.label} className="border-ios-border">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-ios-text-secondary uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
              </div>
              <div className={`p-2 rounded-xl bg-ios-card-hover ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-ios-border">
          <CardHeader>
            <CardTitle>Subject-wise Breakdown</CardTitle>
            <CardDescription>Maintain at least 75% attendance for each subject.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8 mt-4">
              {attendanceData.map((item) => (
                <div key={item.subject} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold">{item.subject}</h4>
                      <p className="text-[10px] text-ios-text-secondary">
                        {item.attended} of {item.total} sessions attended
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-lg font-bold ${
                        item.percentage < 75 ? 'text-ios-danger' : 
                        item.percentage > 90 ? 'text-ios-success' : 'text-ios-primary'
                      }`}>
                        {item.percentage}%
                      </span>
                      <p className={`text-[10px] font-bold uppercase tracking-widest ${
                        item.status === 'Warning' ? 'text-ios-danger' : 
                        item.status === 'Excellent' ? 'text-ios-success' : 'text-ios-primary'
                      }`}>
                        {item.status}
                      </p>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-ios-border rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${
                        item.percentage < 75 ? 'bg-ios-danger' : 
                        item.percentage > 90 ? 'bg-ios-success' : 'bg-ios-primary'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-ios-border">
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest">Recent Activity</CardTitle>
            <CardDescription>Your last 5 sessions</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-ios-border">
              {recentAttendance.map((log, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between hover:bg-ios-card-hover/20 transition-colors">
                  <div className="space-y-1">
                    <h5 className="text-xs font-bold">{log.subject}</h5>
                    <div className="flex items-center gap-2 text-[10px] text-ios-text-secondary">
                      <Calendar className="w-3 h-3" />
                      {log.date} • {log.time}
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                    log.status === 'Present' ? 'bg-ios-success/10 text-ios-success' : 'bg-ios-danger/10 text-ios-danger'
                  }`}>
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-ios-border">
              <Button variant="ghost" className="w-full text-xs font-bold text-ios-primary h-8">
                View Full History
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
