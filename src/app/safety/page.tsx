'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Users,
  AlertTriangle,
  ChevronRight,
  MapPin,
  FileText,
  Building2,
  Coffee,
  Train,
  Home,
  Car,
  Clock,
  Search,
  CheckCircle2,
  XCircle,
  Truck,
  QrCode,
  Phone,
  GraduationCap,
  Scale,
  Headphones,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

export default function SafetyPage() {
  const [activeSection, setActiveSection] = useState<string>('handover');

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-12 pb-16 bg-[#FDFBF7]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FAF8F2] to-[#FDFBF7] border-b border-warmGray-border/70 pt-8 pb-12 sm:pt-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5EF] border border-[#CDE5D7] text-xs font-semibold text-forest shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                <span>Trust, Escrow &amp; Community Protection</span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-charcoal tracking-tight leading-tight">
                Your Safety <span className="text-forest">Comes First.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm md:text-base text-charcoal-400 max-w-xl leading-relaxed">
                Safe book exchanges. Secure payments. Protected privacy.<br />
                A fair and trusted community for every student.
              </p>

              {/* 4 Feature Cards Row */}
              <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* 1 */}
                <div className="p-3 rounded-xl bg-white border border-warmGray-border/80 shadow-2xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF5EF] text-forest flex items-center justify-center mb-2">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs text-charcoal leading-tight">
                    Verified Student Community
                  </h4>
                  <p className="text-[10px] text-charcoal-400 mt-0.5 leading-snug">
                    College email / ID verification
                  </p>
                </div>

                {/* 2 */}
                <div className="p-3 rounded-xl bg-white border border-warmGray-border/80 shadow-2xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF5EF] text-forest flex items-center justify-center mb-2">
                    <Lock className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs text-charcoal leading-tight">
                    Secure Checkout
                  </h4>
                  <p className="text-[10px] text-charcoal-400 mt-0.5 leading-snug">
                    Payments and deposits protected with escrow
                  </p>
                </div>

                {/* 3 */}
                <div className="p-3 rounded-xl bg-white border border-warmGray-border/80 shadow-2xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF5EF] text-forest flex items-center justify-center mb-2">
                    <EyeOff className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs text-charcoal leading-tight">
                    Private Contact Details
                  </h4>
                  <p className="text-[10px] text-charcoal-400 mt-0.5 leading-snug">
                    Your personal information always stays private
                  </p>
                </div>

                {/* 4 */}
                <div className="p-3 rounded-xl bg-white border border-warmGray-border/80 shadow-2xs">
                  <div className="w-7 h-7 rounded-lg bg-[#EAF5EF] text-forest flex items-center justify-center mb-2">
                    <Users className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-xs text-charcoal leading-tight">
                    Fair Dispute Support
                  </h4>
                  <p className="text-[10px] text-charcoal-400 mt-0.5 leading-snug">
                    Student-first resolution with moderator support
                  </p>
                </div>
              </div>
            </div>

            {/* Right Graphic: Illustrated Hero Book Stack with Security Shield */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-[440px] flex items-center justify-center group bg-transparent">
                <img
                  src="/images/safety-hero-shield-books.svg"
                  alt="Protected academic book exchange - Same Books, New Opportunities"
                  className="w-full h-auto object-contain max-h-[270px] transform group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CRITICAL WARNING ALERT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFF9EE] border border-[#FDE1A8] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#FCE8BD] text-[#C76700] flex items-center justify-center flex-shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5 text-[#C76700]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="font-serif font-black text-sm sm:text-base text-[#803E00]">
                Never share your UPI PIN or scan a QR code to receive money
              </h3>
              <p className="text-xs text-[#8F4806] leading-relaxed">
                Fraudsters may ask for a QR code or your UPI PIN claiming to send a &quot;deposit&quot; or &quot;refund&quot;.{' '}
                <strong className="text-red-700 font-bold">You will lose money.</strong> All genuine payments on Pustak are processed securely through our escrow system.
              </p>
            </div>
          </div>

          <ChevronRight className="w-5 h-5 text-[#C76700] flex-shrink-0 hidden sm:block" />
        </div>
      </section>

      {/* 3. SECTION QUICK NAVIGATION JUMPERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => scrollTo('handover')}
            className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
              activeSection === 'handover'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Safe Handover</span>
          </button>

          <button
            onClick={() => scrollTo('scams')}
            className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
              activeSection === 'scams'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Avoid Scams</span>
          </button>

          <button
            onClick={() => scrollTo('privacy')}
            className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
              activeSection === 'privacy'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Privacy</span>
          </button>

          <button
            onClick={() => scrollTo('copyright')}
            className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
              activeSection === 'copyright'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Copyright</span>
          </button>

          <button
            onClick={() => scrollTo('disputes')}
            className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
              activeSection === 'disputes'
                ? 'bg-forest text-white shadow-xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Disputes</span>
          </button>
        </div>
      </section>

      {/* 4. SECTION 01: MEET SAFELY, EXCHANGE CONFIDENTLY */}
      <section id="handover" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-emerald-100 text-forest text-xs font-bold flex items-center justify-center flex-shrink-0">
              01
            </span>
            <div>
              <h2 className="font-serif font-black text-lg sm:text-xl text-charcoal">
                Meet safely, exchange confidently
              </h2>
              <p className="text-xs text-charcoal-400 mt-0.5">
                Follow our campus handover guidelines for a safe and smooth exchange.
              </p>
            </div>
          </div>

          {/* 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Column 1: Recommended */}
            <div className="p-5 rounded-2xl bg-[#F0F8F4] border border-[#D5EADF] space-y-4">
              <div className="flex items-center gap-2 text-forest">
                <CheckCircle2 className="w-4 h-4 text-forest" />
                <h3 className="font-bold text-xs sm:text-sm text-forest">
                  Recommended Handover Locations
                </h3>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-100/80 text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      University / College central library entrance
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      With security staff and CCTV cameras
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-100/80 text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Coffee className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Campus canteen or food court
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Public, well-lit and busy places
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-100/80 text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Train className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Metro station customer care counter
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      High-security monitored area
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-emerald-100/80 text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Hostel warden office or gate 1 reception
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Controlled campus entry with security
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Strictly Prohibited */}
            <div className="p-5 rounded-2xl bg-[#FFF2F2] border border-[#FCD5D5] space-y-4">
              <div className="flex items-center gap-2 text-red-700">
                <XCircle className="w-4 h-4 text-red-600" />
                <h3 className="font-bold text-xs sm:text-sm text-red-700">
                  Strictly Prohibited Locations
                </h3>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Home className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Private apartments, flats or isolated hostels
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Never meet unknown people at private residences
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Empty parking lots or remote areas
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Avoid dark or secluded places
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Car className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Vehicles or car parks
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Never enter another person&apos;s vehicle
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-rose-100 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      One-to-one meets late at night
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Prefer daytime, public locations only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: The 3-Minute Physical Inspection */}
            <div className="p-5 rounded-2xl bg-[#F7FAF8] border border-[#E3EDE7] space-y-4">
              <div>
                <div className="flex items-center gap-2 text-forest">
                  <Search className="w-4 h-4 text-forest" />
                  <h3 className="font-bold text-xs sm:text-sm text-forest">
                    The 3-Minute Physical Inspection
                  </h3>
                </div>
                <p className="text-[11px] text-charcoal-400 mt-0.5">
                  Quickly check the book before confirming in the app.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-forest text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Spine &amp; Binding
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Check for loose pages or damages.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-forest text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Missing Pages
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Flip through key sections and index.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-forest text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Annotations &amp; Ink
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Ensure the condition matches listing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-forest text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <h4 className="font-semibold text-xs text-charcoal">
                      Water / Damp Damage
                    </h4>
                    <p className="text-[11px] text-charcoal-400">
                      Check for stains, warped pages or smell.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION 02: SPOT THE SCAM BEFORE IT SPOTS YOU */}
      <section id="scams" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-emerald-100 text-forest text-xs font-bold flex items-center justify-center flex-shrink-0">
                02
              </span>
              <div>
                <h2 className="font-serif font-black text-lg sm:text-xl text-charcoal">
                  Spot the scam before it spots you
                </h2>
                <p className="text-xs text-charcoal-400 mt-0.5">
                  Be aware of common fraud tactics used on OLX, Quikr, WhatsApp and social media groups.
                </p>
              </div>
            </div>

            <button
              onClick={() => scrollTo('disputes')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-warmGray-border hover:bg-ivory text-charcoal flex items-center gap-1 transition-colors self-start sm:self-auto"
            >
              <span>Stay Alert, Stay Safe</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3 Scam Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Scam 1 */}
            <div className="p-5 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-charcoal">
                    &quot;Let&apos;s chat on WhatsApp&quot;
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-1 leading-relaxed">
                    Scammers try to move you off-platform to bypass our safety system.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FFF2F2] border border-[#FCD5D5] flex items-start gap-2.5 text-xs text-red-800">
                <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong>Don&apos;t</strong> share your personal number or continue the conversation outside Pustak.
                </p>
              </div>
            </div>

            {/* Scam 2 */}
            <div className="p-5 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 text-red-600 flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-charcoal">
                    Fake Courier / Advance Fee
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-1 leading-relaxed">
                    Scammers pose as courier agents or officers and ask for advance payments.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FFF2F2] border border-[#FCD5D5] flex items-start gap-2.5 text-xs text-red-800">
                <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong>Don&apos;t</strong> pay any &quot;shipping fee&quot;, &quot;verification charge&quot; or &quot;insurance&quot; for receiving a book.
                </p>
              </div>
            </div>

            {/* Scam 3 */}
            <div className="p-5 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-rose-100 text-red-600 flex items-center justify-center">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-charcoal">
                    UPI / QR Code Refund Scam
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-1 leading-relaxed">
                    Fraudsters may ask you to scan a QR code to &quot;receive&quot; a refund or deposit.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FFF2F2] border border-[#FCD5D5] flex items-start gap-2.5 text-xs text-red-800">
                <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="leading-snug">
                  <strong>Don&apos;t</strong> scan any QR code or enter your <strong>UPI PIN</strong>. You will lose money.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION 03: YOUR PRIVACY STAYS YOURS */}
      <section id="privacy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-emerald-100 text-forest text-xs font-bold flex items-center justify-center flex-shrink-0">
              03
            </span>
            <div>
              <h2 className="font-serif font-black text-lg sm:text-xl text-charcoal">
                Your privacy stays yours
              </h2>
              <p className="text-xs text-charcoal-400 mt-0.5">
                We follow strict data protection practices as per India&apos;s DPDPA Act, 2023.
              </p>
            </div>
          </div>

          {/* 3 Privacy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1 */}
            <div className="p-5 rounded-2xl bg-[#F7FAF8] border border-[#E3EDE7] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-forest flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-charcoal mb-1">
                  Masked Contact Details
                </h3>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  Your phone number and personal WhatsApp are never shared directly. All communication happens in-app.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-5 rounded-2xl bg-[#F7FAF8] border border-[#E3EDE7] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-forest flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-charcoal mb-1">
                  Approximate Location Only
                </h3>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  We show only your city and campus area. Real-time or exact location is never shared.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-5 rounded-2xl bg-[#F7FAF8] border border-[#E3EDE7] flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-forest flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-charcoal mb-1">
                  Verified Student Badge
                </h3>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  Users can verify using their college domain email (.ac.in / .edu.in) or upload a valid student ID.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SECTION 04: RESPECT CREATORS AND ORIGINAL BOOKS */}
      <section id="copyright" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-emerald-100 text-forest text-xs font-bold flex items-center justify-center flex-shrink-0">
              04
            </span>
            <div>
              <h2 className="font-serif font-black text-lg sm:text-xl text-charcoal">
                Respect creators and original books
              </h2>
              <p className="text-xs text-charcoal-400 mt-0.5">
                We support legal and ethical exchange of academic books.
              </p>
            </div>
          </div>

          {/* 2 Columns: Allowed vs Forbidden */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Allowed */}
            <div className="p-5 rounded-2xl bg-[#F0F8F4] border border-[#D5EADF] space-y-3">
              <div className="flex items-center gap-2 text-forest pb-1 border-b border-[#D5EADF]/60">
                <CheckCircle2 className="w-4 h-4 text-forest" />
                <h3 className="font-bold text-xs sm:text-sm text-forest">
                  What is Allowed on Pustak
                </h3>
              </div>

              <ul className="space-y-2.5 pt-1 text-xs text-charcoal">
                <li className="flex items-start gap-2">
                  <span className="text-forest font-bold">✓</span>
                  <span>Genuine, lawfully purchased physical textbooks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-forest font-bold">✓</span>
                  <span>Sharing or borrowing academic books with fellow students</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-forest font-bold">✓</span>
                  <span>Original handwritten notes (your own)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-forest font-bold">✓</span>
                  <span>Public domain or open educational resources (e.g. NCERT)</span>
                </li>
              </ul>
            </div>

            {/* Strictly Forbidden */}
            <div className="p-5 rounded-2xl bg-[#FFF2F2] border border-[#FCD5D5] space-y-3">
              <div className="flex items-center gap-2 text-red-700 pb-1 border-b border-[#FCD5D5]/60">
                <XCircle className="w-4 h-4 text-red-600" />
                <h3 className="font-bold text-xs sm:text-sm text-red-700">
                  What is Strictly Forbidden
                </h3>
              </div>

              <ul className="space-y-2.5 pt-1 text-xs text-charcoal">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">✕</span>
                  <span>Commercial photocopies or scanned PDFs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">✕</span>
                  <span>Bootleg or pirated coaching materials (Allen, FIITJEE, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">✕</span>
                  <span>Scanned textbook links, Google Drive folders or torrents</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">✕</span>
                  <span>Stolen university or library property</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 font-bold">✕</span>
                  <span>Resale of counterfeit or illegal prints</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SECTION 05: WHEN SOMETHING GOES WRONG, WE HELP */}
      <section id="disputes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-emerald-100 text-forest text-xs font-bold flex items-center justify-center flex-shrink-0">
                05
              </span>
              <div>
                <h2 className="font-serif font-black text-lg sm:text-xl text-charcoal">
                  When something goes wrong, we help
                </h2>
                <p className="text-xs text-charcoal-400 mt-0.5">
                  Our neutral, evidence-driven dispute resolution process ensures a fair outcome.
                </p>
              </div>
            </div>

            <Link
              href="/safety#disputes"
              className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-warmGray-border hover:bg-ivory text-charcoal flex items-center gap-1 transition-colors self-start sm:self-auto"
            >
              <span>Read Full Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4 Process Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {/* Step 1 */}
            <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex items-start gap-3 relative">
              <div className="w-9 h-9 rounded-full bg-[#FFF0E9] text-[#C75D35] flex items-center justify-center flex-shrink-0 mt-0.5">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                  1. File a Report
                </h4>
                <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                  Open a dispute with photos and details in the app.
                </p>
              </div>
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-charcoal-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex items-start gap-3 relative">
              <div className="w-9 h-9 rounded-full bg-[#FFF0E9] text-[#C75D35] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                  2. Escrow Freeze
                </h4>
                <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                  Funds are held securely during the review.
                </p>
              </div>
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-charcoal-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex items-start gap-3 relative">
              <div className="w-9 h-9 rounded-full bg-[#FFF0E9] text-[#C75D35] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                  3. Team Review
                </h4>
                <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                  Our moderators verify evidence from both sides.
                </p>
              </div>
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-charcoal-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-4 rounded-2xl bg-[#FCFAF6] border border-warmGray-border/80 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#EAF3FD] text-[#2970C4] flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                  4. Fair Resolution
                </h4>
                <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                  Refund, partial refund or return enforcement.
                </p>
              </div>
            </div>
          </div>

          {/* Urgent Assistance Banner inside Section 5 */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#123E2A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center flex-shrink-0">
                <Headphones className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-white">
                  Need Immediate Assistance?
                </h3>
                <p className="text-xs text-forest-100 mt-0.5">
                  Our student safety team reviews urgent complaints and responds as quickly as possible.
                </p>
              </div>
            </div>

            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-white hover:bg-forest-50 text-forest text-xs font-semibold shadow-xs transition-colors self-start sm:self-auto flex items-center gap-1.5"
            >
              <span>Report a Safety Concern</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. BOTTOM CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF7F2] border border-[#CEEBD9] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          {/* Left: Stack of Books with leaves */}
          <div className="flex items-center gap-5">
            <div className="w-20 sm:w-24 flex-shrink-0">
              <img
                src="/images/safety-cta-books.svg"
                alt="Safe academic book exchange"
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="space-y-1">
              <h2 className="font-serif font-black text-lg sm:text-xl md:text-2xl text-charcoal">
                A safer way to share knowledge.
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-400 max-w-lg leading-relaxed">
                Join a respectful student community built on trust, safety and equal opportunities.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0 z-10">
            <Link
              href="/register"
              className="px-5 py-2.5 rounded-full bg-forest hover:bg-forest-600 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Create a Student Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/explore"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-ivory text-charcoal border border-warmGray-border text-xs font-semibold shadow-2xs transition-colors"
            >
              Explore Books
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
