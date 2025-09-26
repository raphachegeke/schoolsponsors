'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Edit,
  Save,
  X
} from 'lucide-react';

export default function StudentProfile() {
  const [user, setUser] = useState<any>(null);
  const [student, setStudent] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    admissionNumber: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    country: '',
    academicPerformance: '',
    financialNeed: '',
    familyBackground: '',
    personalStatement: '',
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // Mock student data - in real app, fetch from API
      setStudent({
        id: '1',
        userId: parsedUser.id,
        admissionNumber: 'STU001',
        dateOfBirth: '2005-05-15',
        gender: 'Female',
        address: '123 Main St',
        city: 'New York',
        country: 'USA',
        academicPerformance: JSON.stringify({
          gpa: 3.8,
          subjects: {
            Math: 'A',
            Science: 'A',
            English: 'B+',
            History: 'A-',
          },
          achievements: ['Science Fair Winner', 'Debate Club President'],
        }),
        financialNeed: 'Require financial assistance for tuition and books',
        familyBackground: 'Single parent household, mother works as teacher',
        personalStatement: 'I am passionate about pursuing engineering and hope to make a difference in renewable energy sector.',
        isVerified: true,
        applicationStatus: 'APPROVED',
      });

      // Set form data
      setFormData({
        name: parsedUser.name,
        email: parsedUser.email,
        phone: parsedUser.phone || '',
        admissionNumber: 'STU001',
        dateOfBirth: '2005-05-15',
        gender: 'Female',
        address: '123 Main St',
        city: 'New York',
        country: 'USA',
        academicPerformance: JSON.stringify({
          gpa: 3.8,
          subjects: {
            Math: 'A',
            Science: 'A',
            English: 'B+',
            History: 'A-',
          },
          achievements: ['Science Fair Winner', 'Debate Club President'],
        }),
        financialNeed: 'Require financial assistance for tuition and books',
        familyBackground: 'Single parent household, mother works as teacher',
        personalStatement: 'I am passionate about pursuing engineering and hope to make a difference in renewable energy sector.',
      });
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async () => {
    try {
      // In real app, update via API
      setUser({
        ...user,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });
      
      localStorage.setItem('user', JSON.stringify({
        ...user,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      }));

      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const parseAcademicPerformance = (performance: string) => {
    try {
      return JSON.parse(performance);
    } catch {
      return {};
    }
  };

  if (!user || !student) {
    return <div>Loading...</div>;
  }

  const academicData = parseAcademicPerformance(student.academicPerformance);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Profile</h1>
          <p className="text-gray-600">Manage your personal and academic information</p>
        </div>
        <Button
          onClick={() => setIsEditing(!isEditing)}
          variant={isEditing ? 'outline' : 'default'}
        >
          {isEditing ? (
            <>
              <X className="mr-2 h-4 w-4" />
              Cancel
            </>
          ) : (
            <>
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      {/* Profile Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-lg">{user.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold">{user.name}</h2>
              <p className="text-gray-600">{student.admissionNumber}</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge 
                  variant={student.isVerified ? 'default' : 'secondary'}
                  className={student.isVerified ? 'bg-green-100 text-green-800' : ''}
                >
                  {student.isVerified ? 'Verified' : 'Pending Verification'}
                </Badge>
                <Badge 
                  variant="outline"
                  className={student.applicationStatus === 'APPROVED' ? 'bg-green-100 text-green-800' : ''}
                >
                  {student.applicationStatus}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Your basic personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admissionNumber">Admission Number</Label>
                  <Input
                    id="admissionNumber"
                    name="admissionNumber"
                    value={formData.admissionNumber}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select onValueChange={(value) => handleSelectChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{user.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{user.phone}</span>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Admission: {student.admissionNumber}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">DOB: {new Date(student.dateOfBirth).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Gender: {student.gender}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>Your address and location details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{student.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{student.city}, {student.country}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Academic Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Academic Performance</CardTitle>
            <CardDescription>Your academic achievements and grades</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="academicPerformance">Academic Performance (JSON)</Label>
                  <Textarea
                    id="academicPerformance"
                    name="academicPerformance"
                    value={formData.academicPerformance}
                    onChange={handleInputChange}
                    rows={6}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {academicData.gpa && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">GPA</span>
                    <Badge variant="outline">{academicData.gpa}</Badge>
                  </div>
                )}
                {academicData.subjects && (
                  <div>
                    <span className="text-sm font-medium">Subjects</span>
                    <div className="mt-2 space-y-1">
                      {Object.entries(academicData.subjects).map(([subject, grade]) => (
                        <div key={subject} className="flex justify-between text-sm">
                          <span>{subject}</span>
                          <Badge variant="outline">{grade}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {academicData.achievements && (
                  <div>
                    <span className="text-sm font-medium">Achievements</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {academicData.achievements.map((achievement: string, index: number) => (
                        <Badge key={index} variant="secondary">
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Financial Information */}
        <Card>
          <CardHeader>
            <CardTitle>Financial Information</CardTitle>
            <CardDescription>Financial need and family background</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="financialNeed">Financial Need</Label>
                  <Textarea
                    id="financialNeed"
                    name="financialNeed"
                    value={formData.financialNeed}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="familyBackground">Family Background</Label>
                  <Textarea
                    id="familyBackground"
                    name="familyBackground"
                    value={formData.familyBackground}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="personalStatement">Personal Statement</Label>
                  <Textarea
                    id="personalStatement"
                    name="personalStatement"
                    value={formData.personalStatement}
                    onChange={handleInputChange}
                    rows={4}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium">Financial Need</span>
                  <p className="text-sm text-gray-600 mt-1">{student.financialNeed}</p>
                </div>
                <div>
                  <span className="text-sm font-medium">Family Background</span>
                  <p className="text-sm text-gray-600 mt-1">{student.familyBackground}</p>
                </div>
                <div>
                  <span className="text-sm font-medium">Personal Statement</span>
                  <p className="text-sm text-gray-600 mt-1">{student.personalStatement}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Save Button */}
      {isEditing && (
        <div className="flex justify-end">
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      )}
    </div>
  );
}