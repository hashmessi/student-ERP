import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { BookOpen, User, Award, Clock, Search, Filter, Book, FileText, PlayCircle } from 'lucide-react';
import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';

export function StudentCourses() {
  const [searchTerm, setSearchTerm] = useState('');

  const courses = [
    { 
      code: 'CS301', 
      name: 'Data Structures', 
      instructor: 'Dr. Sarah Wilson', 
      credits: 4, 
      progress: 75,
      nextLesson: 'Graph Algorithms',
      resources: 12,
      assignments: 4
    },
    { 
      code: 'CS302', 
      name: 'Algorithms', 
      instructor: 'Prof. James Miller', 
      credits: 4, 
      progress: 60,
      nextLesson: 'Dynamic Programming',
      resources: 8,
      assignments: 3
    },
    { 
      code: 'CS303', 
      name: 'Software Engineering', 
      instructor: 'Dr. Emily Chen', 
      credits: 3, 
      progress: 90,
      nextLesson: 'Agile Methodologies',
      resources: 15,
      assignments: 5
    },
    { 
      code: 'CS304', 
      name: 'Database Systems', 
      instructor: 'Prof. Robert Brown', 
      credits: 4, 
      progress: 45,
      nextLesson: 'SQL Normalization',
      resources: 10,
      assignments: 2
    },
  ];

  const filteredCourses = courses.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-ios-text-secondary mt-1">Manage and track your enrolled academic courses.</p>
        </div>
        <div className="flex items-center gap-3 bg-ios-card border border-ios-border px-4 py-2 rounded-2xl">
          <div className="text-right">
            <p className="text-[10px] font-bold text-ios-text-secondary uppercase tracking-widest">Total Credits</p>
            <p className="text-sm font-bold text-ios-primary">15 Credits</p>
          </div>
          <div className="w-px h-8 bg-ios-border" />
          <div className="text-right">
            <p className="text-[10px] font-bold text-ios-text-secondary uppercase tracking-widest">GPA Target</p>
            <p className="text-sm font-bold text-ios-success">9.0</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ios-text-secondary" />
          <Input 
            placeholder="Search by course name or code..." 
            className="pl-10 h-11 text-sm rounded-2xl border-ios-border bg-ios-card" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-11 px-6 rounded-2xl font-bold text-xs gap-2">
          <Filter className="w-4 h-4" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <Card key={course.code} className="border-ios-border hover:bg-ios-card-hover/20 transition-all group">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="p-2.5 rounded-2xl bg-ios-primary/10 text-ios-primary group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-bold bg-ios-primary/20 text-ios-primary px-3 py-1 rounded-full uppercase tracking-widest">
                    {course.code}
                  </span>
                  <span className="text-[10px] font-bold text-ios-text-secondary">{course.credits} Credits</span>
                </div>
              </div>
              <CardTitle className="mt-4 text-xl font-bold group-hover:text-ios-primary transition-colors">{course.name}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <User className="w-3.5 h-3.5" />
                {course.instructor}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-ios-border/50">
                <div className="text-center space-y-1">
                  <Book className="w-4 h-4 mx-auto text-ios-text-secondary" />
                  <p className="text-[10px] font-bold uppercase tracking-tighter text-ios-text-secondary">Resources</p>
                  <p className="text-xs font-bold">{course.resources}</p>
                </div>
                <div className="text-center space-y-1 border-x border-ios-border/50">
                  <FileText className="w-4 h-4 mx-auto text-ios-text-secondary" />
                  <p className="text-[10px] font-bold uppercase tracking-tighter text-ios-text-secondary">Assignments</p>
                  <p className="text-xs font-bold">{course.assignments}</p>
                </div>
                <div className="text-center space-y-1">
                  <PlayCircle className="w-4 h-4 mx-auto text-ios-text-secondary" />
                  <p className="text-[10px] font-bold uppercase tracking-tighter text-ios-text-secondary">Lectures</p>
                  <p className="text-xs font-bold">24</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-bold text-ios-text-secondary uppercase tracking-widest">Next Lesson</p>
                    <p className="text-xs font-bold">{course.nextLesson}</p>
                  </div>
                  <span className="text-xs font-bold text-ios-primary">{course.progress}%</span>
                </div>
                <div className="h-2 w-full bg-ios-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-ios-primary transition-all duration-500 rounded-full" 
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="flex-1 h-10 text-xs font-bold rounded-xl">Continue Learning</Button>
                <Button variant="outline" className="flex-1 h-10 text-xs font-bold rounded-xl">Syllabus</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
