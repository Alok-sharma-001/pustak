import { prisma } from '../prisma';
import { NotificationType } from '@prisma/client';

export interface SendNotificationParams {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  sendEmailCopy?: boolean;
  emailTo?: string;
}

export async function createNotification(params: SendNotificationParams) {
  const { userId, type, title, message, link, sendEmailCopy, emailTo } = params;

  // 1. Create in-app notification
  const notification = await prisma.notification.create({
    data: {
      userId,
      type,
      title,
      message,
      link,
      read: false,
    },
  });

  // 2. Queue email in development outbox if requested
  if (sendEmailCopy && emailTo) {
    await prisma.emailOutbox.create({
      data: {
        to: emailTo,
        subject: `[BookLoop] ${title}`,
        body: message,
        status: process.env.EMAIL_PROVIDER === 'smtp' ? 'QUEUED' : 'SENT_TO_DEV_OUTBOX',
        sentAt: new Date(),
      },
    });
  }

  return notification;
}
