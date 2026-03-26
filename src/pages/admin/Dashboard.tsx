import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Users, GraduationCap, ShieldCheck, Activity } from 'lucide-react';
import { useAuth } from '@/src/context/AuthContext';

export function AdminDashboard() {
  const { user } = useAuth();

  const stats = [
    { title: 'Total Students', value: '3,450', icon: GraduationCap, color: 'text-ios-primary' },
    { title: 'Total Teachers', value: '180', icon: Users, color: 'text-ios-success' },
    { title: 'Active Admins', value: '5', icon: ShieldCheck, color: 'text-ios-warning' },
    { title: 'System Uptime', value: '99.9%', icon: Activity, color: 'text-ios-danger' },
  ];

  const recentActivity = [
    { id: 1, action: 'New Student Enrolled', user: 'Admin Sarah', time: '10 mins ago' },
    { id: 2, action: 'Teacher Profile Updated', user: 'Admin Mike', time: '1 hour ago' },
    { id: 3, action: 'System Backup Completed', user: 'System', time: '3 hours ago' },
    { id: 4, action: 'New Course Added', user: 'Admin Sarah', time: '5 hours ago' },
  ];

  const quickActions = [
    { title: 'Add New Student', icon: GraduationCap, color: 'bg-ios-primary/20 text-ios-primary' },
    { title: 'Add New Teacher', icon: Users, color: 'bg-ios-success/20 text-ios-success' },
    { title: 'System Settings', icon: ShieldCheck, color: 'bg-ios-warning/20 text-ios-warning' },
    { title: 'View Logs', icon: Activity, color: 'bg-ios-danger/20 text-ios-danger' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
        <p className="text-ios-text-secondary mt-1">Welcome back, {user?.name}. Here's the current system status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-ios-text-secondary">{stat.title}</p>
                <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-ios-card-hover ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions performed in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-4 rounded-xl border border-ios-border bg-ios-card-hover/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-ios-card border border-ios-border flex items-center justify-center">
                      <Activity className="w-5 h-5 text-ios-text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{activity.action}</h4>
                      <p className="text-sm text-ios-text-secondary">by {activity.user}</p>
                    </div>
                  </div>
                  <span className="text-sm text-ios-text-secondary">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action) => (
                <button key={action.title} className="flex flex-col items-center justify-center p-4 rounded-xl border border-ios-border bg-ios-card-hover/50 hover:bg-ios-card-hover transition-colors text-center gap-3">
                  <div className={`p-3 rounded-full ${action.color}`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-medium">{action.title}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
