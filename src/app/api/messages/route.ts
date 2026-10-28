import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';
import { sendMessageSchema } from '@/lib/validations';
import { createNotification } from '@/lib/services/notifications';
import { NotificationType } from '@prisma/client';

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const { searchParams } = new URL(req.url);
    const conversationId = searchParams.get('conversationId');

    if (conversationId) {
      // Fetch messages in conversation
      const conversation = await prisma.conversation.findUnique({
        where: { id: conversationId },
        include: {
          participant1: { select: { id: true, name: true, avatarUrl: true } },
          participant2: { select: { id: true, name: true, avatarUrl: true } },
          listing: { include: { book: true } },
        },
      });

      if (!conversation) {
        return NextResponse.json({ error: 'Conversation not found' }, { status: 404 });
      }

      if (conversation.participant1Id !== user.id && conversation.participant2Id !== user.id) {
        return NextResponse.json({ error: 'Unauthorized to view this conversation' }, { status: 403 });
      }

      const messages = await prisma.message.findMany({
        where: { conversationId },
        include: {
          sender: { select: { id: true, name: true, avatarUrl: true } },
        },
        orderBy: { createdAt: 'asc' },
      });

      // Mark incoming messages as read
      await prisma.message.updateMany({
        where: {
          conversationId,
          senderId: { not: user.id },
          readAt: null,
        },
        data: { readAt: new Date() },
      });

      return NextResponse.json({ conversation, messages });
    }

    // List all user conversations
    const conversations = await prisma.conversation.findMany({
      where: {
        OR: [{ participant1Id: user.id }, { participant2Id: user.id }],
      },
      include: {
        participant1: { select: { id: true, name: true, city: true, avatarUrl: true } },
        participant2: { select: { id: true, name: true, city: true, avatarUrl: true } },
        listing: { include: { book: true } },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { lastMessageAt: 'desc' },
    });

    return NextResponse.json({ conversations });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Please sign in to view messages' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth(req);
    const body = await req.json();
    const validated = sendMessageSchema.parse(body);

    let conversationId = validated.conversationId;
    let recipientId = validated.recipientId;

    if (!conversationId && !recipientId) {
      return NextResponse.json({ error: 'Either conversationId or recipientId is required' }, { status: 400 });
    }

    let conversation = null;

    if (conversationId) {
      conversation = await prisma.conversation.findUnique({
        where: { id: conversationId },
      });

      if (!conversation) {
        return NextResponse.json({ error: 'Conversation not found' }, { status: 404 });
      }

      if (conversation.participant1Id !== user.id && conversation.participant2Id !== user.id) {
        return NextResponse.json({ error: 'Unauthorized to send message in this conversation' }, { status: 403 });
      }

      recipientId = conversation.participant1Id === user.id ? conversation.participant2Id : conversation.participant1Id;
    } else if (recipientId) {
      if (recipientId === user.id) {
        return NextResponse.json({ error: 'Cannot message yourself' }, { status: 400 });
      }

      // Find or create conversation
      conversation = await prisma.conversation.findFirst({
        where: {
          OR: [
            { participant1Id: user.id, participant2Id: recipientId, listingId: validated.listingId || null },
            { participant1Id: recipientId, participant2Id: user.id, listingId: validated.listingId || null },
          ],
        },
      });

      if (!conversation) {
        conversation = await prisma.conversation.create({
          data: {
            participant1Id: user.id,
            participant2Id: recipientId,
            listingId: validated.listingId || null,
          },
        });
      }
      conversationId = conversation.id;
    }

    const message = await prisma.message.create({
      data: {
        conversationId: conversationId!,
        senderId: user.id,
        content: validated.content.trim(),
      },
      include: {
        sender: { select: { id: true, name: true, avatarUrl: true } },
      },
    });

    await prisma.conversation.update({
      where: { id: conversationId },
      data: { lastMessageAt: new Date() },
    });

    // Notify recipient
    if (recipientId) {
      await createNotification({
        userId: recipientId,
        type: NotificationType.SYSTEM_ALERT,
        title: `New message from ${user.name}`,
        message: validated.content.slice(0, 120),
        link: `/dashboard/messages?conversationId=${conversationId}`,
      });
    }

    return NextResponse.json({ message, conversationId }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (error.errors) {
      return NextResponse.json({ error: error.errors[0]?.message || 'Validation error' }, { status: 400 });
    }
    console.error('Send message error:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
