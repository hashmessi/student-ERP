import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, Role } from '@/src/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { GraduationCap, Users, ShieldCheck } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Login() {
  const [selectedRole, setSelectedRole] = useState<Role>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(selectedRole, email);
      navigate(`/${selectedRole}/dashboard`);
    }
  };

  const roles = [
    { id: 'student', label: 'Student', icon: GraduationCap },
    { id: 'teacher', label: 'Teacher', icon: Users },
    { id: 'admin', label: 'Admin', icon: ShieldCheck },
  ] as const;

  return (
    <div className="min-h-screen bg-ios-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-ios-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-ios-primary/20">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-ios-text">Welcome back</h2>
          <p className="text-ios-text-secondary mt-2">Sign in to your account to continue</p>
        </div>

        <Card className="border-ios-border bg-ios-card/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Select Portal</CardTitle>
            <CardDescription>Choose your role to access the correct dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRole(r.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-xl border transition-all",
                    selectedRole === r.id 
                      ? "border-ios-primary bg-ios-primary/10 text-ios-primary" 
                      : "border-ios-border bg-ios-card hover:bg-ios-card-hover text-ios-text-secondary hover:text-ios-text"
                  )}
                >
                  <r.icon className="w-6 h-6 mb-2" />
                  <span className="text-xs font-medium">{r.label}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ios-text-secondary">Email</label>
                <Input 
                  type="email" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-ios-text-secondary">Password</label>
                  <a href="#" className="text-xs text-ios-primary hover:underline">Forgot password?</a>
                </div>
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full mt-6" size="lg">
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
