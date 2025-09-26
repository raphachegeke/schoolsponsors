'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { 
  Search, 
  Filter, 
  Heart, 
  Star, 
  MapPin, 
  BookOpen,
  DollarSign,
  TrendingUp,
  Users,
  Target,
  Brain,
  CheckCircle,
  Eye
} from 'lucide-react';

export default function SponsorStudents() {
  const [user, setUser] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    gpa: [0, 4],
    amount: [0, 10000],
    country: '',
    gender: '',
    needLevel: '',
    grade: '',
  });
  const [sortBy, setSortBy] = useState('matchScore');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock students data with AI matching scores
    const mockStudents = [
      {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice.johnson@email.com',
        avatar: null,
        admissionNumber: 'STU001',
        school: 'Lincoln High School',
        grade: '11th Grade',
        gpa: 3.8,
        gender: 'Female',
        country: 'USA',
        city: 'New York',
        financialNeed: 'High',
        amount: 2000,
        purpose: 'Tuition fees and educational materials',
        familyBackground: 'Single parent household, mother works as teacher',
        academicAchievements: ['Science Fair Winner', 'Debate Club President'],
        personalStatement: 'I am passionate about pursuing engineering and hope to make a difference in renewable energy sector.',
        isVerified: true,
        applicationStatus: 'APPROVED',
        matchScore: 95,
        matchReasons: [
          'High academic performance (3.8 GPA)',
          'Strong STEM background matches your preferences',
          'Verified profile',
          'Clear financial need',
        ],
        skills: ['Mathematics', 'Science', 'Programming', 'Leadership'],
        interests: ['Renewable Energy', 'Engineering', 'Technology'],
      },
      {
        id: '2',
        name: 'Bob Smith',
        email: 'bob.smith@email.com',
        avatar: null,
        admissionNumber: 'STU002',
        school: 'Washington Academy',
        grade: '10th Grade',
        gpa: 3.6,
        gender: 'Male',
        country: 'USA',
        city: 'Los Angeles',
        financialNeed: 'Medium',
        amount: 1500,
        purpose: 'Textbooks and school supplies',
        familyBackground: 'Family with 3 children, father unemployed',
        academicAchievements: ['Math Competition Participant'],
        personalStatement: 'I want to excel in mathematics and pursue a career in data science.',
        isVerified: true,
        applicationStatus: 'PENDING',
        matchScore: 88,
        matchReasons: [
          'Strong mathematics aptitude',
          'Interest in data science aligns with tech focus',
          'Good academic standing',
        ],
        skills: ['Mathematics', 'Statistics', 'Computer Science'],
        interests: ['Data Science', 'Machine Learning', 'Statistics'],
      },
      {
        id: '3',
        name: 'Carol Davis',
        email: 'carol.davis@email.com',
        avatar: null,
        admissionNumber: 'STU003',
        school: 'Roosevelt Institute',
        grade: '11th Grade',
        gpa: 3.9,
        gender: 'Female',
        country: 'USA',
        city: 'Chicago',
        financialNeed: 'High',
        amount: 2500,
        purpose: 'Tuition fees and laptop for programming courses',
        familyBackground: 'Low-income family, both parents working minimum wage',
        academicAchievements: ['National Merit Scholar', 'Programming Club President'],
        personalStatement: 'I dream of becoming a software developer and creating applications that help people.',
        isVerified: true,
        applicationStatus: 'APPROVED',
        matchScore: 92,
        matchReasons: [
          'Exceptional academic record (3.9 GPA)',
          'Programming experience and interests',
          'National recognition',
          'High financial need',
        ],
        skills: ['Programming', 'Web Development', 'Algorithms', 'Leadership'],
        interests: ['Software Development', 'Artificial Intelligence', 'Web Technologies'],
      },
      {
        id: '4',
        name: 'David Wilson',
        email: 'david.wilson@email.com',
        avatar: null,
        admissionNumber: 'STU004',
        school: 'Jefferson High School',
        grade: '9th Grade',
        gpa: 3.7,
        gender: 'Male',
        country: 'USA',
        city: 'Houston',
        financialNeed: 'Medium',
        amount: 1800,
        purpose: 'Science equipment and competition fees',
        familyBackground: 'Middle-class family, limited disposable income',
        academicAchievements: ['Science Olympiad Medalist'],
        personalStatement: 'I love conducting experiments and want to become a research scientist.',
        isVerified: false,
        applicationStatus: 'UNDER_REVIEW',
        matchScore: 78,
        matchReasons: [
          'Strong science background',
          'Research-oriented goals',
          'Good academic performance',
        ],
        skills: ['Biology', 'Chemistry', 'Research', 'Experimentation'],
        interests: ['Scientific Research', 'Biology', 'Chemistry', 'Medicine'],
      },
      {
        id: '5',
        name: 'Emma Brown',
        email: 'emma.brown@email.com',
        avatar: null,
        admissionNumber: 'STU005',
        school: 'Madison College Prep',
        grade: '12th Grade',
        gpa: 4.0,
        gender: 'Female',
        country: 'Canada',
        city: 'Toronto',
        financialNeed: 'High',
        amount: 3000,
        purpose: 'University tuition and accommodation',
        familyBackground: 'Immigrant family, parents working multiple jobs',
        academicAchievements: ['Valedictorian', 'Student Council President', 'Community Service Award'],
        personalStatement: 'I aspire to become a doctor and serve underserved communities.',
        isVerified: true,
        applicationStatus: 'APPROVED',
        matchScore: 96,
        matchReasons: [
          'Perfect academic record (4.0 GPA)',
          'Leadership experience',
          'Community-focused goals',
          'High financial need',
        ],
        skills: ['Biology', 'Chemistry', 'Leadership', 'Communication'],
        interests: ['Medicine', 'Healthcare', 'Community Service', 'Leadership'],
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
        student.school.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply filters
    filtered = filtered.filter(student => {
      if (student.gpa < filters.gpa[0] || student.gpa > filters.gpa[1]) return false;
      if (student.amount < filters.amount[0] || student.amount > filters.amount[1]) return false;
      if (filters.country && student.country !== filters.country) return false;
      if (filters.gender && student.gender !== filters.gender) return false;
      if (filters.needLevel && student.financialNeed !== filters.needLevel) return false;
      if (filters.grade && !student.grade.includes(filters.grade)) return false;
      return true;
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'matchScore':
          return b.matchScore - a.matchScore;
        case 'gpa':
          return b.gpa - a.gpa;
        case 'amount':
          return a.amount - b.amount;
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredStudents(filtered);
  }, [students, searchTerm, filters, sortBy]);

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getNeedColor = (level: string) => {
    const colors = {
      High: 'bg-red-100 text-red-800',
      Medium: 'bg-yellow-100 text-yellow-800',
      Low: 'bg-green-100 text-green-800',
    };
    return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const stats = {
    total: students.length,
    highMatch: students.filter(s => s.matchScore >= 90).length,
    verified: students.filter(s => s.isVerified).length,
    averageMatch: Math.round(students.reduce((sum, s) => sum + s.matchScore, 0) / students.length),
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Browse Students</h1>
          <p className="text-gray-600">Discover and support deserving students with AI-powered matching</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Brain className="mr-2 h-4 w-4" />
            AI Recommendations
          </Button>
          <Button>
            <Target className="mr-2 h-4 w-4" />
            My Preferences
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              Seeking sponsorship
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Matches</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.highMatch}</div>
            <p className="text-xs text-muted-foreground">
              90%+ match score
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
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
            <CardTitle className="text-sm font-medium">Avg Match Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageMatch}%</div>
            <p className="text-xs text-muted-foreground">
              AI matching accuracy
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filter Students</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by name, school, or admission number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">GPA Range</label>
              <div className="px-3">
                <Slider
                  value={filters.gpa}
                  onValueChange={(value) => setFilters({...filters, gpa: value})}
                  max={4}
                  min={0}
                  step={0.1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{filters.gpa[0]}</span>
                  <span>{filters.gpa[1]}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Amount Range</label>
              <div className="px-3">
                <Slider
                  value={filters.amount}
                  onValueChange={(value) => setFilters({...filters, amount: value})}
                  max={10000}
                  min={0}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>${filters.amount[0]}</span>
                  <span>${filters.amount[1]}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Country</label>
              <Select onValueChange={(value) => setFilters({...filters, country: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All countries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All countries</SelectItem>
                  <SelectItem value="USA">USA</SelectItem>
                  <SelectItem value="Canada">Canada</SelectItem>
                  <SelectItem value="UK">UK</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Gender</label>
              <Select onValueChange={(value) => setFilters({...filters, gender: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All genders" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All genders</SelectItem>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Need Level</label>
              <Select onValueChange={(value) => setFilters({...filters, needLevel: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="All levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All levels</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Sort By</label>
              <Select onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Match score" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="matchScore">Match Score</SelectItem>
                  <SelectItem value="gpa">GPA</SelectItem>
                  <SelectItem value="amount">Amount</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-lg font-semibold text-indigo-600">
                      {student.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">{student.name}</CardTitle>
                    <CardDescription>{student.admissionNumber}</CardDescription>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getMatchScoreColor(student.matchScore)}`}>
                  {student.matchScore}% Match
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Quick Info */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">School</span>
                  <span className="font-medium">{student.school}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Grade</span>
                  <span className="font-medium">{student.grade}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">GPA</span>
                  <span className="font-medium">{student.gpa}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Amount</span>
                  <span className="font-medium text-green-600">${student.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                <Badge className={getNeedColor(student.financialNeed)}>
                  {student.financialNeed} Need
                </Badge>
                {student.isVerified && (
                  <Badge variant="default">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
                <Badge variant="outline">
                  {student.country}
                </Badge>
              </div>

              {/* Skills */}
              <div>
                <p className="text-sm font-medium mb-2">Skills & Interests</p>
                <div className="flex flex-wrap gap-1">
                  {student.skills.slice(0, 3).map((skill: string, index: number) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {student.skills.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{student.skills.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Match Reasons */}
              <div>
                <p className="text-sm font-medium mb-2">Why this match?</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  {student.matchReasons.slice(0, 2).map((reason: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <Star className="w-3 h-3 text-yellow-500 mr-1 mt-0.5 flex-shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => setSelectedStudent(student)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Profile
                </Button>
                <Button size="sm" variant="outline">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedStudent.name}</CardTitle>
                  <CardDescription>{selectedStudent.admissionNumber}</CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedStudent(null)}
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Match Score */}
              <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-bold ${getMatchScoreColor(selectedStudent.matchScore)}`}>
                  {selectedStudent.matchScore}% Match
                </div>
                <p className="text-sm text-gray-600 mt-2">AI-powered compatibility score</p>
              </div>

              {/* Student Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Personal Information</h4>
                  <div className="space-y-1 text-sm">
                    <div><span className="font-medium">Email:</span> {selectedStudent.email}</div>
                    <div><span className="font-medium">School:</span> {selectedStudent.school}</div>
                    <div><span className="font-medium">Grade:</span> {selectedStudent.grade}</div>
                    <div><span className="font-medium">GPA:</span> {selectedStudent.gpa}</div>
                    <div><span className="font-medium">Location:</span> {selectedStudent.city}, {selectedStudent.country}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Sponsorship Details</h4>
                  <div className="space-y-1 text-sm">
                    <div><span className="font-medium">Amount:</span> ${selectedStudent.amount.toLocaleString()}</div>
                    <div><span className="font-medium">Purpose:</span> {selectedStudent.purpose}</div>
                    <div><span className="font-medium">Need Level:</span> {selectedStudent.financialNeed}</div>
                    <div><span className="font-medium">Status:</span> {selectedStudent.applicationStatus}</div>
                    <div><span className="font-medium">Verified:</span> {selectedStudent.isVerified ? 'Yes' : 'No'}</div>
                  </div>
                </div>
              </div>

              {/* Academic Information */}
              <div>
                <h4 className="font-semibold mb-2">Academic Profile</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-medium text-sm mb-1">Achievements</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedStudent.academicAchievements.map((achievement: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-sm mb-1">Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedStudent.skills.map((skill: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Statement */}
              <div>
                <h4 className="font-semibold mb-2">Personal Statement</h4>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  {selectedStudent.personalStatement}
                </p>
              </div>

              {/* Match Analysis */}
              <div>
                <h4 className="font-semibold mb-2">AI Match Analysis</h4>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <ul className="space-y-2">
                    {selectedStudent.matchReasons.map((reason: string, index: number) => (
                      <li key={index} className="flex items-start text-sm">
                        <Brain className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setSelectedStudent(null)}>
                  Close
                </Button>
                <Button>
                  <Heart className="mr-2 h-4 w-4" />
                  Sponsor Student
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Students Found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or search criteria to find more students.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}