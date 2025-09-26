'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  School, 
  Users, 
  DollarSign, 
  FileText, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  UserCheck
} from 'lucide-react';

export default function SchoolDashboard() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalStudents: 156,
    verifiedStudents: 142,
    pendingApplications: 12,
    activeSponsorships: 45,
    totalFunds: 125000,
    pendingVerifications: 8,
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const recentApplications = [
    {
      id: 1,
      studentName: 'Alice Johnson',
      admissionNumber: 'STU001',
      submittedDate: '2024-01-10',
      status: 'pending',
      amount: 2000,
    },
    {
      id: 2,
      studentName: 'Bob Smith',
      admissionNumber: 'STU002',
      submittedDate: '2024-01-09',
      status: 'approved',
      amount: 1500,
    },
    {
      id: 3,
      studentName: 'Carol Davis',
      admissionNumber: 'STU003',
      submittedDate: '2024-01-08',
      status: 'rejected',
      amount: 3000,
    },
  ];

  const sponsorshipStats = [
    {
      month: 'Jan',
      amount: 25000,
      students: 12,
    },
    {
      month: 'Feb',
      amount: 30000,
      students: 15,
    },
    {
      month: 'Mar',
      amount: 28000,
      students: 14,
    },
    {
      month: 'Apr',
      amount: 42000,
      students: 21,
    },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">School Dashboard</h1>
        <p className="text-gray-600">Manage your students, applications, and sponsorships.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              {stats.verifiedStudents} verified
            </p>
            <Progress 
              value={(stats.verifiedStudents / stats.totalStudents) * 100} 
              className="mt-2"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sponsorships</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSponsorships}</div>
            <p className="text-xs text-muted-foreground">
              ${stats.totalFunds.toLocaleString()} total funds
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingApplications}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting review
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
              Student verifications
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Latest student sponsorship applications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentApplications.map((application) => (
              <div key={application.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <Users className="h-5 w-5 text-indigo-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{application.studentName}</p>
                    <p className="text-sm text-gray-500">{application.admissionNumber}</p>
                    <p className="text-xs text-gray-400">Submitted: {application.submittedDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={`mb-1 ${getStatusColor(application.status)}`}>
                    {application.status}
                  </Badge>
                  <p className="text-sm font-medium text-gray-900">${application.amount}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Sponsorship Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Sponsorship Trends</CardTitle>
            <CardDescription>Monthly sponsorship overview</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sponsorshipStats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{stat.month}</span>
                  <span className="text-sm text-gray-600">${stat.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Progress value={(stat.amount / 50000) * 100} className="flex-1" />
                  <span className="text-xs text-gray-500">{stat.students} students</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks for school administrators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button className="h-20 flex-col space-y-2">
              <UserCheck className="h-6 w-6" />
              <span>Verify Students</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <FileText className="h-6 w-6" />
              <span>Review Applications</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Manage Students</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}