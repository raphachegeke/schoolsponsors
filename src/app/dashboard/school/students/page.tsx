'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Users, 
  Search, 
  Filter, 
  UserCheck, 
  AlertCircle, 
  MoreHorizontal,
  Eye,
  Mail,
  Phone,
  Calendar,
  BookOpen
} from 'lucide-react';

export default function SchoolStudents() {
  const [user, setUser] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock students data
    const mockStudents = [
      {
        id: '1',
        userId: '1',
        admissionNumber: 'STU001',
        name: 'Alice Johnson',
        email: 'alice.johnson@email.com',
        phone: '+1-555-0123',
        dateOfBirth: '2005-05-15',
        gender: 'Female',
        address: '123 Main St, New York, NY',
        isVerified: true,
        applicationStatus: 'APPROVED',
        gpa: 3.8,
        grade: '11th Grade',
        sponsor: 'Tech Corp',
        sponsorshipAmount: 2000,
        joinDate: '2023-09-01',
      },
      {
        id: '2',
        userId: '2',
        admissionNumber: 'STU002',
        name: 'Bob Smith',
        email: 'bob.smith@email.com',
        phone: '+1-555-0124',
        dateOfBirth: '2006-03-20',
        gender: 'Male',
        address: '456 Oak Ave, New York, NY',
        isVerified: false,
        applicationStatus: 'PENDING',
        gpa: 3.6,
        grade: '10th Grade',
        sponsor: null,
        sponsorshipAmount: 0,
        joinDate: '2023-09-01',
      },
      {
        id: '3',
        userId: '3',
        admissionNumber: 'STU003',
        name: 'Carol Davis',
        email: 'carol.davis@email.com',
        phone: '+1-555-0125',
        dateOfBirth: '2005-08-10',
        gender: 'Female',
        address: '789 Pine St, New York, NY',
        isVerified: true,
        applicationStatus: 'UNDER_REVIEW',
        gpa: 3.9,
        grade: '11th Grade',
        sponsor: 'Education Foundation',
        sponsorshipAmount: 2500,
        joinDate: '2022-09-01',
      },
      {
        id: '4',
        userId: '4',
        admissionNumber: 'STU004',
        name: 'David Wilson',
        email: 'david.wilson@email.com',
        phone: '+1-555-0126',
        dateOfBirth: '2007-01-05',
        gender: 'Male',
        address: '321 Elm St, New York, NY',
        isVerified: true,
        applicationStatus: 'APPROVED',
        gpa: 3.7,
        grade: '9th Grade',
        sponsor: 'Community Helpers',
        sponsorshipAmount: 1800,
        joinDate: '2023-09-01',
      },
    ];

    setStudents(mockStudents);
    setFilteredStudents(mockStudents);
  }, []);

  useEffect(() => {
    let filtered = students;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(student => {
        if (statusFilter === 'verified') return student.isVerified;
        if (statusFilter === 'unverified') return !student.isVerified;
        if (statusFilter === 'approved') return student.applicationStatus === 'APPROVED';
        if (statusFilter === 'pending') return student.applicationStatus === 'PENDING';
        return true;
      });
    }

    setFilteredStudents(filtered);
  }, [students, searchTerm, statusFilter]);

  const handleVerifyStudent = async (studentId: string) => {
    // In real app, call API to verify student
    setStudents(students.map(student => 
      student.id === studentId 
        ? { ...student, isVerified: true }
        : student
    ));
  };

  const getVerificationStatus = (student: any) => {
    if (student.isVerified) {
      return { color: 'bg-green-100 text-green-800', text: 'Verified' };
    }
    return { color: 'bg-yellow-100 text-yellow-800', text: 'Pending Verification' };
  };

  const getApplicationStatus = (status: string) => {
    const colors = {
      APPROVED: 'bg-green-100 text-green-800',
      PENDING: 'bg-yellow-100 text-yellow-800',
      UNDER_REVIEW: 'bg-blue-100 text-blue-800',
      REJECTED: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const stats = {
    total: students.length,
    verified: students.filter(s => s.isVerified).length,
    pending: students.filter(s => !s.isVerified).length,
    sponsored: students.filter(s => s.sponsor).length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Management</h1>
          <p className="text-gray-600">Manage and verify student profiles</p>
        </div>
        <Button>
          <Users className="mr-2 h-4 w-4" />
          Add Student
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              Enrolled students
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.verified}</div>
            <p className="text-xs text-muted-foreground">
              Verified profiles
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">
              Need verification
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sponsored</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.sponsored}</div>
            <p className="text-xs text-muted-foreground">
              Have sponsors
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Students</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name, admission number, or email..."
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
                <SelectItem value="all">All Students</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="unverified">Unverified</SelectItem>
                <SelectItem value="approved">Approved Applications</SelectItem>
                <SelectItem value="pending">Pending Applications</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Students List */}
      <div className="space-y-4">
        {filteredStudents.map((student) => {
          const verificationStatus = getVerificationStatus(student);
          
          return (
            <Card key={student.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                      <span className="text-lg font-semibold text-indigo-600">
                        {student.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{student.name}</h3>
                      <p className="text-sm text-gray-600">{student.admissionNumber} • {student.grade}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge className={verificationStatus.color}>
                          {verificationStatus.text}
                        </Badge>
                        <Badge className={getApplicationStatus(student.applicationStatus)}>
                          {student.applicationStatus}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">GPA: {student.gpa}</p>
                      <p className="text-sm text-gray-600">
                        {student.sponsor ? `Sponsored by ${student.sponsor}` : 'No sponsor'}
                      </p>
                      {student.sponsorshipAmount > 0 && (
                        <p className="text-sm font-medium text-green-600">
                          ${student.sponsorshipAmount.toLocaleString()}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Mail className="mr-2 h-4 w-4" />
                        Email
                      </Button>
                      {!student.isVerified && (
                        <Button 
                          size="sm" 
                          onClick={() => handleVerifyStudent(student.id)}
                        >
                          <UserCheck className="mr-2 h-4 w-4" />
                          Verify
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{student.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{student.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>Joined: {new Date(student.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Students Found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'No students match your search criteria.'
                : 'No students have been added yet.'
              }
            </p>
            <Button>
              <Users className="mr-2 h-4 w-4" />
              Add Student
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}