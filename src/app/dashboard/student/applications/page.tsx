'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Plus, 
  Eye, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  DollarSign,
  Calendar,
  User
} from 'lucide-react';

export default function StudentApplications() {
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [showNewApplication, setShowNewApplication] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock applications data
    setApplications([
      {
        id: '1',
        studentId: '1',
        schoolId: '1',
        status: 'APPROVED',
        submittedAt: '2024-01-10',
        reviewedAt: '2024-01-12',
        reviewedBy: 'Admin User',
        comments: 'Excellent candidate with strong academic record',
        amount: 2000,
        sponsor: 'Tech Corp',
        startDate: '2024-01-15',
        endDate: '2024-12-15',
      },
      {
        id: '2',
        studentId: '1',
        schoolId: '1',
        status: 'PENDING',
        submittedAt: '2024-01-08',
        reviewedAt: null,
        reviewedBy: null,
        comments: null,
        amount: 1500,
        sponsor: null,
        startDate: null,
        endDate: null,
      },
    ]);
  }, []);

  const getStatusColor = (status: string) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      UNDER_REVIEW: 'bg-blue-100 text-blue-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'PENDING':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'REJECTED':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'UNDER_REVIEW':
        return <Eye className="h-4 w-4 text-blue-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleNewApplication = () => {
    setShowNewApplication(true);
  };

  const handleSubmitApplication = async () => {
    // In real app, submit to API
    const newApplication = {
      id: (applications.length + 1).toString(),
      studentId: '1',
      schoolId: '1',
      status: 'PENDING',
      submittedAt: new Date().toISOString().split('T')[0],
      reviewedAt: null,
      reviewedBy: null,
      comments: null,
      amount: 0,
      sponsor: null,
      startDate: null,
      endDate: null,
    };

    setApplications([newApplication, ...applications]);
    setShowNewApplication(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sponsorship Applications</h1>
          <p className="text-gray-600">Manage your sponsorship applications and track their status</p>
        </div>
        <Button onClick={handleNewApplication}>
          <Plus className="mr-2 h-4 w-4" />
          New Application
        </Button>
      </div>

      {/* Application Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{applications.length}</div>
            <p className="text-xs text-muted-foreground">
              Submitted applications
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {applications.filter(app => app.status === 'APPROVED').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Successfully approved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {applications.filter(app => app.status === 'PENDING').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Under review
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Funding</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${applications.reduce((sum, app) => sum + (app.amount || 0), 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Approved funding
            </p>
          </CardContent>
        </Card>
      </div>

      {/* New Application Form */}
      {showNewApplication && (
        <Card>
          <CardHeader>
            <CardTitle>New Sponsorship Application</CardTitle>
            <CardDescription>Submit a new application for educational sponsorship</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Amount Requested</label>
                <input
                  type="number"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter amount"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Duration</label>
                <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md">
                  <option>6 months</option>
                  <option>1 year</option>
                  <option>2 years</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Purpose of Sponsorship</label>
              <textarea
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                rows={3}
                placeholder="Explain how the sponsorship will help your education"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Additional Information</label>
              <textarea
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                rows={3}
                placeholder="Any additional information that might support your application"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowNewApplication(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitApplication}>
                Submit Application
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Applications List */}
      <div className="space-y-4">
        {applications.map((application) => (
          <Card key={application.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(application.status)}
                  <CardTitle className="text-lg">Application #{application.id}</CardTitle>
                  <Badge className={getStatusColor(application.status)}>
                    {application.status}
                  </Badge>
                </div>
                <div className="text-sm text-gray-500">
                  Submitted: {new Date(application.submittedAt).toLocaleDateString()}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">Amount</span>
                  </div>
                  <p className="text-lg font-semibold">
                    {application.amount > 0 ? `$${application.amount.toLocaleString()}` : 'Pending'}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">Sponsor</span>
                  </div>
                  <p className="text-sm">
                    {application.sponsor || 'Not assigned'}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">Duration</span>
                  </div>
                  <p className="text-sm">
                    {application.startDate && application.endDate 
                      ? `${new Date(application.startDate).toLocaleDateString()} - ${new Date(application.endDate).toLocaleDateString()}`
                      : 'Not determined'
                    }
                  </p>
                </div>
              </div>

              {application.comments && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-1">Comments:</p>
                  <p className="text-sm text-gray-600">{application.comments}</p>
                  {application.reviewedBy && (
                    <p className="text-xs text-gray-500 mt-1">
                      Reviewed by {application.reviewedBy} on {new Date(application.reviewedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4 flex justify-end space-x-2">
                <Button variant="outline" size="sm">
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </Button>
                {application.status === 'PENDING' && (
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {applications.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Yet</h3>
            <p className="text-gray-600 mb-4">
              You haven't submitted any sponsorship applications yet.
            </p>
            <Button onClick={handleNewApplication}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Application
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}