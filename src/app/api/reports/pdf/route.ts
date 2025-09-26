import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken, extractTokenFromHeader } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    const token = extractTokenFromHeader(authHeader);
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { reportType, filters } = await request.json();

    if (!reportType) {
      return NextResponse.json({ error: 'Report type is required' }, { status: 400 });
    }

    let reportData: any = {};
    let reportTitle = '';

    switch (reportType) {
      case 'users':
        reportData = await generateUsersReport(payload, filters);
        reportTitle = 'Users Report';
        break;
      case 'sponsorships':
        reportData = await generateSponsorshipsReport(payload, filters);
        reportTitle = 'Sponsorships Report';
        break;
      case 'students':
        reportData = await generateStudentsReport(payload, filters);
        reportTitle = 'Students Report';
        break;
      case 'schools':
        reportData = await generateSchoolsReport(payload, filters);
        reportTitle = 'Schools Report';
        break;
      case 'financial':
        reportData = await generateFinancialReport(payload, filters);
        reportTitle = 'Financial Report';
        break;
      default:
        return NextResponse.json({ error: 'Invalid report type' }, { status: 400 });
    }

    // Generate PDF content (simplified for this example)
    const pdfContent = generatePDFContent(reportTitle, reportData);

    return NextResponse.json({
      message: 'Report generated successfully',
      reportData,
      pdfContent,
      reportTitle,
    });
  } catch (error) {
    console.error('Generate report error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function generateUsersReport(payload: any, filters: any) {
  const where: any = {};
  
  if (filters?.role) {
    where.role = filters.role;
  }

  const users = await db.user.findMany({
    where,
    include: {
      student: true,
      school: true,
      sponsor: true,
      parent: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const summary = {
    total: users.length,
    byRole: {
      STUDENT: users.filter(u => u.role === 'STUDENT').length,
      SCHOOL: users.filter(u => u.role === 'SCHOOL').length,
      SPONSOR: users.filter(u => u.role === 'SPONSOR').length,
      PARENT: users.filter(u => u.role === 'PARENT').length,
      ADMIN: users.filter(u => u.role === 'ADMIN').length,
    },
    verified: users.filter(u => u.student?.isVerified || u.school?.isVerified || u.sponsor?.isVerified).length,
  };

  return { users, summary };
}

async function generateSponsorshipsReport(payload: any, filters: any) {
  const where: any = {};
  
  if (filters?.status) {
    where.status = filters.status;
  }

  if (payload.role === 'SPONSOR') {
    where.sponsorId = payload.userId;
  }

  const sponsorships = await db.sponsorship.findMany({
    where,
    include: {
      sponsor: {
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      },
      student: {
        include: {
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      },
      school: {
        select: {
          name: true,
        },
      },
      transactions: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const summary = {
    total: sponsorships.length,
    totalAmount: sponsorships.reduce((sum, s) => sum + s.amountPledged, 0),
    totalDisbursed: sponsorships.reduce((sum, s) => sum + s.amountDisbursed, 0),
    byStatus: {
      ACTIVE: sponsorships.filter(s => s.status === 'ACTIVE').length,
      COMPLETED: sponsorships.filter(s => s.status === 'COMPLETED').length,
      CANCELLED: sponsorships.filter(s => s.status === 'CANCELLED').length,
      PENDING: sponsorships.filter(s => s.status === 'PENDING').length,
    },
  };

  return { sponsorships, summary };
}

async function generateStudentsReport(payload: any, filters: any) {
  const where: any = {};
  
  if (filters?.verified !== undefined) {
    where.isVerified = filters.verified;
  }

  if (filters?.applicationStatus) {
    where.applicationStatus = filters.applicationStatus;
  }

  const students = await db.student.findMany({
    where,
    include: {
      user: {
        select: {
          name: true,
          email: true,
          createdAt: true,
        },
      },
      school: {
        select: {
          name: true,
        },
      },
      sponsorships: {
        include: {
          sponsor: {
            include: {
              user: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const summary = {
    total: students.length,
    verified: students.filter(s => s.isVerified).length,
    byStatus: {
      PENDING: students.filter(s => s.applicationStatus === 'PENDING').length,
      APPROVED: students.filter(s => s.applicationStatus === 'APPROVED').length,
      REJECTED: students.filter(s => s.applicationStatus === 'REJECTED').length,
      UNDER_REVIEW: students.filter(s => s.applicationStatus === 'UNDER_REVIEW').length,
    },
    sponsored: students.filter(s => s.sponsorships.length > 0).length,
    totalSponsorshipAmount: students.reduce((sum, s) => 
      sum + s.sponsorships.reduce((sponsorshipSum, sp) => sponsorshipSum + sp.amountPledged, 0), 0
    ),
  };

  return { students, summary };
}

async function generateSchoolsReport(payload: any, filters: any) {
  const where: any = {};
  
  if (filters?.verified !== undefined) {
    where.isVerified = filters.verified;
  }

  const schools = await db.school.findMany({
    where,
    include: {
      user: {
        select: {
          name: true,
          email: true,
          createdAt: true,
        },
      },
      students: true,
      sponsorships: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const summary = {
    total: schools.length,
    verified: schools.filter(s => s.isVerified).length,
    totalStudents: schools.reduce((sum, s) => sum + s.students.length, 0),
    totalSponsorships: schools.reduce((sum, s) => sum + s.sponsorships.length, 0),
    totalSponsorshipAmount: schools.reduce((sum, s) => 
      sum + s.sponsorships.reduce((sponsorshipSum, sp) => sponsorshipSum + sp.amountPledged, 0), 0
    ),
  };

  return { schools, summary };
}

async function generateFinancialReport(payload: any, filters: any) {
  const where: any = {};
  
  if (filters?.startDate) {
    where.timestamp = {
      gte: new Date(filters.startDate),
    };
  }

  if (filters?.endDate) {
    where.timestamp = {
      ...where.timestamp,
      lte: new Date(filters.endDate),
    };
  }

  if (payload.role === 'SPONSOR') {
    where.sponsorship = {
      sponsorId: payload.userId,
    };
  }

  const transactions = await db.transaction.findMany({
    where,
    include: {
      sponsorship: {
        include: {
          sponsor: {
            include: {
              user: {
                select: {
                  name: true,
                  email: true,
                },
              },
            },
          },
          student: {
            include: {
              user: {
                select: {
                  name: true,
                  email: true,
                },
              },
            },
          },
          school: {
            select: {
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      timestamp: 'desc',
    },
  });

  const summary = {
    totalTransactions: transactions.length,
    totalAmount: transactions.reduce((sum, t) => sum + t.amount, 0),
    byStatus: {
      SUCCESS: transactions.filter(t => t.status === 'SUCCESS').length,
      FAILED: transactions.filter(t => t.status === 'FAILED').length,
      PENDING: transactions.filter(t => t.status === 'PENDING').length,
    },
    byPaymentMethod: {
      stripe: transactions.filter(t => t.paymentMethod === 'stripe').length,
      paypal: transactions.filter(t => t.paymentMethod === 'paypal').length,
      'm-pesa': transactions.filter(t => t.paymentMethod === 'm-pesa').length,
      bank_transfer: transactions.filter(t => t.paymentMethod === 'bank_transfer').length,
    },
  };

  return { transactions, summary };
}

function generatePDFContent(title: string, data: any) {
  // This is a simplified PDF content generator
  // In a real application, you would use a proper PDF library like jsPDF
  const content = `
# ${title}

Generated on: ${new Date().toLocaleDateString()}

## Summary
${JSON.stringify(data.summary, null, 2)}

## Detailed Data
${JSON.stringify(data, null, 2)}

---
Report generated by EduSponsor Platform
  `;

  return content;
}