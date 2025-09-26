import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword, generateToken } from '@/lib/auth';
import { UserRole } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const {
      email,
      password,
      name,
      role,
      phone,
      ...profileData
    } = await request.json();

    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Email, password, name, and role are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user with transaction
    const result = await db.$transaction(async (prisma) => {
      // Create base user
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          name,
          role: role as UserRole,
          phone,
        },
      });

      // Create role-specific profile
      let profile = null;
      switch (role) {
        case 'STUDENT':
          profile = await prisma.student.create({
            data: {
              userId: user.id,
              admissionNumber: profileData.admissionNumber || '',
              dateOfBirth: new Date(profileData.dateOfBirth),
              gender: profileData.gender,
              address: profileData.address,
              city: profileData.city,
              country: profileData.country,
              academicPerformance: JSON.stringify(profileData.academicPerformance || {}),
              financialNeed: profileData.financialNeed || '',
              familyBackground: profileData.familyBackground || '',
              personalStatement: profileData.personalStatement || '',
              schoolId: profileData.schoolId || null, // Make schoolId optional
              parentId: profileData.parentId,
            },
          });
          break;

        case 'SCHOOL':
          profile = await prisma.school.create({
            data: {
              userId: user.id,
              name: profileData.name,
              address: profileData.address,
              city: profileData.city,
              country: profileData.country,
              phone: profileData.phone,
              email: profileData.email,
              website: profileData.website,
              description: profileData.description,
              type: profileData.type,
              accreditation: profileData.accreditation,
              established: profileData.established ? new Date(profileData.established) : null,
              feesStructure: JSON.stringify(profileData.feesStructure || {}),
            },
          });
          break;

        case 'SPONSOR':
          profile = await prisma.sponsor.create({
            data: {
              userId: user.id,
              organizationName: profileData.organizationName,
              organizationType: profileData.organizationType,
              budget: profileData.budget,
              preferredCriteria: JSON.stringify(profileData.preferredCriteria || {}),
              sponsorshipHistory: JSON.stringify(profileData.sponsorshipHistory || []),
              paymentMethod: profileData.paymentMethod,
            },
          });
          break;

        case 'PARENT':
          profile = await prisma.parent.create({
            data: {
              userId: user.id,
              occupation: profileData.occupation,
              income: profileData.income,
              relationship: profileData.relationship,
            },
          });
          break;

        case 'ADMIN':
          profile = await prisma.admin.create({
            data: {
              userId: user.id,
              role: profileData.adminRole || 'Moderator',
            },
          });
          break;
      }

      return { user, profile };
    });

    // Generate JWT token
    const token = generateToken({
      userId: result.user.id,
      email: result.user.email,
      role: result.user.role,
    });

    // Return user data without password
    const { password: _, ...userWithoutPassword } = result.user;

    return NextResponse.json({
      message: 'Registration successful',
      token,
      user: userWithoutPassword,
      profile: result.profile,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}