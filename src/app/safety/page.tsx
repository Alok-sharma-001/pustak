import React from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  AlertTriangle,
  Eye,
  Lock,
  FileWarning,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  UserCheck,
  Scale,
  Sparkles,
  PhoneCall,
  Clock,
  ExternalLink,
} from 'lucide-react';

export default function SafetyPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-50 border border-forest-200 text-xs font-semibold text-forest">
          <ShieldCheck className="w-3.5 h-3.5 text-forest" />
          <span>Trust, Escrow & Community Protection</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-charcoal leading-tight">
          Pustak Safety & Security Guidelines
        </h1>
        <p className="text-base sm:text-lg text-charcoal-400 leading-relaxed">
          A zero-fraud, student-first safety blueprint. Learn how our physical handover protocols, RBI-compliant escrow, identity badges, and anti-piracy policies protect your personal safety, books, and money.
        </p>

        {/* Quick Jump Bar */}
        <div className="pt-2 flex flex-wrap justify-center gap-2 text-xs font-semibold">
          <a
            href="#handover"
            className="px-3.5 py-1.5 rounded-full bg-white text-forest border border-warmGray-border hover:bg-forest-50 transition-colors flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-forest" />
            <span>1. Campus Handover Protocol</span>
          </a>
          <a
            href="#anti-scam"
            className="px-3.5 py-1.5 rounded-full bg-white text-terracotta border border-warmGray-border hover:bg-terracotta-50 transition-colors flex items-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-terracotta" />
            <span>2. Anti-Scam & UPI Rules</span>
          </a>
          <a
            href="#privacy"
            className="px-3.5 py-1.5 rounded-full bg-white text-charcoal border border-warmGray-border hover:bg-ivory transition-colors flex items-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5 text-forest" />
            <span>3. Privacy & Contact Masking</span>
          </a>
          <a
            href="#anti-piracy"
            className="px-3.5 py-1.5 rounded-full bg-white text-charcoal border border-warmGray-border hover:bg-ivory transition-colors flex items-center gap-1.5"
          >
            <Scale className="w-3.5 h-3.5 text-amber-700" />
            <span>4. Copyright Integrity</span>
          </a>
          <a
            href="#disputes"
            className="px-3.5 py-1.5 rounded-full bg-white text-charcoal border border-warmGray-border hover:bg-ivory transition-colors flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-700" />
            <span>5. Dispute Resolution</span>
          </a>
        </div>
      </div>

      {/* Critical Anti-Scam Alert Banner */}
      <section className="bg-amber-50 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-sm space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-amber-500 text-white rounded-2xl flex-shrink-0">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
              Golden Financial Safety Rule
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-amber-950 mt-0.5">
              You NEVER Need to Enter a UPI PIN or Scan a QR Code to RECEIVE Money
            </h2>
            <p className="text-xs sm:text-sm text-amber-900 mt-2 leading-relaxed">
              Fraudsters on public marketplaces frequently send victims a QR code saying: <em>&quot;Scan this QR code to claim your rental deposit or book sale payment.&quot;</em> <strong>Scanning a QR code or typing your UPI MPIN will DEDUCT money from your bank account, never credit it.</strong> All Pustak payments and deposit refunds are processed automatically by our RBI-compliant escrow engine directly into your bank.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Campus Handover Protocol */}
      <section id="handover" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex items-center gap-3 pb-6 border-b border-warmGray-border">
          <div className="p-3 bg-forest-50 text-forest rounded-2xl">
            <MapPin className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-forest uppercase tracking-wider block">
              Safety Pillar 01 • Physical Security
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
              The Campus Safe Handover Protocol
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          Physical book barters and student handovers should always take place in secure, populated educational environments. Never compromise on your personal safety for a book exchange.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-3">
            <div className="flex items-center gap-2 text-forest font-serif font-bold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Recommended Handover Locations</span>
            </div>
            <ul className="text-xs text-charcoal-500 space-y-2 list-disc list-inside leading-relaxed">
              <li><strong>University / College Central Library entrance:</strong> Always has security staff and CCTV cameras.</li>
              <li><strong>Campus Canteen or Food Court:</strong> Busy, daytime student hub with good lighting.</li>
              <li><strong>Metro Station Customer Care Counter:</strong> High-security monitored transit gate.</li>
              <li><strong>Hostel Warden Office or Gate 1 Reception:</strong> Controlled perimeter with campus security.</li>
            </ul>
          </div>

          <div className="p-6 bg-red-50/50 rounded-2xl border border-red-200 space-y-3">
            <div className="flex items-center gap-2 text-red-800 font-serif font-bold text-base">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span>Strictly Prohibited Locations</span>
            </div>
            <ul className="text-xs text-red-900 space-y-2 list-disc list-inside leading-relaxed">
              <li><strong>Private apartments, flats, or isolated hostel rooms:</strong> Never meet an unfamiliar individual in private residences.</li>
              <li><strong>Unlit alleys or empty parking lots after sunset:</strong> Decline if the counterparty insists on remote spots.</li>
              <li><strong>Vehicles or car parks:</strong> Never enter another person&apos;s vehicle for a book handover.</li>
            </ul>
          </div>
        </div>

        {/* 3-Minute Physical Inspection Checklist */}
        <div className="p-6 bg-forest-50/40 rounded-2xl border border-forest-200/80 space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-forest" />
            <h3 className="font-serif font-bold text-base text-forest-900">
              The 3-Minute Physical Inspection Checklist
            </h3>
          </div>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Take 3 uninterrupted minutes to verify the book before clicking confirm in the app:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="font-bold text-forest block">1. Spine & Binding</span>
              <p className="text-charcoal-400">Gently flex the spine. Ensure leaves and stitched sections aren&apos;t detaching.</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="font-bold text-forest block">2. Missing Pages</span>
              <p className="text-charcoal-400">Flip through key sections, index, and appendix to ensure no excised practice questions.</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="font-bold text-forest block">3. Annotations & Ink</span>
              <p className="text-charcoal-400">Check if previous owner markings match the listing condition (Pristine, Moderate, or Heavy).</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="font-bold text-forest block">4. Water / Damp Damage</span>
              <p className="text-charcoal-400">Ensure no warped wavy pages or mildew smells from moisture exposure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Anti-Scam & UPI Rules */}
      <section id="anti-scam" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex items-center gap-3 pb-6 border-b border-warmGray-border">
          <div className="p-3 bg-terracotta-50 text-terracotta rounded-2xl">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-terracotta uppercase tracking-wider block">
              Safety Pillar 02 • Financial Security
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
              Anti-Scam Guide: Recognizing Fraud on Classifieds
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          Fraud rings commonly target university students across OLX, Quikr, and social media groups. Pustak incorporates built-in defensive barriers, but you must remain vigilant against classic scam tactics:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="text-xs font-bold text-red-600 block uppercase">Red Flag #1</span>
            <h3 className="font-serif font-bold text-sm text-charcoal">&quot;Let&apos;s Chat on WhatsApp&quot;</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Fraudsters immediately attempt to move you away from Pustak into WhatsApp or Telegram to bypass our anti-phishing filters. Keep all communication inside Pustak messages.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="text-xs font-bold text-red-600 block uppercase">Red Flag #2</span>
            <h3 className="font-serif font-bold text-sm text-charcoal">&quot;Army / CISF Officer Transfer&quot;</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Scammers often impersonate military personnel claiming they are posted out-of-station and will send an &quot;Army courier&quot; asking you to pay advance insurance. This is 100% fake.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="text-xs font-bold text-red-600 block uppercase">Red Flag #3</span>
            <h3 className="font-serif font-bold text-sm text-charcoal">&quot;Refund QR Code Verification&quot;</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Anyone sending you a QR code claiming it will &quot;unlock your deposit&quot; or &quot;transfer advance payment&quot; is attempting to steal your funds. Never scan external QR codes.
            </p>
          </div>
        </div>

        <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex gap-3 items-center">
          <ShieldCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
          <div>
            <strong className="block font-semibold">Protected Escrow Guarantee</strong>
            <span>All rental security deposits and second-hand payments are held in escrow via Razorpay until both students digitally verify delivery. Funds are never released early to unverified parties.</span>
          </div>
        </div>
      </section>

      {/* 3. Privacy & Contact Masking */}
      <section id="privacy" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex items-center gap-3 pb-6 border-b border-warmGray-border">
          <div className="p-3 bg-forest-50 text-forest rounded-2xl">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-forest uppercase tracking-wider block">
              Safety Pillar 03 • Data Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
              Privacy by Design & Contact Masking
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          In strict compliance with India&apos;s <strong>Digital Personal Data Protection Act (DPDP Act, 2023)</strong>, Pustak enforces aggressive data minimization policies to shield student privacy:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <div className="p-2 bg-forest-50 text-forest rounded-lg w-fit">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="font-serif font-bold text-sm text-charcoal">Zero Continuous GPS</h3>
            <p className="text-charcoal-400 leading-relaxed">
              We never track real-time background location coordinates. We store only coarse city and optional campus locality voluntarily specified by you.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <div className="p-2 bg-forest-50 text-forest rounded-lg w-fit">
              <PhoneCall className="w-4 h-4" />
            </div>
            <h3 className="font-serif font-bold text-sm text-charcoal">Masked Phone Numbers</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Your personal telephone number and personal WhatsApp are never displayed on book listings. All coordination takes place via in-app messages.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <div className="p-2 bg-forest-50 text-forest rounded-lg w-fit">
              <UserCheck className="w-4 h-4" />
            </div>
            <h3 className="font-serif font-bold text-sm text-charcoal">Verified Academic Trust</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Students who verify their college domain (<code>.ac.in</code> / <code>.edu.in</code>) or upload valid student ID cards receive the Verified Student Badge.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Copyright Integrity */}
      <section id="anti-piracy" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex items-center gap-3 pb-6 border-b border-warmGray-border">
          <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl">
            <Scale className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
              Safety Pillar 04 • Legal & IP Protection
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
              Copyright Integrity & Zero Tolerance for Piracy
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          Pustak respects the intellectual property rights of academic authors, textbook publishers (NCERT, Pearson, Wiley, McGraw Hill, S. Chand), and educational institutions:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-3">
            <span className="font-bold text-emerald-800 block text-base font-serif">
              What IS Allowed on Pustak:
            </span>
            <ul className="text-xs text-emerald-900 space-y-2 list-disc list-inside leading-relaxed">
              <li>Genuine, lawfully purchased second-hand physical printed books (protected under the <strong>First-Sale Doctrine / Principle of Exhaustion</strong>).</li>
              <li>Loaning or bartering original textbook copies with fellow students.</li>
              <li>Original handwritten study notes personally authored by the student.</li>
              <li>Public domain or open educational license (CC-BY) texts.</li>
            </ul>
          </div>

          <div className="p-6 bg-red-50/50 rounded-2xl border border-red-200 space-y-3">
            <span className="font-bold text-red-800 block text-base font-serif">
              What is STRICTLY FORBIDDEN:
            </span>
            <ul className="text-xs text-red-900 space-y-2 list-disc list-inside leading-relaxed">
              <li>Commercial photocopies, spiral-bound Xerox reproductions, or counterfeit prints.</li>
              <li>Scanned textbook PDF links, Google Drive pirated syllabus folders, or torrents.</li>
              <li>Bootleg or cracked coaching institute modules (Allen, FIITJEE, Aakash, VisionIAS).</li>
              <li>Stolen university or public library property (with library catalog stamps).</li>
            </ul>
          </div>
        </div>

        <div className="p-4 bg-ivory rounded-xl border border-warmGray-border text-xs text-charcoal-400 flex items-center justify-between">
          <span>Are you a publisher or copyright owner wishing to file a takedown notice?</span>
          <Link
            href="/copyright"
            className="font-semibold text-forest hover:text-forest-600 flex items-center gap-1"
          >
            <span>Visit Copyright & Takedown Form</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 5. Dispute Resolution */}
      <section id="disputes" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex items-center gap-3 pb-6 border-b border-warmGray-border">
          <div className="p-3 bg-blue-50 text-blue-700 rounded-2xl">
            <HelpCircle className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
              Safety Pillar 05 • Fair Arbitration
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
              Dispute Resolution & Escrow Mediation
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          In rare events where a book condition is materially misrepresented or an item is not returned on time, Pustak provides a neutral, evidence-driven arbitration workflow:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-1">
            <span className="font-bold text-charcoal block">1. File Dispute</span>
            <p className="text-charcoal-400">Click &quot;Report Issue&quot; on the order within 48 hours of handover and attach photos.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-1">
            <span className="font-bold text-charcoal block">2. Escrow Freeze</span>
            <p className="text-charcoal-400">Funds and security deposits are automatically placed on hold while under review.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-1">
            <span className="font-bold text-charcoal block">3. 24h Review</span>
            <p className="text-charcoal-400">Pustak moderation reviews listing photos, handover chats, and condition evidence.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-1">
            <span className="font-bold text-charcoal block">4. Fair Settle</span>
            <p className="text-charcoal-400">Full refund, partial wear deduction, or return enforcement executed transparently.</p>
          </div>
        </div>

        {/* Emergency contact callout */}
        <div className="p-6 bg-charcoal text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif font-bold text-base">Need Immediate Assistance?</h4>
            <p className="text-xs text-charcoal-300">
              Our student safety and moderation response team reviews urgent complaints 7 days a week.
            </p>
          </div>
          <a
            href="mailto:safety@pustak.in"
            className="px-6 py-2.5 bg-forest text-white rounded-xl text-xs font-semibold hover:bg-forest-600 transition-colors flex items-center gap-2 flex-shrink-0"
          >
            <span>Email Trust & Safety: safety@pustak.in</span>
          </a>
        </div>
      </section>

      {/* Safety Pledge */}
      <div className="text-center pt-4 space-y-4">
        <h2 className="text-2xl font-serif font-bold text-charcoal">
          Join a Safe, Respectful Student Learning Community
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="px-8 py-3.5 bg-forest text-white font-semibold rounded-xl text-sm hover:bg-forest-600 transition-colors shadow-book flex items-center gap-2"
          >
            <span>Create Verified Account</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/how-it-works"
            className="px-8 py-3.5 bg-white border border-warmGray-border text-charcoal font-semibold rounded-xl text-sm hover:bg-ivory transition-colors shadow-sm"
          >
            Read How Pustak Works
          </Link>
        </div>
      </div>
    </div>
  );
}
