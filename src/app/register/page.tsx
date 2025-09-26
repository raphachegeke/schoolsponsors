'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic user info
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    role: '',
    
    // Student specific
    admissionNumber: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    country: '',
    financialNeed: '',
    familyBackground: '',
    personalStatement: '',
    schoolId: '',
    
    // School specific
    schoolName: '',
    schoolAddress: '',
    schoolCity: '',
    schoolCountry: '',
    schoolPhone: '',
    schoolEmail: '',
    website: '',
    description: '',
    type: '',
    accreditation: '',
    established: '',
    
    // Sponsor specific
    organizationName: '',
    organizationType: '',
    budget: '',
    paymentMethod: '',
    
    // Parent specific
    occupation: '',
    income: '',
    relationship: '',
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      const payload = {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        role: formData.role,
        phone: formData.phone,
      };

      // Add role-specific data
      if (formData.role === 'STUDENT') {
        Object.assign(payload, {
          admissionNumber: formData.admissionNumber,
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          address: formData.address,
          city: formData.city,
          country: formData.country,
          financialNeed: formData.financialNeed,
          familyBackground: formData.familyBackground,
          personalStatement: formData.personalStatement,
          schoolId: formData.schoolId,
        });
      } else if (formData.role === 'SCHOOL') {
        Object.assign(payload, {
          name: formData.schoolName,
          address: formData.schoolAddress,
          city: formData.schoolCity,
          country: formData.schoolCountry,
          phone: formData.schoolPhone,
          email: formData.schoolEmail,
          website: formData.website,
          description: formData.description,
          type: formData.type,
          accreditation: formData.accreditation,
          established: formData.established,
        });
      } else if (formData.role === 'SPONSOR') {
        Object.assign(payload, {
          organizationName: formData.organizationName,
          organizationType: formData.organizationType,
          budget: parseFloat(formData.budget) || 0,
          paymentMethod: formData.paymentMethod,
        });
      } else if (formData.role === 'PARENT') {
        Object.assign(payload, {
          occupation: formData.occupation,
          income: formData.income,
          relationship: formData.relationship,
        });
      }

      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        toast({
          title: 'Registration successful',
          description: 'Your account has been created successfully!',
        });

        // Redirect based on user role
        const redirectMap = {
          STUDENT: '/dashboard/student',
          SCHOOL: '/dashboard/school',
          SPONSOR: '/dashboard/sponsor',
          PARENT: '/dashboard/parent',
          ADMIN: '/dashboard/admin',
        };

        router.push(redirectMap[data.user.role] || '/dashboard');
      } else {
        setError(data.error || 'Registration failed');
        toast({
          title: 'Registration failed',
          description: data.error || 'Failed to create account',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError('An error occurred during registration');
      toast({
        title: 'Error',
        description: 'An error occurred during registration',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && !formData.role) {
      setError('Please select a role');
      return;
    }
    setError('');
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
              Sign in
            </Link>
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Register</CardTitle>
            <CardDescription>
              Step {step} of 3 - Create your account
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Step 1: Basic Information */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">I am a *</Label>
                    <Select onValueChange={(value) => handleSelectChange('role', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="STUDENT">Student</SelectItem>
                        <SelectItem value="SCHOOL">School</SelectItem>
                        <SelectItem value="SPONSOR">Sponsor</SelectItem>
                        <SelectItem value="PARENT">Parent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Role-specific Information */}
              {step === 2 && (
                <div className="space-y-4">
                  {formData.role === 'STUDENT' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="admissionNumber">Admission Number *</Label>
                        <Input
                          id="admissionNumber"
                          name="admissionNumber"
                          type="text"
                          required
                          value={formData.admissionNumber}
                          onChange={handleChange}
                          placeholder="Enter admission number"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                        <Input
                          id="dateOfBirth"
                          name="dateOfBirth"
                          type="date"
                          required
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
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

                      <div className="space-y-2">
                        <Label htmlFor="address">Address *</Label>
                        <Input
                          id="address"
                          name="address"
                          type="text"
                          required
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Enter your address"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          type="text"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter your city"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Input
                          id="country"
                          name="country"
                          type="text"
                          required
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="Enter your country"
                        />
                      </div>
                    </>
                  )}

                  {formData.role === 'SCHOOL' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="schoolName">School Name *</Label>
                        <Input
                          id="schoolName"
                          name="schoolName"
                          type="text"
                          required
                          value={formData.schoolName}
                          onChange={handleChange}
                          placeholder="Enter school name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="schoolAddress">Address *</Label>
                        <Input
                          id="schoolAddress"
                          name="schoolAddress"
                          type="text"
                          required
                          value={formData.schoolAddress}
                          onChange={handleChange}
                          placeholder="Enter school address"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="schoolPhone">Phone *</Label>
                        <Input
                          id="schoolPhone"
                          name="schoolPhone"
                          type="tel"
                          required
                          value={formData.schoolPhone}
                          onChange={handleChange}
                          placeholder="Enter school phone"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="schoolEmail">School Email *</Label>
                        <Input
                          id="schoolEmail"
                          name="schoolEmail"
                          type="email"
                          required
                          value={formData.schoolEmail}
                          onChange={handleChange}
                          placeholder="Enter school email"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="type">School Type *</Label>
                        <Select onValueChange={(value) => handleSelectChange('type', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select school type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Public">Public</SelectItem>
                            <SelectItem value="Private">Private</SelectItem>
                            <SelectItem value="International">International</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {formData.role === 'SPONSOR' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="organizationName">Organization Name</Label>
                        <Input
                          id="organizationName"
                          name="organizationName"
                          type="text"
                          value={formData.organizationName}
                          onChange={handleChange}
                          placeholder="Enter organization name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="organizationType">Organization Type</Label>
                        <Select onValueChange={(value) => handleSelectChange('organizationType', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select organization type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Individual">Individual</SelectItem>
                            <SelectItem value="Company">Company</SelectItem>
                            <SelectItem value="NGO">NGO</SelectItem>
                            <SelectItem value="Foundation">Foundation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="budget">Budget (USD)</Label>
                        <Input
                          id="budget"
                          name="budget"
                          type="number"
                          value={formData.budget}
                          onChange={handleChange}
                          placeholder="Enter your budget"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="paymentMethod">Preferred Payment Method</Label>
                        <Select onValueChange={(value) => handleSelectChange('paymentMethod', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select payment method" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="PayPal">PayPal</SelectItem>
                            <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                            <SelectItem value="M-Pesa">M-Pesa</SelectItem>
                            <SelectItem value="Credit Card">Credit Card</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}

                  {formData.role === 'PARENT' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="relationship">Relationship to Student *</Label>
                        <Select onValueChange={(value) => handleSelectChange('relationship', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select relationship" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Father">Father</SelectItem>
                            <SelectItem value="Mother">Mother</SelectItem>
                            <SelectItem value="Guardian">Guardian</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="occupation">Occupation</Label>
                        <Input
                          id="occupation"
                          name="occupation"
                          type="text"
                          value={formData.occupation}
                          onChange={handleChange}
                          placeholder="Enter your occupation"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="income">Income Range</Label>
                        <Select onValueChange={(value) => handleSelectChange('income', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select income range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0-25000">$0 - $25,000</SelectItem>
                            <SelectItem value="25000-50000">$25,000 - $50,000</SelectItem>
                            <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                            <SelectItem value="100000+">$100,000+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Step 3: Password */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex justify-between">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={prevStep}>
                  Previous
                </Button>
              )}

              {step < 3 ? (
                <Button type="button" onClick={nextStep} className="ml-auto">
                  Next
                </Button>
              ) : (
                <Button type="submit" className="ml-auto" disabled={isLoading}>
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              )}
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}