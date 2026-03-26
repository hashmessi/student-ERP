import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Shield, Bell, Globe, Database, Save, Lock } from 'lucide-react';

export function AdminSettings() {
  return (
    <div className="space-y-8 pb-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-ios-text-secondary mt-1">Configure global ERP parameters and security policies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-ios-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-ios-primary" />
                <CardTitle>General Configuration</CardTitle>
              </div>
              <CardDescription>Basic system information and academic year settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-wider">Institution Name</label>
                  <Input defaultValue="Modern Institute of Technology" className="h-10 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-wider">Academic Year</label>
                  <Input defaultValue="2025-2026" className="h-10 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-wider">Current Semester</label>
                  <Input defaultValue="Odd (Semester 5)" className="h-10 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-ios-text-secondary uppercase tracking-wider">System Timezone</label>
                  <Input defaultValue="UTC (GMT+0)" className="h-10 text-sm" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-ios-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-ios-primary" />
                <CardTitle>Security & Access Control</CardTitle>
              </div>
              <CardDescription>Manage user authentication and data privacy rules.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-xl bg-ios-card-hover/20 border border-ios-border">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold">Two-Factor Authentication</p>
                  <p className="text-xs text-ios-text-secondary">Require 2FA for all administrative accounts.</p>
                </div>
                <div className="w-12 h-6 bg-ios-primary rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-xl bg-ios-card-hover/20 border border-ios-border">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold">Automatic Backups</p>
                  <p className="text-xs text-ios-text-secondary">Schedule daily database backups to cloud storage.</p>
                </div>
                <div className="w-12 h-6 bg-ios-primary rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-ios-border bg-ios-primary/5">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-ios-primary">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start gap-3 h-11 text-xs font-bold" variant="outline">
                <Database className="w-4 h-4" />
                Export System Logs
              </Button>
              <Button className="w-full justify-start gap-3 h-11 text-xs font-bold" variant="outline">
                <Bell className="w-4 h-4" />
                Broadcast Notice
              </Button>
              <Button className="w-full justify-start gap-3 h-11 text-xs font-bold" variant="outline">
                <Globe className="w-4 h-4" />
                Clear System Cache
              </Button>
            </CardContent>
          </Card>

          <Button className="w-full h-12 text-sm font-bold gap-2">
            <Save className="w-4 h-4" />
            Save All Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
