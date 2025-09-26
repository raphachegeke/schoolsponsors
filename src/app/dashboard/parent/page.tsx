'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  TrendingUp, 
  BookOpen, 
  MessageSquare, 
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  Target
} from 'lucide-react';

export default function ParentDashboard() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalChildren: 2,
    activeSponsorships: 2,
    totalAidReceived: 7500,
    averageGPA: 3.7,
    upcomingEvents: 3,
    unreadMessages: 5,
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const children = [
    {
      id: 1,
      name: 'Sarah Johnson',
      school: 'Lincoln High School',
      grade: '11th Grade',
      gpa: 3.8,
      sponsorshipStatus: 'Active',
      sponsorshipAmount: 2000,
      progress: 85,
      lastUpdate: '2 days ago',
    },
    {
      id: 2,
      name: 'Michael Johnson',
      school: 'Washington Middle School',
      grade: '8th Grade',
      gpa: 3.6,
      sponsorshipStatus: 'Active',
      sponsorshipAmount: 1500,
      progress: 70,
      lastUpdate: '1 week ago',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      childName: 'Sarah',
      type: 'academic',
      title: 'Excellent Progress Report',
      description: 'Sarah achieved straight A\'s this semester',
      timestamp: '2 days ago',
      icon: '🎓',
    },
    {
      id: 2,
      childName: 'Michael',
      type: 'sponsorship',
      title: 'Sponsorship Renewed',
      description: 'Michael\'s sponsorship has been renewed for next year',
      timestamp: '1 week ago',
      icon: '💰',
    },
    {
      id: 3,
      childName: 'Sarah',
      type: 'event',
      title: 'Science Fair Winner',
      description: 'Sarah won first place in the school science fair',
      timestamp: '2 weeks ago',
      icon: '🏆',
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Parent-Teacher Conference',
      date: '2024-01-15',
      time: '2:00 PM',
      child: 'Sarah',
      type: 'academic',
    },
    {
      id: 2,
      title: 'School Play Performance',
      date: '2024-01-20',
      time: '6:00 PM',
      child: 'Michael',
      type: 'event',
    },
    {
      id: 3,
      title: 'Sponsorship Meeting',
      date: '2024-01-25',
      time: '3:00 PM',
      child: 'Both',
      type: 'sponsorship',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      Active: 'bg-green-100 text-green-800',
      Pending: 'bg-yellow-100 text-yellow-800',
      Completed: 'bg-blue-100 text-blue-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Parent Dashboard</h1>
        <p className="text-gray-600">Stay updated on your children\'s educational journey.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Children</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalChildren}</div>
            <p className="text-xs text-muted-foreground">
              Under your care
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
            <CardTitle className="text-sm font-medium">Total Aid Received</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalAidReceived.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total educational support
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average GPA</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageGPA}</div>
            <Progress value={(stats.averageGPA / 4.0) * 100} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Children Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Children Overview</CardTitle>
            <CardDescription>Your children\'s academic progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {children.map((child) => (
              <div key={child.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <Users className="h-5 w-5 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{child.name}</p>
                    <p className="text-sm text-gray-500">{child.school} - {child.grade}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        GPA: {child.gpa}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(child.sponsorshipStatus)}`}>
                        {child.sponsorshipStatus}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">${child.sponsorshipAmount}</p>
                  <Progress value={child.progress} className="mt-1 w-20" />
                  <p className="text-xs text-gray-400 mt-1">{child.lastUpdate}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest updates from your children</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg border">
                <div className="flex-shrink-0 text-2xl">
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.childName}: {activity.title}
                  </p>
                  <p className="text-sm text-gray-500">{activity.description}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
          <CardDescription>Important dates and meetings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{event.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {event.type}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>📅 {event.date}</p>
                  <p>🕐 {event.time}</p>
                  <p>👤 {event.child}</p>
                </div>
                <Button size="sm" className="mt-3 w-full">
                  Add to Calendar
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks for parents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button className="h-20 flex-col space-y-2">
              <BookOpen className="h-6 w-6" />
              <span>View Progress</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <MessageSquare className="h-6 w-6" />
              <span>Messages</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Clock className="h-6 w-6" />
              <span>Upcoming Events</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2">
              <Target className="h-6 w-6" />
              <span>Sponsorship Info</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}