import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, subject, category, message } = await request.json();

    // Validate required fields
    if (!name || !email || !subject || !category || !message) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Send an email to the support team
    // 2. Save the contact form submission to the database
    // 3. Send an auto-reply to the user
    // 4. Integrate with a CRM system

    // Mock email sending - in real app, use nodemailer or similar
    console.log('Contact form submission:', {
      name,
      email,
      phone,
      subject,
      category,
      message,
      timestamp: new Date().toISOString(),
    });

    // Mock database save
    // const contactSubmission = await db.contactSubmission.create({
    //   data: {
    //     name,
    //     email,
    //     phone,
    //     subject,
    //     category,
    //     message,
    //     status: 'NEW',
    //   },
    // });

    // Mock auto-reply email
    console.log('Auto-reply sent to:', email);

    return NextResponse.json({
      message: 'Contact form submitted successfully',
      // submissionId: contactSubmission.id,
    });
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}