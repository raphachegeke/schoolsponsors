import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken, extractTokenFromHeader } from '@/lib/auth';

export async function GET(request: NextRequest) {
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

    // Get all unique conversations for the user
    const messages = await db.message.findMany({
      where: {
        OR: [
          { senderId: payload.userId },
          { receiverId: payload.userId },
        ],
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            role: true,
          },
        },
        receiver: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            role: true,
          },
        },
        sponsorship: {
          select: {
            id: true,
            amountPledged: true,
            status: true,
            student: {
              select: {
                id: true,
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
        timestamp: 'desc',
      },
    });

    // Group messages by conversation partner
    const conversations = new Map();
    
    messages.forEach((msg) => {
      const otherUserId = msg.senderId === payload.userId ? msg.receiverId : msg.senderId;
      const otherUser = msg.senderId === payload.userId ? msg.receiver : msg.sender;
      
      if (!conversations.has(otherUserId)) {
        conversations.set(otherUserId, {
          user: otherUser,
          lastMessage: msg,
          unreadCount: 0,
        });
      }
      
      // Count unread messages
      if (msg.receiverId === payload.userId && !msg.isRead) {
        const conversation = conversations.get(otherUserId);
        if (conversation) {
          conversation.unreadCount += 1;
        }
      }
    });

    const conversationList = Array.from(conversations.values()).sort((a, b) => 
      new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime()
    );

    return NextResponse.json({ conversations: conversationList });
  } catch (error) {
    console.error('Get conversations error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}