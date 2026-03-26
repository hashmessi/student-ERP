import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Search, Plus, Edit2, Trash2, UserMinus, Shield, CheckSquare, Square, MoreHorizontal } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function AdminManageUsers() {
  const [users, setUsers] = useState([
    { id: '101', name: 'Alice Smith', email: 'alice@college.edu', role: 'Student', status: 'Active' },
    { id: '102', name: 'Bob Jones', email: 'bob@college.edu', role: 'Student', status: 'Active' },
    { id: 'T01', name: 'Prof. Williams', email: 'williams@college.edu', role: 'Teacher', status: 'Active' },
    { id: 'A01', name: 'Admin Sarah', email: 'sarah@college.edu', role: 'Admin', status: 'Active' },
  ]);

  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);

  const toggleSelectAll = () => {
    if (selectedUserIds.length === users.length) {
      setSelectedUserIds([]);
    } else {
      setSelectedUserIds(users.map(u => u.id));
    }
  };

  const toggleSelectUser = (id: string) => {
    if (selectedUserIds.includes(id)) {
      setSelectedUserIds(selectedUserIds.filter(userId => userId !== id));
    } else {
      setSelectedUserIds([...selectedUserIds, id]);
    }
  };

  const handleBulkDeactivate = () => {
    setUsers(users.map(u => 
      selectedUserIds.includes(u.id) ? { ...u, status: 'Inactive' } : u
    ));
    setSelectedUserIds([]);
  };

  const handleBulkRoleChange = (newRole: string) => {
    setUsers(users.map(u => 
      selectedUserIds.includes(u.id) ? { ...u, role: newRole } : u
    ));
    setSelectedUserIds([]);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Users</h1>
          <p className="text-ios-text-secondary mt-1">View, edit, and add new users to the system.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add User
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>User Directory</CardTitle>
            <CardDescription>Search and filter users</CardDescription>
          </div>
          {selectedUserIds.length > 0 && (
            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4">
              <span className="text-sm font-medium text-ios-text-secondary mr-2">
                {selectedUserIds.length} selected
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2 text-ios-danger border-ios-danger/30 hover:bg-ios-danger/10"
                onClick={handleBulkDeactivate}
              >
                <UserMinus className="w-4 h-4" />
                Deactivate
              </Button>
              <div className="h-4 w-[1px] bg-ios-border mx-1" />
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2"
                onClick={() => handleBulkRoleChange('Teacher')}
              >
                <Shield className="w-4 h-4" />
                Make Teacher
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2"
                onClick={() => handleBulkRoleChange('Student')}
              >
                <Plus className="w-4 h-4" />
                Make Student
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ios-text-secondary" />
              <Input placeholder="Search by name, email, or ID..." className="pl-10" />
            </div>
            <select className="bg-ios-card border border-ios-border rounded-xl px-4 py-2 text-sm text-ios-text focus:outline-none focus:ring-2 focus:ring-ios-primary">
              <option value="all">All Roles</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ios-border text-ios-text-secondary">
                  <th className="py-4 px-4 font-medium w-10">
                    <button onClick={toggleSelectAll} className="text-ios-text-secondary hover:text-ios-primary transition-colors">
                      {selectedUserIds.length === users.length ? (
                        <CheckSquare className="w-5 h-5 text-ios-primary" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                  </th>
                  <th className="py-4 px-4 font-medium">ID</th>
                  <th className="py-4 px-4 font-medium">Name</th>
                  <th className="py-4 px-4 font-medium">Email</th>
                  <th className="py-4 px-4 font-medium">Role</th>
                  <th className="py-4 px-4 font-medium">Status</th>
                  <th className="py-4 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr 
                    key={user.id} 
                    className={cn(
                      "border-b border-ios-border/50 hover:bg-ios-card-hover/50 transition-colors",
                      selectedUserIds.includes(user.id) && "bg-ios-primary/5"
                    )}
                  >
                    <td className="py-4 px-4">
                      <button onClick={() => toggleSelectUser(user.id)} className="text-ios-text-secondary hover:text-ios-primary transition-colors">
                        {selectedUserIds.includes(user.id) ? (
                          <CheckSquare className="w-5 h-5 text-ios-primary" />
                        ) : (
                          <Square className="w-5 h-5" />
                        )}
                      </button>
                    </td>
                    <td className="py-4 px-4 text-sm font-medium">{user.id}</td>
                    <td className="py-4 px-4 font-medium">{user.name}</td>
                    <td className="py-4 px-4 text-sm text-ios-text-secondary">{user.email}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-semibold ${
                        user.role === 'Admin' ? 'bg-ios-warning/20 text-ios-warning' :
                        user.role === 'Teacher' ? 'bg-ios-primary/20 text-ios-primary' :
                        'bg-ios-success/20 text-ios-success'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={cn(
                        "px-2 py-1 rounded-md text-xs font-semibold",
                        user.status === 'Active' ? "bg-ios-success/20 text-ios-success" : "bg-ios-danger/20 text-ios-danger"
                      )}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 rounded-lg hover:bg-ios-card-hover text-ios-text-secondary hover:text-ios-primary transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-ios-card-hover text-ios-text-secondary hover:text-ios-danger transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
