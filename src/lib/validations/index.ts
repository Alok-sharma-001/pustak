import { z } from 'zod';
import { ListingType, BookCondition } from '@prisma/client';

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().optional(),
  college: z.string().optional(),
  examFocus: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const createListingSchema = z.object({
  // Book fields
  title: z.string().min(1, 'Book title is required'),
  author: z.string().min(1, 'Author is required'),
  isbn: z.string().optional(),
  edition: z.string().optional(),
  publisher: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  subject: z.string().optional(),
  language: z.string().default('English'),
  coverImage: z.string().url().optional().or(z.literal('')),
  
  // Listing fields
  listingType: z.nativeEnum(ListingType),
  condition: z.nativeEnum(BookCondition),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  askingPrice: z.number().min(0).optional(),
  rentalRateDaily: z.number().min(1).optional(),
  rentalPeriodDaysMin: z.number().int().min(1).optional(),
  rentalPeriodDaysMax: z.number().int().min(1).optional(),
  depositAmount: z.number().min(0).optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().optional(),
  images: z.array(z.string().url()).default([]),
}).refine((data) => {
  if (data.listingType === ListingType.SALE && (data.askingPrice === undefined || data.askingPrice <= 0)) {
    return false;
  }
  return true;
}, {
  message: 'Asking price is required for SALE listings',
  path: ['askingPrice'],
}).refine((data) => {
  if (data.listingType === ListingType.RENT) {
    if (!data.rentalRateDaily || data.rentalRateDaily <= 0) return false;
    if (!data.rentalPeriodDaysMin || data.rentalPeriodDaysMin <= 0) return false;
    if (!data.rentalPeriodDaysMax || data.rentalPeriodDaysMax < (data.rentalPeriodDaysMin || 1)) return false;
  }
  return true;
}, {
  message: 'Rental daily rate and valid min/max duration are required for RENT listings',
  path: ['rentalRateDaily'],
});

export const wantedBookSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().optional(),
  isbn: z.string().optional(),
  subject: z.string().optional(),
  preferredCondition: z.nativeEnum(BookCondition).optional(),
  preferredTransactionType: z.nativeEnum(ListingType).optional(),
  minEdition: z.string().optional(),
});

export const barterRequestSchema = z.object({
  requestedListingId: z.string().min(1, 'Target listing is required'),
  offeredListingId: z.string().min(1, 'Offered listing is required'),
  meetingNotes: z.string().max(500, 'Notes cannot exceed 500 characters').optional(),
});

export const rentalRequestSchema = z.object({
  listingId: z.string().min(1, 'Listing is required'),
  startDate: z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}/)),
  endDate: z.string().datetime({ offset: true }).or(z.string().regex(/^\d{4}-\d{2}-\d{2}/)),
});

export const orderCheckoutSchema = z.object({
  listingId: z.string().min(1, 'Listing is required'),
  shippingAddress: z.string().min(10, 'Complete shipping address is required'),
});

export const createReportSchema = z.object({
  reportedListingId: z.string().optional(),
  reportedUserId: z.string().optional(),
  reason: z.string().min(3, 'Reason is required'),
  details: z.string().min(10, 'Please provide more details (minimum 10 characters)'),
});

export const sendMessageSchema = z.object({
  conversationId: z.string().optional(),
  recipientId: z.string().optional(),
  listingId: z.string().optional(),
  content: z.string().min(1, 'Message cannot be empty').max(2000),
});
