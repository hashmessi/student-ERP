import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Search, CheckCircle2, XCircle, Save, Users, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function TeacherAttendanceEntry() {
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([
    { id: '101', name: 'Alice Smith', present: true, lastAttendance: '92%' },
    { id: '102', name: 'Bob Jones', present: false, lastAttendance: '85%' },
    { id: '103', name: 'Charlie Brown', present: true, lastAttendance: '88%' },
    { id: '104', name: 'Diana Prince', present: true, lastAttendance: '95%' },
    { id: '105', name: 'Evan Wright', present: false, lastAttendance: '78%' },
    { id: '106', name: 'Fiona Glenanne', present: true, lastAttendance: '91%' },
    { id: '107', name: 'George Costanza', present: true, lastAttendance: '82%' },
  ]);

  const toggleAttendance = (id: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, present: !s.present } : s));
  };

  const markAllPresent = () => {
    setStudents(students.map(s => ({ ...s, present: true })));
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.includes(searchTerm)
  );

  const presentCount = students.filter(s => s.present).length;

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Attendance Entry</h1>
          <p className="text-ios-text-secondary mt-1">Section A • Data Structures • {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={markAllPresent} className="hidden md:flex">
            Mark All Present
          </Button>
          <Button className="flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle>Student List</CardTitle>
                <CardDescription>Click on a student to toggle attendance status</CardDescription>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ios-text-secondary" />
                <Input 
                  placeholder="Search students..." 
                  className="pl-10 h-9 text-xs" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredStudents.map((student) => (
                <div 
                  key={student.id} 
                  onClick={() => toggleAttendance(student.id)}
                  className={cn(
                    "flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer group",
                    student.present 
                      ? "border-ios-success/20 bg-ios-success/5 hover:bg-ios-success/10" 
                      : "border-ios-danger/20 bg-ios-danger/5 hover:bg-ios-danger/10"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors",
                      student.present ? "bg-ios-success text-white" : "bg-ios-danger text-white"
                    )}>
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{student.name}</h4>
                      <p className="text-[11px] text-ios-text-secondary">ID: {student.id} • Last: {student.lastAttendance}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "text-xs font-bold uppercase tracking-wider",
                      student.present ? "text-ios-success" : "text-ios-danger"
                    )}>
                      {student.present ? 'Present' : 'Absent'}
                    </span>
                    {student.present ? (
                      <CheckCircle2 className="w-5 h-5 text-ios-success" />
                    ) : (
                      <XCircle className="w-5 h-5 text-ios-danger" />
                    )}
                  </div>
                </div>
              ))}
              {filteredStudents.length === 0 && (
                <div className="py-12 text-center">
                  <p className="text-ios-text-secondary">No students found matching "{searchTerm}"</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
              <CardDescription>Current session statistics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-ios-primary/10 text-ios-primary">
                    <Users className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Total Students</span>
                </div>
                <span className="font-bold">{students.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-ios-success/10 text-ios-success">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Present</span>
                </div>
                <span className="font-bold text-ios-success">{presentCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-ios-danger/10 text-ios-danger">
                    <XCircle className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">Absent</span>
                </div>
                <span className="font-bold text-ios-danger">{students.length - presentCount}</span>
              </div>
              
              <div className="pt-4 border-t border-ios-border">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-medium text-ios-text-secondary">Attendance Rate</span>
                  <span className="text-lg font-bold text-ios-primary">{Math.round((presentCount / students.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full bg-ios-card-hover rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-ios-primary transition-all duration-500"
                    style={{ width: `${(presentCount / students.length) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3" onClick={markAllPresent}>
                <CheckCircle2 className="w-4 h-4" />
                Mark All Present
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3" onClick={() => setStudents(students.map(s => ({ ...s, present: false })))}>
                <XCircle className="w-4 h-4" />
                Mark All Absent
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3">
                <CalendarIcon className="w-4 h-4" />
                View History
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
