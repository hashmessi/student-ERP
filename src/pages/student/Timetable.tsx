import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Calendar, Clock, MapPin, User, LayoutGrid, List, Bell, ChevronRight } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/src/components/ui/tabs';

export function StudentTimetable() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const timetable = [
    { day: 'Monday', classes: [
      { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 301', instructor: 'Dr. Sarah Wilson', type: 'Lecture' },
      { time: '11:00 AM - 12:30 PM', subject: 'Algorithms', room: 'Lab 2', instructor: 'Prof. James Miller', type: 'Lab' },
    ]},
    { day: 'Tuesday', classes: [
      { time: '10:00 AM - 11:30 AM', subject: 'Software Engineering', room: 'Room 205', instructor: 'Dr. Emily Chen', type: 'Lecture' },
    ]},
    { day: 'Wednesday', classes: [
      { time: '09:00 AM - 10:30 AM', subject: 'Algorithms', room: 'Lab 2', instructor: 'Prof. James Miller', type: 'Lab' },
      { time: '11:00 AM - 12:30 PM', subject: 'Software Engineering', room: 'Room 205', instructor: 'Dr. Emily Chen', type: 'Lecture' },
    ]},
    { day: 'Thursday', classes: [
      { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 301', instructor: 'Dr. Sarah Wilson', type: 'Lecture' },
    ]},
    { day: 'Friday', classes: [
      { time: '10:00 AM - 11:30 AM', subject: 'Algorithms', room: 'Lab 2', instructor: 'Prof. James Miller', type: 'Lab' },
    ]},
  ];

  const nextClass = {
    subject: 'Data Structures',
    time: '09:00 AM',
    room: 'Room 301',
    instructor: 'Dr. Sarah Wilson',
    timeLeft: '45 mins'
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Class Schedule</h1>
          <p className="text-ios-text-secondary mt-1">Your weekly academic timetable for all enrolled courses.</p>
        </div>
        <div className="flex bg-ios-card p-1 rounded-2xl border border-ios-border">
          <Button 
            variant={view === 'grid' ? 'secondary' : 'ghost'} 
            size="sm" 
            className="rounded-xl h-9 px-4 font-bold text-xs gap-2"
            onClick={() => setView('grid')}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> Grid
          </Button>
          <Button 
            variant={view === 'list' ? 'secondary' : 'ghost'} 
            size="sm" 
            className="rounded-xl h-9 px-4 font-bold text-xs gap-2"
            onClick={() => setView('list')}
          >
            <List className="w-3.5 h-3.5" /> List
          </Button>
        </div>
      </div>

      <Card className="border-ios-border bg-ios-primary/5 overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row items-center">
            <div className="p-6 md:p-8 flex-1 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-ios-primary animate-pulse" />
                <span className="text-[10px] font-bold text-ios-primary uppercase tracking-widest">Next Class Starting Soon</span>
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-bold">{nextClass.subject}</h2>
                <p className="text-ios-text-secondary text-sm flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" /> {nextClass.time} • <MapPin className="w-3.5 h-3.5" /> {nextClass.room}
                </p>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-ios-card border border-ios-border flex items-center justify-center">
                    <User className="w-4 h-4 text-ios-primary" />
                  </div>
                  <span className="text-xs font-medium">{nextClass.instructor}</span>
                </div>
                <Button className="rounded-xl h-9 text-xs font-bold gap-2">
                  Join Session <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
            <div className="bg-ios-primary/10 p-8 md:w-48 flex flex-col items-center justify-center text-center border-t md:border-t-0 md:border-l border-ios-primary/20">
              <p className="text-[10px] font-bold text-ios-primary uppercase tracking-widest mb-1">Starts In</p>
              <p className="text-3xl font-bold text-ios-primary">{nextClass.timeLeft}</p>
              <Bell className="w-5 h-5 mt-4 text-ios-primary/50" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="Monday" className="w-full">
        <TabsList className="w-full justify-start bg-ios-card border border-ios-border p-1 rounded-2xl h-12 mb-6 overflow-x-auto">
          {timetable.map((day) => (
            <TabsTrigger 
              key={day.day} 
              value={day.day}
              className="rounded-xl px-6 font-bold text-xs data-[state=active]:bg-ios-primary data-[state=active]:text-white"
            >
              {day.day}
            </TabsTrigger>
          ))}
        </TabsList>

        {timetable.map((day) => (
          <TabsContent key={day.day} value={day.day} className="space-y-4 outline-none">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {day.classes.map((cls, idx) => (
                <Card key={idx} className="border-ios-border hover:bg-ios-card-hover/20 transition-all group">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                            cls.type === 'Lecture' ? 'bg-ios-primary/20 text-ios-primary' : 'bg-ios-success/20 text-ios-success'
                          }`}>
                            {cls.type}
                          </span>
                          <span className="text-[10px] font-bold text-ios-text-secondary">{cls.time}</span>
                        </div>
                        <h4 className="text-lg font-bold group-hover:text-ios-primary transition-colors">{cls.subject}</h4>
                      </div>
                      <div className="p-2 rounded-xl bg-ios-card border border-ios-border">
                        <Clock className="w-4 h-4 text-ios-text-secondary" />
                      </div>
                    </div>
                    
                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-center gap-3 text-xs text-ios-text-secondary">
                        <div className="w-8 h-8 rounded-xl bg-ios-card-hover flex items-center justify-center">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{cls.room}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-ios-text-secondary">
                        <div className="w-8 h-8 rounded-xl bg-ios-card-hover flex items-center justify-center">
                          <User className="w-4 h-4" />
                        </div>
                        <span className="font-medium">{cls.instructor}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full h-10 text-xs font-bold rounded-xl mt-2 group-hover:bg-ios-primary group-hover:text-white group-hover:border-ios-primary transition-all">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
              {day.classes.length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-ios-border rounded-3xl">
                  <Calendar className="w-12 h-12 mx-auto text-ios-border mb-4" />
                  <h3 className="text-lg font-bold">No Classes Scheduled</h3>
                  <p className="text-ios-text-secondary text-sm">Enjoy your free time!</p>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
