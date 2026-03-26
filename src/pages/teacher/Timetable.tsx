import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

export function TeacherTimetable() {
  const timetable = [
    { day: 'Monday', classes: [
      { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 301', section: 'A' },
      { time: '11:00 AM - 12:30 PM', subject: 'Algorithms', room: 'Lab 2', section: 'B' },
    ]},
    { day: 'Tuesday', classes: [
      { time: '10:00 AM - 11:30 AM', subject: 'Software Engineering', room: 'Room 205', section: 'A' },
      { time: '02:00 PM - 03:30 PM', subject: 'Data Structures', room: 'Room 301', section: 'C' },
    ]},
    { day: 'Wednesday', classes: [
      { time: '09:00 AM - 10:30 AM', subject: 'Algorithms', room: 'Lab 2', section: 'B' },
      { time: '11:00 AM - 12:30 PM', subject: 'Software Engineering', room: 'Room 205', section: 'B' },
    ]},
    { day: 'Thursday', classes: [
      { time: '09:00 AM - 10:30 AM', subject: 'Data Structures', room: 'Room 301', section: 'A' },
      { time: '02:00 PM - 03:30 PM', subject: 'Software Engineering', room: 'Room 205', section: 'A' },
    ]},
    { day: 'Friday', classes: [
      { time: '10:00 AM - 11:30 AM', subject: 'Algorithms', room: 'Lab 2', section: 'C' },
      { time: '02:00 PM - 03:30 PM', subject: 'Data Structures', room: 'Room 301', section: 'B' },
    ]},
  ];

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Teaching Schedule</h1>
        <p className="text-ios-text-secondary mt-1">Your weekly timetable for all sections and courses.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {timetable.map((day) => (
          <div key={day.day} className="space-y-4">
            <div className="flex items-center gap-2 px-2">
              <Calendar className="w-4 h-4 text-ios-primary" />
              <h3 className="font-bold text-sm">{day.day}</h3>
            </div>
            <div className="space-y-3">
              {day.classes.map((cls, idx) => (
                <Card key={idx} className="border-ios-border bg-ios-card-hover/20 hover:bg-ios-card-hover/40 transition-all">
                  <CardContent className="p-4 space-y-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-ios-primary uppercase tracking-wider mb-1">
                        {cls.time.split(' - ')[0]}
                      </span>
                      <h4 className="text-sm font-bold leading-tight">{cls.subject}</h4>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[11px] text-ios-text-secondary">
                        <MapPin className="w-3 h-3" />
                        {cls.room}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-ios-text-secondary">
                        <Users className="w-3 h-3" />
                        Section {cls.section}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {day.classes.length === 0 && (
                <div className="p-4 rounded-xl border border-dashed border-ios-border text-center">
                  <span className="text-xs text-ios-text-secondary">No classes</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
