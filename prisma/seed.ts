import { PrismaClient, Role, ListingType, BookCondition, ListingStatus, BarterStatus, RentalStatus, OrderStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding BookLoop database...');

  // Clean existing data in reverse order of dependencies
  await prisma.auditLog.deleteMany();
  await prisma.emailOutbox.deleteMany();
  await prisma.dispute.deleteMany();
  await prisma.report.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.rental.deleteMany();
  await prisma.barterRequest.deleteMany();
  await prisma.savedListing.deleteMany();
  await prisma.wantedBook.deleteMany();
  await prisma.userBook.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.book.deleteMany();
  await prisma.user.deleteMany();

  const hashedPwAdmin = await bcrypt.hash('Admin@123', 10);
  const hashedPwPriya = await bcrypt.hash('Priya@123', 10);
  const hashedPwRohit = await bcrypt.hash('Rohit@123', 10);
  const hashedPwAnanya = await bcrypt.hash('Ananya@123', 10);
  const hashedPwRahul = await bcrypt.hash('Rahul@123', 10);

  // 1. Create Users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@bookloop.in',
      passwordHash: hashedPwAdmin,
      name: 'Ramesh Sharma',
      role: Role.ADMIN,
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110001',
      isVerified: true,
      college: 'Delhi University',
      examFocus: 'General',
    },
  });

  const priya = await prisma.user.create({
    data: {
      email: 'priya.sharma@neet.in',
      passwordHash: hashedPwPriya,
      name: 'Priya Sharma',
      role: Role.USER,
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016',
      isVerified: true,
      college: 'Maulana Azad Medical College',
      examFocus: 'Medical / NEET',
    },
  });

  const rohit = await prisma.user.create({
    data: {
      email: 'rohit.verma@iitb.ac.in',
      passwordHash: hashedPwRohit,
      name: 'Rohit Verma',
      role: Role.USER,
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400076',
      isVerified: true,
      college: 'IIT Bombay',
      examFocus: 'Engineering / JEE',
    },
  });

  const ananya = await prisma.user.create({
    data: {
      email: 'ananya.iyer@ias.gov.in',
      passwordHash: hashedPwAnanya,
      name: 'Ananya Iyer',
      role: Role.USER,
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
      isVerified: true,
      college: 'National Law School of India University',
      examFocus: 'UPSC / Civil Services',
    },
  });

  const rahul = await prisma.user.create({
    data: {
      email: 'rahul.singh@du.ac.in',
      passwordHash: hashedPwRahul,
      name: 'Rahul Singh',
      role: Role.USER,
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110007',
      isVerified: true,
      college: 'Hansraj College, DU',
      examFocus: 'College / Degree',
    },
  });

  console.log('Created Users: Admin, Priya, Rohit, Ananya, Rahul');

  // 2. Create Books
  const hcVerma = await prisma.book.create({
    data: {
      isbn: '9788177091878',
      title: 'Concepts of Physics (Part 1 & 2)',
      author: 'Dr. H.C. Verma',
      edition: 'Latest Edition',
      publisher: 'Bharati Bhawan',
      category: 'Engineering / JEE',
      subject: 'Physics',
      language: 'English',
      coverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?q=80&w=600&auto=format&fit=crop',
      description: 'The golden standard physics textbook for JEE Main and Advanced, covering mechanics, optics, thermodynamics, and electromagnetism.',
    },
  });

  const laxmikanth = await prisma.book.create({
    data: {
      isbn: '9789353160197',
      title: 'Indian Polity for Civil Services',
      author: 'M. Laxmikanth',
      edition: '6th Revised Edition',
      publisher: 'McGraw Hill Education',
      category: 'UPSC / Civil Services',
      subject: 'Polity & Governance',
      language: 'English',
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop',
      description: 'Comprehensive coverage of Indian constitution, union & state executives, judiciary, and local government for UPSC CSE aspirants.',
    },
  });

  const bioNeet = await prisma.book.create({
    data: {
      isbn: '9789389461234',
      title: 'Objective NCERT at your Fingertips - Biology',
      author: 'MTG Editorial Board',
      edition: '2024 Edition',
      publisher: 'MTG Learning Media',
      category: 'Medical / NEET',
      subject: 'Biology',
      language: 'English',
      coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop',
      description: 'Line-by-line MCQs extracted directly from NCERT textbooks for NEET biology preparation.',
    },
  });

  const bsGrewal = await prisma.book.create({
    data: {
      isbn: '9788174091955',
      title: 'Higher Engineering Mathematics',
      author: 'Dr. B.S. Grewal',
      edition: '44th Edition',
      publisher: 'Khanna Publishers',
      category: 'College Textbooks',
      subject: 'Mathematics',
      language: 'English',
      coverImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=600&auto=format&fit=crop',
      description: 'Essential textbook for B.Tech / B.E. students across all engineering branches covering calculus, linear algebra, and differential equations.',
    },
  });

  const spectrumHistory = await prisma.book.create({
    data: {
      isbn: '9788179307731',
      title: 'A Brief History of Modern India',
      author: 'Rajiv Ahir (IPS)',
      edition: '2023 Edition',
      publisher: 'Spectrum Books',
      category: 'UPSC / Civil Services',
      subject: 'Modern History',
      language: 'English',
      coverImage: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop',
      description: 'Concise, lucid summary of Indian modern history and freedom struggle for prelims and mains.',
    },
  });

  const solomons = await prisma.book.create({
    data: {
      isbn: '9788126567232',
      title: 'Solomons, Fryhle & Snyder Organic Chemistry',
      author: 'T.W. Graham Solomons & M.S. Chouhan',
      edition: '3rd Indian Adaptation',
      publisher: 'Wiley India',
      category: 'Engineering / JEE',
      subject: 'Organic Chemistry',
      language: 'English',
      coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600&auto=format&fit=crop',
      description: 'Adapted specifically for JEE aspirants with deep reaction mechanisms and problem sets.',
    },
  });

  console.log('Created Books');

  // 3. Create Listings
  const listing1 = await prisma.listing.create({
    data: {
      userId: rohit.id,
      bookId: hcVerma.id,
      listingType: ListingType.EXCHANGE,
      condition: BookCondition.LIKE_NEW,
      description: 'Both volumes 1 & 2 in crisp condition, no highlights or markings. Willing to exchange for Solomons Organic Chemistry or OP Tandon Physical Chemistry.',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400076',
      status: ListingStatus.ACTIVE,
      images: ['https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?q=80&w=600&auto=format&fit=crop'],
    },
  });

  const listing2 = await prisma.listing.create({
    data: {
      userId: ananya.id,
      bookId: laxmikanth.id,
      listingType: ListingType.RENT,
      condition: BookCondition.GOOD,
      rentalRateDaily: 12.0,
      rentalPeriodDaysMin: 14,
      rentalPeriodDaysMax: 90,
      depositAmount: 350.0,
      description: 'Latest edition with key articles tabbed. Perfect for 1-2 month intensive prelims revision. Minimal pencil notes.',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
      status: ListingStatus.ACTIVE,
      images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop'],
    },
  });

  const listing3 = await prisma.listing.create({
    data: {
      userId: rahul.id,
      bookId: bsGrewal.id,
      listingType: ListingType.SALE,
      condition: BookCondition.GOOD,
      askingPrice: 320.0,
      description: 'Completed my 2nd year B.Tech. Book in solid condition with all problem sets intact. Retails for ₹750 new.',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110007',
      status: ListingStatus.ACTIVE,
      images: ['https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=600&auto=format&fit=crop'],
    },
  });

  const listing4 = await prisma.listing.create({
    data: {
      userId: priya.id,
      bookId: bioNeet.id,
      listingType: ListingType.EXCHANGE,
      condition: BookCondition.LIKE_NEW,
      description: 'Full MTG NCERT Fingertips biology book. Want to swap with Physics or Chemistry NEET practice modules.',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016',
      status: ListingStatus.ACTIVE,
      images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop'],
    },
  });

  const listing5 = await prisma.listing.create({
    data: {
      userId: priya.id,
      bookId: solomons.id,
      listingType: ListingType.EXCHANGE,
      condition: BookCondition.GOOD,
      description: 'Solomons & Fryhle Organic Chemistry. Looking to exchange for H.C. Verma Physics or Irodov.',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016',
      status: ListingStatus.ACTIVE,
      images: ['https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600&auto=format&fit=crop'],
    },
  });

  const listing6 = await prisma.listing.create({
    data: {
      userId: ananya.id,
      bookId: spectrumHistory.id,
      listingType: ListingType.DONATION,
      condition: BookCondition.ACCEPTABLE,
      description: 'Cleared modern history module. Happy to donate / free-lend this Spectrum book to any deserving aspirant.',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560001',
      status: ListingStatus.ACTIVE,
      images: ['https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop'],
    },
  });

  console.log('Created 6 Listings');

  // 4. Create Wanted Books (Sets up Barter Match Engine)
  // Rohit wants Solomons Chemistry, and has H.C. Verma
  await prisma.wantedBook.create({
    data: {
      userId: rohit.id,
      title: 'Solomons Organic Chemistry',
      author: 'Solomons',
      isbn: '9788126567232',
      subject: 'Organic Chemistry',
      preferredCondition: BookCondition.GOOD,
      preferredTransactionType: ListingType.EXCHANGE,
    },
  });

  // Priya wants H.C. Verma, and has Solomons Chemistry -> PERFECT RECIPROCAL MATCH!
  await prisma.wantedBook.create({
    data: {
      userId: priya.id,
      title: 'Concepts of Physics',
      author: 'H.C. Verma',
      isbn: '9788177091878',
      subject: 'Physics',
      preferredCondition: BookCondition.LIKE_NEW,
      preferredTransactionType: ListingType.EXCHANGE,
    },
  });

  // Rahul wants Laxmikanth
  await prisma.wantedBook.create({
    data: {
      userId: rahul.id,
      title: 'Indian Polity',
      author: 'M. Laxmikanth',
      isbn: '9789353160197',
      preferredTransactionType: ListingType.RENT,
    },
  });

  console.log('Created Wanted Books (including reciprocal barter match between Rohit and Priya)');

  // 5. Create Sample Barter Request
  await prisma.barterRequest.create({
    data: {
      requesterId: priya.id,
      responderId: rohit.id,
      requestedListingId: listing1.id, // Rohit's HC Verma
      offeredListingId: listing5.id,   // Priya's Solomons
      status: BarterStatus.PENDING,
      meetingNotes: 'Hi Rohit! I have Solomons Organic Chemistry in good condition. Can we exchange via courier or campus handover?',
    },
  });

  // 6. Create Sample Rental Request
  await prisma.rental.create({
    data: {
      renterId: rahul.id,
      listingId: listing2.id, // Ananya's Laxmikanth
      startDate: new Date('2026-11-01'),
      endDate: new Date('2026-11-30'),
      dailyRate: 12.0,
      rentalFee: 360.0,
      depositAmount: 350.0,
      serviceFee: 25.0,
      totalAmount: 735.0,
      status: RentalStatus.REQUESTED,
    },
  });

  // 7. Create Sample In-App Notification
  await prisma.notification.create({
    data: {
      userId: rohit.id,
      type: 'BARTER_REQUEST',
      title: 'New Barter Proposal!',
      message: 'Priya Sharma offered "Solomons Organic Chemistry" in exchange for your "Concepts of Physics".',
      link: '/dashboard/barter',
    },
  });

  console.log('Database seeding successfully finished!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
