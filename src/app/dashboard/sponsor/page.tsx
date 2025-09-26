'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Target, 
  Clock,
  CheckCircle,
  AlertCircle,
  Heart
} from 'lucide-react';

export default function SponsorDashboard() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalSponsored: 12,
    activeSponsorships: 8,
    totalAmount: 45000,
    monthlyBudget: 5000,
    studentsHelped: 15,
    impactScore: 92,
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const recentSponsorships = [
    {
      id: 1,
      studentName: 'Alice Johnson',
      school: 'Lincoln High School',
      amount: 2000,
      startDate: '2024-01-01',
      status: 'active',
      progress: 75,
    },
    {
      id: 2,
      studentName: 'Bob Smith',
      school: 'Washington Academy',
      amount: 1500,
      startDate: '2023-12-15',
      status: 'active',
      progress: 50,
    },
    {
      id: 3,
      studentName: 'Carol Davis',
      school: 'Roosevelt Institute',
      amount: 3000,
      startDate: '2023-11-01',
      status: 'completed',
      progress: 100,
    },
  ];

  const recommendedStudents = [
    {
      id: 1,
      name: 'David Wilson',
      school: 'Jefferson High',
      gpa: 3.8,
      needLevel: 'High',
      amount: 2500,
      matchScore: 95,
    },
    {
      id: 2,
      name: 'Emma Brown',
      school: 'Madison College',
      gpa: 3.9,
      needLevel: 'Medium',
      amount: 2000,
      matchScore: 88,
    },
    {
      id: 3,
      name: 'Frank Miller',
      school: 'Adams University',
      gpa: 3.7,
      needLevel: 'High',
      amount: 3000,
      matchScore: 82,
    },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getNeedColor = (level: string) => {
    const colors = {
      High: 'bg-red-100 text-red-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Low: 'bg-green-100 text-green-800',
    };
    return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sponsor Dashboard</h1>
        <p className="text-gray-600">Make a difference in students' lives through education.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sponsored</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSponsored}</div>
            <p className="text-xs text-muted-foreground">
              {stats.studentsHelped} students helped
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Lifetime impact
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sponsorships</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSponsorships}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Impact Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.impactScore}%</div>
            <Progress value={stats.impactScore} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Sponsorships */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sponsorships</CardTitle>
            <CardDescription>Your ongoing and completed sponsorships</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentSponsorships.map((sponsorship) => (
              <div key={sponsorship.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Heart className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{sponsorship.studentName}</p>
                    <p className="text-sm text-gray-500">{sponsorship.school}</p>
                    <p className="text-xs text-gray-400">Started: {sponsorship.startDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={`mb-1 ${getStatusColor(sponsorship.status)}`}>
                    {sponsorship.status}
                  </Badge>
                  <p className="text-sm font-medium text-gray-900">${sponsorship.amount}</p>
                  <Progress value={sponsorship.progress} className="mt-1 w-20" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recommended Students */}
        <Card>
          <CardHeader>
            <CardTitle>Recommended Students</CardTitle>
            <CardDescription>AI-matched students based on your preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendedStudents.map((student) => (
              <div key={student.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.school}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        GPA: {student.gpa}
                      </Badge>
                      <Badge className={`text-xs ${getNeedColor(student.needLevel)}`}>
                        {student.needLevel} Need
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-1">
                    <span className="text-xs text-gray-500">Match:</span>
                    <span className="text-xs font-medium text-green-600">{student.matchScore}%</span>
                  </div>
                  <p className="text-sm font-medium text-gray-900">${student.amount}</p>
                  <Button size="sm" className="mt-1">
                    Sponsor
                  </Button>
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
          <CardDescription>Common tasks for sponsors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button className="h-20 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Browse Students</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Target className="h-6 w-6" />
              <span>My Sponsorships</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>Impact Report</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Clock className="h-6 w-6" />
              <span>Schedule Payment</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}