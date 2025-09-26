'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  FileText, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Clock,
  Eye,
  User,
  DollarSign,
  Calendar,
  MessageSquare
} from 'lucide-react';

export default function SchoolApplications() {
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewAction, setReviewAction] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock applications data
    const mockApplications = [
      {
        id: '1',
        studentId: '1',
        studentName: 'Alice Johnson',
        admissionNumber: 'STU001',
        email: 'alice.johnson@email.com',
        grade: '11th Grade',
        gpa: 3.8,
        status: 'PENDING',
        submittedAt: '2024-01-10',
        reviewedAt: null,
        reviewedBy: null,
        comments: null,
        amount: 2000,
        purpose: 'Tuition fees and educational materials',
        familyBackground: 'Single parent household, mother works as teacher',
        academicAchievements: ['Science Fair Winner', 'Debate Club President'],
        personalStatement: 'I am passionate about pursuing engineering and hope to make a difference in renewable energy sector.',
      },
      {
        id: '2',
        studentId: '2',
        studentName: 'Bob Smith',
        admissionNumber: 'STU002',
        email: 'bob.smith@email.com',
        grade: '10th Grade',
        gpa: 3.6,
        status: 'UNDER_REVIEW',
        submittedAt: '2024-01-08',
        reviewedAt: '2024-01-09',
        reviewedBy: 'Admin User',
        comments: 'Good candidate, need more financial documentation',
        amount: 1500,
        purpose: 'Textbooks and school supplies',
        familyBackground: 'Family with 3 children, father unemployed',
        academicAchievements: ['Math Competition Participant'],
        personalStatement: 'I want to excel in mathematics and pursue a career in data science.',
      },
      {
        id: '3',
        studentId: '3',
        studentName: 'Carol Davis',
        admissionNumber: 'STU003',
        email: 'carol.davis@email.com',
        grade: '11th Grade',
        gpa: 3.9,
        status: 'APPROVED',
        submittedAt: '2024-01-05',
        reviewedAt: '2024-01-07',
        reviewedBy: 'Admin User',
        comments: 'Excellent academic record and clear financial need',
        amount: 2500,
        purpose: 'Tuition fees and laptop for programming courses',
        familyBackground: 'Low-income family, both parents working minimum wage',
        academicAchievements: ['National Merit Scholar', 'Programming Club President'],
        personalStatement: 'I dream of becoming a software developer and creating applications that help people.',
      },
      {
        id: '4',
        studentId: '4',
        studentName: 'David Wilson',
        admissionNumber: 'STU004',
        email: 'david.wilson@email.com',
        grade: '9th Grade',
        gpa: 3.7,
        status: 'REJECTED',
        submittedAt: '2024-01-03',
        reviewedAt: '2024-01-04',
        reviewedBy: 'Admin User',
        comments: 'Application incomplete, missing required documents',
        amount: 1800,
        purpose: 'Sports equipment and tournament fees',
        familyBackground: 'Middle-class family',
        academicAchievements: ['Basketball Team Member'],
        personalStatement: 'I love sports and want to pursue athletic scholarships.',
      },
    ];

    setApplications(mockApplications);
    setFilteredApplications(mockApplications);
  }, []);

  useEffect(() => {
    let filtered = applications;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(app =>
        app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(app => app.status === statusFilter);
    }

    setFilteredApplications(filtered);
  }, [applications, searchTerm, statusFilter]);

  const handleReviewAction = async (applicationId: string, action: string) => {
    if (!reviewComment && action !== 'PENDING') {
      alert('Please provide a comment for your decision.');
      return;
    }

    // In real app, call API to update application
    setApplications(applications.map(app => 
      app.id === applicationId 
        ? { 
            ...app, 
            status: action,
            reviewedAt: new Date().toISOString(),
            reviewedBy: user?.name || 'Admin',
            comments: reviewComment || app.comments
          }
        : app
    ));

    setSelectedApplication(null);
    setReviewComment('');
    setReviewAction('');
  };

  const getStatusColor = (status: string) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      UNDER_REVIEW: 'bg-blue-100 text-blue-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'REJECTED':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'UNDER_REVIEW':
        return <Clock className="h-4 w-4 text-blue-500" />;
      default:
        return <FileText className="h-4 w-4 text-yellow-500" />;
    }
  };

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'PENDING').length,
    underReview: applications.filter(a => a.status === 'UNDER_REVIEW').length,
    approved: applications.filter(a => a.status === 'APPROVED').length,
    rejected: applications.filter(a => a.status === 'REJECTED').length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Application Management</h1>
          <p className="text-gray-600">Review and manage student sponsorship applications</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Under Review</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.underReview}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.approved}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.rejected}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by student name, admission number, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Applications</SelectItem>
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="UNDER_REVIEW">Under Review</SelectItem>
                <SelectItem value="APPROVED">Approved</SelectItem>
                <SelectItem value="REJECTED">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <Card key={application.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{application.studentName}</h3>
                    <p className="text-sm text-gray-600">{application.admissionNumber} • {application.grade}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(application.status)}
                      <Badge className={getStatusColor(application.status)}>
                        {application.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">GPA: {application.gpa}</p>
                    <p className="text-sm text-gray-600">
                      Amount: ${application.amount.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      Submitted: {new Date(application.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedApplication(application)}
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Review
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Contact
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600">
                  <strong>Purpose:</strong> {application.purpose}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Application Detail Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Application Review - {selectedApplication.studentName}</CardTitle>
                  <CardDescription>{selectedApplication.admissionNumber}</CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedApplication(null)}
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Student Information */}
              <div>
                <h4 className="font-semibold mb-3">Student Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Name:</span> {selectedApplication.studentName}
                  </div>
                  <div>
                    <span className="font-medium">Email:</span> {selectedApplication.email}
                  </div>
                  <div>
                    <span className="font-medium">Grade:</span> {selectedApplication.grade}
                  </div>
                  <div>
                    <span className="font-medium">GPA:</span> {selectedApplication.gpa}
                  </div>
                </div>
              </div>

              {/* Application Details */}
              <div>
                <h4 className="font-semibold mb-3">Application Details</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium">Requested Amount:</span> ${selectedApplication.amount.toLocaleString()}
                  </div>
                  <div>
                    <span className="font-medium">Purpose:</span> {selectedApplication.purpose}
                  </div>
                  <div>
                    <span className="font-medium">Family Background:</span> {selectedApplication.familyBackground}
                  </div>
                  <div>
                    <span className="font-medium">Academic Achievements:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedApplication.academicAchievements.map((achievement: string, index: number) => (
                        <Badge key={index} variant="secondary">{achievement}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Personal Statement:</span>
                    <p className="mt-1 text-gray-600">{selectedApplication.personalStatement}</p>
                  </div>
                </div>
              </div>

              {/* Review Section */}
              {selectedApplication.status !== 'APPROVED' && selectedApplication.status !== 'REJECTED' && (
                <div>
                  <h4 className="font-semibold mb-3">Review Application</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Decision</label>
                      <Select onValueChange={setReviewAction}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select action" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="APPROVED">Approve</SelectItem>
                          <SelectItem value="REJECTED">Reject</SelectItem>
                          <SelectItem value="UNDER_REVIEW">Mark for Review</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Comments</label>
                      <Textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Provide comments for your decision..."
                        rows={4}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setSelectedApplication(null)}>
                        Cancel
                      </Button>
                      <Button 
                        onClick={() => handleReviewAction(selectedApplication.id, reviewAction)}
                        disabled={!reviewAction}
                      >
                        Submit Decision
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Previous Review */}
              {selectedApplication.reviewedAt && (
                <div>
                  <h4 className="font-semibold mb-3">Previous Review</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Reviewed by:</strong> {selectedApplication.reviewedBy}
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Date:</strong> {new Date(selectedApplication.reviewedAt).toLocaleDateString()}
                    </p>
                    {selectedApplication.comments && (
                      <p className="text-sm text-gray-600">
                        <strong>Comments:</strong> {selectedApplication.comments}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {filteredApplications.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Applications Found</h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all' 
                ? 'No applications match your search criteria.'
                : 'No applications have been submitted yet.'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}