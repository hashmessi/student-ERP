import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Bell, Search, Filter, Calendar } from 'lucide-react';
import { Input } from '@/src/components/ui/input';

export function StudentNotices() {
  const [searchTerm, setSearchTerm] = useState('');
  const notices = [
    { id: '1', title: 'Mid-term Exam Schedule', date: '2026-03-25', content: 'The mid-term exam schedule for the current semester has been released. Please check the portal for details.', category: 'Exam', priority: 'High' },
    { id: '2', title: 'Annual Sports Meet 2026', date: '2026-03-24', content: 'Registration for the Annual Sports Meet is now open. Interested students can sign up at the sports office.', category: 'Event', priority: 'Medium' },
    { id: '3', title: 'Library Hours Extended', date: '2026-03-22', content: 'The library will remain open until 10 PM during the exam month to facilitate student study.', category: 'General', priority: 'Low' },
    { id: '4', title: 'Scholarship Applications Open', date: '2026-03-20', content: 'Applications for the merit-based scholarship for the next academic year are now being accepted.', category: 'Finance', priority: 'High' },
  ];

  const filteredNotices = notices.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notice Board</h1>
        <p className="text-ios-text-secondary mt-1">Stay updated with the latest announcements and news from the college.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ios-text-secondary" />
          <Input 
            placeholder="Search notices..." 
            className="pl-10 h-10 text-sm" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl bg-ios-card border border-ios-border text-xs font-bold flex items-center gap-2 hover:bg-ios-card-hover transition-colors">
            <Filter className="w-3 h-3" />
            Category
          </button>
          <button className="px-4 py-2 rounded-xl bg-ios-card border border-ios-border text-xs font-bold flex items-center gap-2 hover:bg-ios-card-hover transition-colors">
            <Calendar className="w-3 h-3" />
            Date
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredNotices.map((notice) => (
          <Card key={notice.id} className="border-ios-border hover:bg-ios-card-hover/20 transition-all">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    notice.priority === 'High' ? 'bg-ios-destructive' : 
                    notice.priority === 'Medium' ? 'bg-ios-primary' : 'bg-ios-success'
                  }`} />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-ios-text-secondary">{notice.category}</span>
                </div>
                <span className="text-[10px] text-ios-text-secondary">{notice.date}</span>
              </div>
              <CardTitle className="text-lg font-bold">{notice.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ios-text-secondary leading-relaxed">
                {notice.content}
              </p>
              <button className="mt-4 text-[10px] font-bold text-ios-primary uppercase tracking-widest hover:underline">
                Read More
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
