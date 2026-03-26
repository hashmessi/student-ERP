import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Plus, Bell, Trash2, Edit, Search } from 'lucide-react';

export function TeacherNotices() {
  const [searchTerm, setSearchTerm] = useState('');
  const [notices, setNotices] = useState([
    { id: '1', title: 'Mid-term Exam Schedule', date: '2026-03-25', content: 'The mid-term exam schedule for Data Structures has been released.', category: 'Exam' },
    { id: '2', title: 'Assignment 3 Deadline Extended', date: '2026-03-24', content: 'The deadline for Assignment 3 has been extended by 2 days.', category: 'Assignment' },
    { id: '3', title: 'Guest Lecture on AI', date: '2026-03-22', content: 'A guest lecture on AI and Machine Learning will be held on Friday.', category: 'Event' },
  ]);

  const filteredNotices = notices.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Notices</h1>
          <p className="text-ios-text-secondary mt-1">Create and manage announcements for your students.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create New Notice
        </Button>
      </div>

      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ios-text-secondary" />
        <Input 
          placeholder="Search notices..." 
          className="pl-10 h-10 text-sm" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotices.map((notice) => (
          <Card key={notice.id} className="border-ios-border hover:bg-ios-card-hover/20 transition-all">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 mb-2">
                  <Bell className="w-3 h-3 text-ios-primary" />
                  <span className="text-[10px] font-bold text-ios-primary uppercase tracking-wider">{notice.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="w-6 h-6 hover:bg-ios-primary/10 hover:text-ios-primary">
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-6 h-6 hover:bg-ios-destructive/10 hover:text-ios-destructive">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <CardTitle className="text-lg font-bold">{notice.title}</CardTitle>
              <CardDescription className="text-[10px]">{notice.date}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ios-text-secondary leading-relaxed line-clamp-3">
                {notice.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
