import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Search, Save, GraduationCap, ChevronRight } from 'lucide-react';

export function TeacherGradesEntry() {
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([
    { id: '101', name: 'Alice Smith', internal: 25, external: 65, total: 90, grade: 'A+' },
    { id: '102', name: 'Bob Jones', internal: 22, external: 58, total: 80, grade: 'A' },
    { id: '103', name: 'Charlie Brown', internal: 28, external: 60, total: 88, grade: 'A' },
    { id: '104', name: 'Diana Prince', internal: 20, external: 55, total: 75, grade: 'B+' },
    { id: '105', name: 'Evan Wright', internal: 26, external: 62, total: 88, grade: 'A' },
  ]);

  const handleGradeChange = (id: string, field: 'internal' | 'external', value: string) => {
    const numValue = parseInt(value) || 0;
    setStudents(students.map(s => {
      if (s.id === id) {
        const updated = { ...s, [field]: numValue };
        updated.total = updated.internal + updated.external;
        // Simple grade logic
        if (updated.total >= 90) updated.grade = 'A+';
        else if (updated.total >= 80) updated.grade = 'A';
        else if (updated.total >= 70) updated.grade = 'B+';
        else updated.grade = 'B';
        return updated;
      }
      return s;
    }));
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.includes(searchTerm)
  );

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Grades Entry</h1>
          <p className="text-ios-text-secondary mt-1">Update internal and external scores for Section A • Data Structures</p>
        </div>
        <Button className="flex items-center gap-2">
          <Save className="w-4 h-4" />
          Publish Results
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>Student Performance Matrix</CardTitle>
              <CardDescription>Enter marks for internal (max 30) and external (max 70) assessments</CardDescription>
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
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ios-border text-ios-text-secondary">
                  <th className="py-4 px-4 font-medium">Student</th>
                  <th className="py-4 px-4 font-medium text-center">Internal (30)</th>
                  <th className="py-4 px-4 font-medium text-center">External (70)</th>
                  <th className="py-4 px-4 font-medium text-center">Total (100)</th>
                  <th className="py-4 px-4 font-medium text-center">Grade</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="border-b border-ios-border/50 hover:bg-ios-card-hover/30 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-ios-primary/10 text-ios-primary flex items-center justify-center font-bold text-xs">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold">{student.name}</p>
                          <p className="text-[10px] text-ios-text-secondary">ID: {student.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Input 
                        type="number" 
                        max={30} 
                        className="w-20 mx-auto h-8 text-center text-xs" 
                        value={student.internal}
                        onChange={(e) => handleGradeChange(student.id, 'internal', e.target.value)}
                      />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Input 
                        type="number" 
                        max={70} 
                        className="w-20 mx-auto h-8 text-center text-xs" 
                        value={student.external}
                        onChange={(e) => handleGradeChange(student.id, 'external', e.target.value)}
                      />
                    </td>
                    <td className="py-4 px-4 text-center font-bold text-ios-primary">
                      {student.total}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        student.grade.includes('A') ? 'bg-ios-success/20 text-ios-success' : 'bg-ios-primary/20 text-ios-primary'
                      }`}>
                        {student.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
