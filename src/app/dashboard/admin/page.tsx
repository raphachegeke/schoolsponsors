'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  School, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Settings,
  BarChart3,
  Activity,
  UserCheck
} from 'lucide-react';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalUsers: 1245,
    totalStudents: 856,
    totalSchools: 45,
    totalSponsors: 234,
    totalSponsorships: 567,
    totalFunds: 1250000,
    pendingVerifications: 23,
    activeIssues: 5,
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const systemOverview = [
    {
      title: 'User Growth',
      value: '+12%',
      change: 'positive',
      icon: Users,
    },
    {
      title: 'Sponsorship Success',
      value: '94%',
      change: 'positive',
      icon: CheckCircle,
    },
    {
      title: 'System Uptime',
      value: '99.9%',
      change: 'positive',
      icon: Activity,
    },
    {
      title: 'Pending Tasks',
      value: '28',
      change: 'negative',
      icon: AlertTriangle,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'user',
      action: 'New school registration',
      details: 'Lincoln High School registered',
      timestamp: '2 hours ago',
      status: 'pending',
    },
    {
      id: 2,
      type: 'sponsorship',
      action: 'Large sponsorship approved',
      details: '$50,000 sponsorship from Tech Corp',
      timestamp: '4 hours ago',
      status: 'completed',
    },
    {
      id: 3,
      type: 'system',
      action: 'System maintenance completed',
      details: 'Database optimization finished',
      timestamp: '1 day ago',
      status: 'completed',
    },
    {
      id: 4,
      type: 'verification',
      action: 'Student verification pending',
      details: '15 students awaiting verification',
      timestamp: '1 day ago',
      status: 'pending',
    },
  ];

  const monthlyStats = [
    { month: 'Jan', users: 1200, sponsorships: 450, funds: 980000 },
    { month: 'Feb', users: 1220, sponsorships: 480, funds: 1050000 },
    { month: 'Mar', users: 1235, sponsorships: 520, funds: 1150000 },
    { month: 'Apr', users: 1245, sponsorships: 567, funds: 1250000 },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      failed: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">System overview and administrative controls.</p>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {stats.totalStudents} students, {stats.totalSchools} schools, {stats.totalSponsors} sponsors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sponsorships</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSponsorships}</div>
            <p className="text-xs text-muted-foreground">
              ${stats.totalFunds.toLocaleString()} total funds
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Verifications</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingVerifications}</div>
            <p className="text-xs text-muted-foreground">
              Require attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeIssues}</div>
            <p className="text-xs text-muted-foreground">
              Need resolution
            </p>
          </CardContent>
        </Card>
      </div>

      {/* System Overview */}
      <Card>
        <CardHeader>
          <CardTitle>System Overview</CardTitle>
          <CardDescription>Key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {systemOverview.map((item, index) => (
              <div key={index} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <item.icon className="h-5 w-5 text-gray-400" />
                  <Badge 
                    variant={item.change === 'positive' ? 'default' : 'destructive'}
                    className="text-xs"
                  >
                    {item.value}
                  </Badge>
                </div>
                <h4 className="font-medium text-gray-900">{item.title}</h4>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest system activities and events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg border">
                <div className="flex-shrink-0">
                  {activity.type === 'user' && <Users className="h-5 w-5 text-blue-500" />}
                  {activity.type === 'sponsorship' && <DollarSign className="h-5 w-5 text-green-500" />}
                  {activity.type === 'system' && <Settings className="h-5 w-5 text-purple-500" />}
                  {activity.type === 'verification' && <UserCheck className="h-5 w-5 text-yellow-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <Badge className={`text-xs ${getStatusColor(activity.status)}`}>
                      {activity.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-500">{activity.details}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Monthly Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Statistics</CardTitle>
            <CardDescription>Platform growth over time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {monthlyStats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{stat.month}</span>
                  <div className="flex space-x-4 text-sm text-gray-600">
                    <span>{stat.users} users</span>
                    <span>{stat.sponsorships} sponsorships</span>
                    <span>${(stat.funds / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
                <Progress value={(stat.funds / 1500000) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button className="h-20 flex-col space-y-2">
              <UserCheck className="h-6 w-6" />
              <span>Verify Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Manage Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Settings className="h-6 w-6" />
              <span>System Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}