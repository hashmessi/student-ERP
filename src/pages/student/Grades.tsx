import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { GraduationCap, Award, TrendingUp, BookOpen, ChevronDown, Download, Filter } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export function StudentGrades() {
  const [selectedSemester, setSelectedSemester] = useState('Semester 4');

  const gradesData = [
    { subject: 'Data Structures', internal: 25, external: 65, total: 90, grade: 'A+', color: '#0A84FF' },
    { subject: 'Database Management', internal: 22, external: 58, total: 80, grade: 'A', color: '#32D74B' },
    { subject: 'Software Engineering', internal: 28, external: 60, total: 88, grade: 'A', color: '#FF9F0A' },
    { subject: 'Computer Networks', internal: 20, external: 55, total: 75, grade: 'B+', color: '#FF453A' },
    { subject: 'Operating Systems', internal: 26, external: 62, total: 88, grade: 'A', color: '#BF5AF2' },
  ];

  const summaryStats = [
    { label: 'Current SGPA', value: '8.6', icon: GraduationCap, color: 'text-ios-primary' },
    { label: 'Credits Earned', value: '18 / 20', icon: BookOpen, color: 'text-ios-success' },
    { label: 'Class Rank', value: '12 / 60', icon: Award, color: 'text-ios-warning' },
    { label: 'Improvement', value: '+0.4', icon: TrendingUp, color: 'text-ios-primary' },
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Grades</h1>
          <p className="text-ios-text-secondary mt-1">Detailed breakdown of your examination performance.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="h-10 text-xs font-bold gap-2 rounded-xl">
            <Download className="w-3 h-3" /> Marksheet
          </Button>
          <div className="relative">
            <Button variant="outline" className="h-10 text-xs font-bold gap-2 rounded-xl pr-8">
              <Filter className="w-3 h-3" /> {selectedSemester}
            </Button>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-ios-text-secondary" />
          </div>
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
            <CardTitle>Subject Performance Analysis</CardTitle>
            <CardDescription>Total marks obtained per subject (Max 100)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gradesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#38383A" />
                  <XAxis 
                    dataKey="subject" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#8E8E93', fontSize: 10 }}
                    interval={0}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#8E8E93', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1C1C1E', border: '1px solid #38383A', borderRadius: '12px' }}
                    cursor={{ fill: '#2C2C2E' }}
                  />
                  <Bar dataKey="total" radius={[4, 4, 0, 0]} barSize={40}>
                    {gradesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-ios-border">
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest">Grade Distribution</CardTitle>
            <CardDescription>Current semester summary</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-center py-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="#38383A"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="#0A84FF"
                    strokeWidth="8"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 * (1 - 0.86)}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold">8.6</span>
                  <span className="text-[10px] font-bold text-ios-text-secondary uppercase">SGPA</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-ios-text-secondary">Distinction (A+)</span>
                <span className="font-bold">1 Subject</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-ios-text-secondary">First Class (A)</span>
                <span className="font-bold">3 Subjects</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-ios-text-secondary">Second Class (B+)</span>
                <span className="font-bold">1 Subject</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-ios-border">
        <CardHeader>
          <CardTitle>Detailed Results Table</CardTitle>
          <CardDescription>Subject-wise breakdown of internal and external scores.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ios-border text-ios-text-secondary">
                  <th className="py-4 px-4 font-bold text-[10px] uppercase tracking-wider">Subject</th>
                  <th className="py-4 px-4 font-bold text-[10px] uppercase tracking-wider text-center">Internal (30)</th>
                  <th className="py-4 px-4 font-bold text-[10px] uppercase tracking-wider text-center">External (70)</th>
                  <th className="py-4 px-4 font-bold text-[10px] uppercase tracking-wider text-center">Total (100)</th>
                  <th className="py-4 px-4 font-bold text-[10px] uppercase tracking-wider text-center">Grade</th>
                </tr>
              </thead>
              <tbody>
                {gradesData.map((item, index) => (
                  <tr key={index} className="border-b border-ios-border/50 hover:bg-ios-card-hover/30 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm font-bold">{item.subject}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center text-sm">{item.internal}</td>
                    <td className="py-4 px-4 text-center text-sm">{item.external}</td>
                    <td className="py-4 px-4 text-center font-bold text-ios-primary">{item.total}</td>
                    <td className="py-4 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        item.grade.includes('A') ? 'bg-ios-success/20 text-ios-success' :
                        item.grade.includes('B') ? 'bg-ios-primary/20 text-ios-primary' :
                        'bg-ios-warning/20 text-ios-warning'
                      }`}>
                        {item.grade}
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
