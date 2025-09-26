'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  Users,
  Target,
  Heart,
  MoreHorizontal,
  Eye,
  MessageSquare,
  CreditCard
} from 'lucide-react';

export default function SponsorSponsorships() {
  const [user, setUser] = useState<any>(null);
  const [sponsorships, setSponsorships] = useState<any[]>([]);
  const [selectedSponsorship, setSelectedSponsorship] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock sponsorships data
    const mockSponsorships = [
      {
        id: '1',
        studentId: '1',
        studentName: 'Alice Johnson',
        studentAvatar: null,
        school: 'Lincoln High School',
        grade: '11th Grade',
        amountPledged: 2000,
        amountDisbursed: 1500,
        startDate: '2024-01-15',
        endDate: '2024-12-15',
        status: 'ACTIVE',
        progress: 75,
        lastPayment: '2024-03-15',
        nextPayment: '2024-04-15',
        paymentSchedule: [
          { date: '2024-01-15', amount: 500, status: 'completed' },
          { date: '2024-02-15', amount: 500, status: 'completed' },
          { date: '2024-03-15', amount: 500, status: 'completed' },
          { date: '2024-04-15', amount: 500, status: 'pending' },
        ],
        studentProgress: {
          gpa: 3.8,
          attendance: '95%',
          achievements: ['Science Fair Winner', 'Improved Math Grade'],
          notes: 'Alice is performing excellently in her studies. She recently won the school science fair.',
        },
        messages: [
          { id: '1', sender: 'Alice Johnson', message: 'Thank you so much for your support!', timestamp: '2024-01-20', unread: false },
          { id: '2', sender: 'School Admin', message: 'Progress report attached for your review.', timestamp: '2024-03-10', unread: true },
        ],
      },
      {
        id: '2',
        studentId: '3',
        studentName: 'Carol Davis',
        studentAvatar: null,
        school: 'Roosevelt Institute',
        grade: '11th Grade',
        amountPledged: 2500,
        amountDisbursed: 1250,
        startDate: '2024-02-01',
        endDate: '2024-12-01',
        status: 'ACTIVE',
        progress: 50,
        lastPayment: '2024-03-01',
        nextPayment: '2024-04-01',
        paymentSchedule: [
          { date: '2024-02-01', amount: 625, status: 'completed' },
          { date: '2024-03-01', amount: 625, status: 'completed' },
          { date: '2024-04-01', amount: 625, status: 'pending' },
          { date: '2024-05-01', amount: 625, status: 'pending' },
        ],
        studentProgress: {
          gpa: 3.9,
          attendance: '98%',
          achievements: ['Programming Club President', 'Perfect Attendance'],
          notes: 'Carol is an exceptional student with strong leadership skills. She excels in programming.',
        },
        messages: [
          { id: '1', sender: 'Carol Davis', message: 'I\'m so grateful for this opportunity!', timestamp: '2024-02-05', unread: false },
        ],
      },
      {
        id: '3',
        studentId: '5',
        studentName: 'Emma Brown',
        studentAvatar: null,
        school: 'Madison College Prep',
        grade: '12th Grade',
        amountPledged: 3000,
        amountDisbursed: 3000,
        startDate: '2023-09-01',
        endDate: '2024-06-01',
        status: 'COMPLETED',
        progress: 100,
        lastPayment: '2024-03-01',
        nextPayment: null,
        paymentSchedule: [
          { date: '2023-09-01', amount: 750, status: 'completed' },
          { date: '2023-10-01', amount: 750, status: 'completed' },
          { date: '2023-11-01', amount: 750, status: 'completed' },
          { date: '2023-12-01', amount: 750, status: 'completed' },
        ],
        studentProgress: {
          gpa: 4.0,
          attendance: '99%',
          achievements: ['Valedictorian', 'Full Scholarship to State University'],
          notes: 'Emma has completed her sponsorship period with outstanding results. She received a full scholarship to university.',
        },
        messages: [
          { id: '1', sender: 'Emma Brown', message: 'I got into my dream university! Thank you!', timestamp: '2024-03-15', unread: true },
        ],
      },
    ];

    setSponsorships(mockSponsorships);
  }, []);

  const getStatusColor = (status: string) => {
    const colors = {
      ACTIVE: 'bg-green-100 text-green-800',
      COMPLETED: 'bg-blue-100 text-blue-800',
      CANCELLED: 'bg-red-100 text-red-800',
      PENDING: 'bg-yellow-100 text-yellow-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatusColor = (status: string) => {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const stats = {
    totalSponsorships: sponsorships.length,
    activeSponsorships: sponsorships.filter(s => s.status === 'ACTIVE').length,
    completedSponsorships: sponsorships.filter(s => s.status === 'COMPLETED').length,
    totalAmount: sponsorships.reduce((sum, s) => sum + s.amountPledged, 0),
    totalDisbursed: sponsorships.reduce((sum, s) => sum + s.amountDisbursed, 0),
    studentsHelped: sponsorships.length,
  };

  const handleMakePayment = async (sponsorshipId: string) => {
    // In real app, integrate with payment system
    alert(`Payment processing for sponsorship ${sponsorshipId}. This would integrate with Stripe/PayPal.`);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Sponsorships</h1>
          <p className="text-gray-600">Manage your active sponsorships and track their impact</p>
        </div>
        <Button>
          <Target className="mr-2 h-4 w-4" />
          Find More Students
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sponsorships</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSponsorships}</div>
            <p className="text-xs text-muted-foreground">
              Students supported
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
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
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Total pledged
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disbursed</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalDisbursed.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Funds disbursed
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sponsorships List */}
      <div className="space-y-4">
        {sponsorships.map((sponsorship) => (
          <Card key={sponsorship.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{sponsorship.studentName}</h3>
                    <p className="text-sm text-gray-600">{sponsorship.school} • {sponsorship.grade}</p>
                    <Badge className={getStatusColor(sponsorship.status)}>
                      {sponsorship.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-semibold">${sponsorship.amountPledged.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">
                    ${sponsorship.amountDisbursed.toLocaleString()} disbursed
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Progress value={sponsorship.progress} className="w-20" />
                    <span className="text-xs text-gray-500">{sponsorship.progress}%</span>
                  </div>
                </div>
              </div>

              {/* Progress and Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">Timeline</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {new Date(sponsorship.startDate).toLocaleDateString()} - {new Date(sponsorship.endDate).toLocaleDateString()}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">Last Payment</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {sponsorship.lastPayment ? new Date(sponsorship.lastPayment).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <CreditCard className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">Next Payment</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {sponsorship.nextPayment ? new Date(sponsorship.nextPayment).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Student Progress */}
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="font-medium mb-2">Student Progress</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">GPA:</span> {sponsorship.studentProgress.gpa}
                  </div>
                  <div>
                    <span className="font-medium">Attendance:</span> {sponsorship.studentProgress.attendance}
                  </div>
                  <div>
                    <span className="font-medium">Recent Achievements:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {sponsorship.studentProgress.achievements.slice(0, 2).map((achievement: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                {sponsorship.studentProgress.notes && (
                  <p className="text-sm text-gray-600 mt-2">{sponsorship.studentProgress.notes}</p>
                )}
              </div>

              {/* Payment Schedule */}
              <div className="mb-4">
                <h4 className="font-medium mb-2">Payment Schedule</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {sponsorship.paymentSchedule.map((payment: any, index: number) => (
                    <div key={index} className="p-2 border rounded text-center">
                      <p className="text-xs text-gray-600">{new Date(payment.date).toLocaleDateString()}</p>
                      <p className="font-medium">${payment.amount}</p>
                      <Badge className={`text-xs mt-1 ${getPaymentStatusColor(payment.status)}`}>
                        {payment.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {sponsorship.messages.filter((m: any) => m.unread).length > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {sponsorship.messages.filter((m: any) => m.unread).length} unread messages
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedSponsorship(sponsorship)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Message
                  </Button>
                  {sponsorship.status === 'ACTIVE' && sponsorship.nextPayment && (
                    <Button 
                      size="sm"
                      onClick={() => handleMakePayment(sponsorship.id)}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Make Payment
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sponsorship Detail Modal */}
      {selectedSponsorship && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Sponsorship Details - {selectedSponsorship.studentName}</CardTitle>
                  <CardDescription>{selectedSponsorship.school}</CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setSelectedSponsorship(null)}
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Overview */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Sponsorship Overview</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Status:</span> <Badge className={getStatusColor(selectedSponsorship.status)}>{selectedSponsorship.status}</Badge></div>
                    <div><span className="font-medium">Total Amount:</span> ${selectedSponsorship.amountPledged.toLocaleString()}</div>
                    <div><span className="font-medium">Disbursed:</span> ${selectedSponsorship.amountDisbursed.toLocaleString()}</div>
                    <div><span className="font-medium">Progress:</span> {selectedSponsorship.progress}%</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Timeline</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Start Date:</span> {new Date(selectedSponsorship.startDate).toLocaleDateString()}</div>
                    <div><span className="font-medium">End Date:</span> {new Date(selectedSponsorship.endDate).toLocaleDateString()}</div>
                    <div><span className="font-medium">Last Payment:</span> {new Date(selectedSponsorship.lastPayment).toLocaleDateString()}</div>
                    <div><span className="font-medium">Next Payment:</span> {selectedSponsorship.nextPayment ? new Date(selectedSponsorship.nextPayment).toLocaleDateString() : 'N/A'}</div>
                  </div>
                </div>
              </div>

              {/* Student Progress */}
              <div>
                <h4 className="font-semibold mb-2">Academic Progress</h4>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="grid grid-cols-3 gap-4 mb-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{selectedSponsorship.studentProgress.gpa}</p>
                      <p className="text-sm text-gray-600">GPA</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{selectedSponsorship.studentProgress.attendance}</p>
                      <p className="text-sm text-gray-600">Attendance</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{selectedSponsorship.studentProgress.achievements.length}</p>
                      <p className="text-sm text-gray-600">Achievements</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{selectedSponsorship.studentProgress.notes}</p>
                </div>
              </div>

              {/* Payment History */}
              <div>
                <h4 className="font-semibold mb-2">Payment History</h4>
                <div className="space-y-2">
                  {selectedSponsorship.paymentSchedule.map((payment: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">{new Date(payment.date).toLocaleDateString()}</p>
                        <p className="text-sm text-gray-600">${payment.amount}</p>
                      </div>
                      <Badge className={getPaymentStatusColor(payment.status)}>
                        {payment.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div>
                <h4 className="font-semibold mb-2">Recent Messages</h4>
                <div className="space-y-2">
                  {selectedSponsorship.messages.map((message: any) => (
                    <div key={message.id} className="flex items-start space-x-2 p-3 border rounded">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {message.sender.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{message.sender}</p>
                          <span className="text-xs text-gray-500">{new Date(message.timestamp).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-gray-600">{message.message}</p>
                        {message.unread && (
                          <Badge variant="destructive" className="text-xs mt-1">Unread</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setSelectedSponsorship(null)}>
                  Close
                </Button>
                <Button variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
                {selectedSponsorship.status === 'ACTIVE' && selectedSponsorship.nextPayment && (
                  <Button onClick={() => handleMakePayment(selectedSponsorship.id)}>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Make Payment
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {sponsorships.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Sponsorships Yet</h3>
            <p className="text-gray-600 mb-4">
              You haven't sponsored any students yet. Start making a difference today!
            </p>
            <Button>
              <Target className="mr-2 h-4 w-4" />
              Browse Students
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}