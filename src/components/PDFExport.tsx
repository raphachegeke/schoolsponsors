'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, Calendar as CalendarIcon, Filter } from 'lucide-react';
import jsPDF from 'jspdf';

interface PDFExportProps {
  userRole: string;
  onExportComplete?: () => void;
}

interface ReportFilter {
  role?: string;
  status?: string;
  verified?: boolean;
  applicationStatus?: string;
  startDate?: string;
  endDate?: string;
}

export default function PDFExport({ userRole, onExportComplete }: PDFExportProps) {
  const [selectedReportType, setSelectedReportType] = useState('');
  const [filters, setFilters] = useState<ReportFilter>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const reportTypes = [
    { id: 'users', name: 'Users Report', description: 'Complete user statistics and data' },
    { id: 'students', name: 'Students Report', description: 'Student information and applications' },
    { id: 'schools', name: 'Schools Report', description: 'School statistics and verification' },
    { id: 'sponsorships', name: 'Sponsorships Report', description: 'Sponsorship details and status' },
    { id: 'financial', name: 'Financial Report', description: 'Payment transactions and summaries' },
  ];

  const canAccessReport = (reportId: string) => {
    // Admin can access all reports
    if (userRole === 'ADMIN') return true;
    
    // Sponsors can access sponsorship and financial reports
    if (userRole === 'SPONSOR' && ['sponsorships', 'financial'].includes(reportId)) return true;
    
    // Schools can access student and school reports
    if (userRole === 'SCHOOL' && ['students', 'schools'].includes(reportId)) return true;
    
    return false;
  };

  const generateReport = async () => {
    if (!selectedReportType) return;

    setIsGenerating(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/reports/pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          reportType: selectedReportType,
          filters,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Create PDF
        const doc = new jsPDF();
        
        // Add title
        doc.setFontSize(20);
        doc.text(data.reportTitle, 20, 30);
        
        // Add generation date
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);
        
        // Add summary
        doc.setFontSize(14);
        doc.text('Summary', 20, 65);
        doc.setFontSize(10);
        
        let yPosition = 80;
        const summary = data.reportData.summary;
        
        Object.entries(summary).forEach(([key, value]) => {
          if (typeof value === 'object') {
            doc.text(`${key}:`, 20, yPosition);
            yPosition += 10;
            Object.entries(value).forEach(([subKey, subValue]) => {
              doc.text(`  ${subKey}: ${subValue}`, 25, yPosition);
              yPosition += 8;
            });
          } else {
            doc.text(`${key}: ${value}`, 20, yPosition);
            yPosition += 8;
          }
        });
        
        // Add note if data is truncated
        doc.setFontSize(8);
        doc.text('Note: This is a simplified report. Full data available in system.', 20, yPosition + 10);
        
        // Save the PDF
        doc.save(`${data.reportTitle.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
        
        onExportComplete?.();
      } else {
        alert('Failed to generate report: ' + data.error);
      }
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report');
    } finally {
      setIsGenerating(false);
    }
  };

  const updateFilter = (key: keyof ReportFilter, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const getReportDescription = (reportId: string) => {
    const report = reportTypes.find(r => r.id === reportId);
    return report?.description || '';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5" />
          <span>Export Reports</span>
        </CardTitle>
        <CardDescription>
          Generate PDF reports for analysis and record-keeping
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Report Type Selection */}
        <div>
          <label className="text-sm font-medium mb-2 block">Select Report Type</label>
          <Select onValueChange={setSelectedReportType}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a report type" />
            </SelectTrigger>
            <SelectContent>
              {reportTypes.map((report) => (
                <SelectItem 
                  key={report.id} 
                  value={report.id}
                  disabled={!canAccessReport(report.id)}
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{report.name}</span>
                    {!canAccessReport(report.id) && (
                      <Badge variant="outline" className="text-xs ml-2">
                        Restricted
                      </Badge>
                    )}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {selectedReportType && (
            <p className="text-sm text-gray-600 mt-1">
              {getReportDescription(selectedReportType)}
            </p>
          )}
        </div>

        {/* Filters */}
        <div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="w-full"
          >
            <Filter className="mr-2 h-4 w-4" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
          
          {showFilters && (
            <div className="mt-4 space-y-4 p-4 border rounded-lg">
              {/* Role Filter (Admin only) */}
              {userRole === 'ADMIN' && selectedReportType === 'users' && (
                <div>
                  <label className="text-sm font-medium mb-1 block">User Role</label>
                  <Select onValueChange={(value) => updateFilter('role', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All roles" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All roles</SelectItem>
                      <SelectItem value="STUDENT">Student</SelectItem>
                      <SelectItem value="SCHOOL">School</SelectItem>
                      <SelectItem value="SPONSOR">Sponsor</SelectItem>
                      <SelectItem value="PARENT">Parent</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Status Filter */}
              {(selectedReportType === 'sponsorships' || selectedReportType === 'students') && (
                <div>
                  <label className="text-sm font-medium mb-1 block">Status</label>
                  <Select onValueChange={(value) => updateFilter('status', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All statuses</SelectItem>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                      <SelectItem value="PENDING">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Verification Filter */}
              {(selectedReportType === 'students' || selectedReportType === 'schools') && (
                <div>
                  <label className="text-sm font-medium mb-1 block">Verification Status</label>
                  <Select onValueChange={(value) => updateFilter('verified', value === 'true')}>
                    <SelectTrigger>
                      <SelectValue placeholder="All verification statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All</SelectItem>
                      <SelectItem value="true">Verified</SelectItem>
                      <SelectItem value="false">Not Verified</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Date Range Filter (Financial Report) */}
              {selectedReportType === 'financial' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Start Date</label>
                    <Input
                      type="date"
                      onChange={(e) => updateFilter('startDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">End Date</label>
                    <Input
                      type="date"
                      onChange={(e) => updateFilter('endDate', e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Generate Button */}
        <Button
          onClick={generateReport}
          disabled={!selectedReportType || isGenerating}
          className="w-full"
          size="lg"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Generating Report...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" />
              Generate PDF Report
            </>
          )}
        </Button>

        {/* Access Information */}
        <div className="text-xs text-gray-500 text-center">
          <p>Available reports based on your role: {userRole}</p>
          <p>Contact administrator for access to additional reports</p>
        </div>
      </CardContent>
    </Card>
  );
}