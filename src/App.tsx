/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Activity,
  HeartPulse,
  Smile,
  Stethoscope,
  Globe,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Phone,
  MapPin,
  Clock,
  Send,
  ChevronRight,
  Menu,
  X,
  Star,
  User,
  Info,
  CalendarDays,
  FileText,
  BadgeCheck,
  Check,
  Plus
} from 'lucide-react';
import {
  SERVICES,
  DOCTORS,
  DEFAULT_REVIEWS,
  CLINIC_INFO,
  TRANSLATIONS,
  Service,
  Doctor,
  Review
} from './data';

export default function App() {
  // Localization State
  const [isArabic, setIsArabic] = useState<boolean>(false);
  const t = isArabic ? TRANSLATIONS.ar : TRANSLATIONS.en;

  // Navigation and Interactive State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Selected Doctor for detail modal
  const [selectedDocModal, setSelectedDocModal] = useState<Doctor | null>(null);

  // Stateful Testimonials
  const [reviews, setReviews] = useState<Review[]>(DEFAULT_REVIEWS);
  const [newReview, setNewReview] = useState({
    author: '',
    rating: 5,
    commentEn: '',
    commentAr: ''
  });
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  // Active Clinic Status
  const [isClinicOpen, setIsClinicOpen] = useState<boolean>(true);

  // Booking Wizard States
  const [bookingStep, setBookingStep] = useState<number>(1);
  const [bookingService, setBookingService] = useState<Service | null>(null);
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | 'any' | null>(null);
  const [bookingDate, setBookingDate] = useState<Date | null>(null);
  const [bookingTime, setBookingTime] = useState<string>('');
  
  // Patient details form
  const [patientDetails, setPatientDetails] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  
  // Validation & Loading
  const [bookingError, setBookingError] = useState<string>('');
  const [bookingLoading, setBookingLoading] = useState<boolean>(false);
  const [completedTicket, setCompletedTicket] = useState<{
    ticketId: string;
    serviceName: string;
    doctorName: string;
    dateStr: string;
    timeStr: string;
    patientName: string;
    price: string;
  } | null>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    msg: ''
  });
  const [contactLoading, setContactLoading] = useState<boolean>(false);
  const [contactSuccess, setContactSuccess] = useState<boolean>(false);

  // Sync dir and lang with state
  useEffect(() => {
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = isArabic ? 'ar' : 'en';
  }, [isArabic]);

  // Check clinic status on mount
  useEffect(() => {
    const checkStatus = () => {
      const dateObj = new Date();
      const day = dateObj.getDay(); // 0: Sun, 5: Fri
      const hour = dateObj.getHours();
      
      const isOpenDay = day !== 5; // Saturday to Thursday (Friday is 5)
      const isOpenHour = hour >= 9 && hour < 21; // 9:00 AM - 9:00 PM
      setIsClinicOpen(isOpenDay && isOpenHour);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  // Next 7 available calendar days (skipping Fridays)
  const getNextClinicDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      if (d.getDay() !== 5) { // Skip Friday
        days.push(d);
      }
      if (days.length === 7) break;
    }
    return days;
  };

  const clinicDays = getNextClinicDays();

  const TIME_SLOTS = [
    "09:30 AM", "11:00 AM", "12:30 PM", 
    "02:00 PM", "03:30 PM", "05:00 PM", 
    "06:30 PM", "08:00 PM"
  ];

  // Helper date formatter
  const formatDate = (date: Date) => {
    const daysEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"];
    const daysAr = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "السبت", "الأحد"];
    
    // Correct index maps
    const dayIndices = [0, 1, 2, 3, 4, 6, 0]; // Saturday is 6, Friday skipped
    const dayName = isArabic ? daysAr[date.getDay()] : daysEn[date.getDay()];
    
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthsAr = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    
    const monthName = isArabic ? monthsAr[date.getMonth()] : monthsEn[date.getMonth()];
    const dayNum = date.getDate();
    
    return isArabic 
      ? `${dayName}، ${dayNum} ${monthName}` 
      : `${dayName}, ${monthName} ${dayNum}`;
  };

  // Helper time slot formatter
  const formatTimeSlot = (time: string) => {
    if (!isArabic) return time;
    return time
      .replace("AM", "ص")
      .replace("PM", "م")
      .replace("09:30", "٠٩:٣٠")
      .replace("11:00", "١١:٠٠")
      .replace("12:30", "١٢:٣٠")
      .replace("02:00", "٠٢:٠٠")
      .replace("03:30", "٠٣:٣٠")
      .replace("05:00", "٠٥:٠٠")
      .replace("06:30", "٠٦:٣٠")
      .replace("08:00", "٠٨:٠٠");
  };

  // Handle direct treatment selecting and switching to booking wizard
  const handleSelectService = (service: Service) => {
    setBookingService(service);
    setBookingStep(2); // Jump to choose doctor step
    setActiveTab('book');
    const bookSec = document.getElementById('booking-section');
    if (bookSec) {
      bookSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Nav scroll helper
  const navigateToSection = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    
    if (tabId === 'book') {
      const el = document.getElementById('booking-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById(tabId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Form submission for review
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.commentEn.trim()) {
      return;
    }

    const reviewObj: Review = {
      id: `r-custom-${Date.now()}`,
      author: newReview.author,
      rating: newReview.rating,
      commentEn: newReview.commentEn,
      commentAr: newReview.commentAr || newReview.commentEn, // Fallback
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([reviewObj, ...reviews]);
    setNewReview({ author: '', rating: 5, commentEn: '', commentAr: '' });
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 5000);
  };

  // Secure Message Contact Submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.msg) {
      return;
    }
    setContactLoading(true);
    setTimeout(() => {
      setContactLoading(false);
      setContactSuccess(true);
      setContactForm({ name: '', email: '', phone: '', msg: '' });
      setTimeout(() => setContactSuccess(false), 6000);
    }, 1500);
  };

  // Booking Wizard navigation & triggers
  const handleBookingNext = () => {
    setBookingError('');
    if (bookingStep === 1 && !bookingService) {
      setBookingError(isArabic ? 'الرجاء اختيار نوع العلاج أولاً' : 'Please select a treatment service first');
      return;
    }
    if (bookingStep === 2 && !bookingDoctor) {
      setBookingError(isArabic ? 'الرجاء اختيار طبيب الأسنان أولاً' : 'Please select a doctor or choose first available');
      return;
    }
    if (bookingStep === 3 && (!bookingDate || !bookingTime)) {
      setBookingError(isArabic ? 'الرجاء اختيار التاريخ ووقت الجلسة' : 'Please select both date and time slot');
      return;
    }
    setBookingStep((prev) => prev + 1);
  };

  const handleBookingBack = () => {
    setBookingError('');
    setBookingStep((prev) => Math.max(1, prev - 1));
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');
    
    if (!patientDetails.name.trim()) {
      setBookingError(isArabic ? 'الرجاء إدخال الاسم الكامل' : 'Please enter your full name');
      return;
    }
    if (!patientDetails.email.trim() || !patientDetails.email.includes('@')) {
      setBookingError(isArabic ? 'الرجاء إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }
    if (!patientDetails.phone.trim()) {
      setBookingError(isArabic ? 'الرجاء إدخال رقم الجوال' : 'Please enter your phone number');
      return;
    }

    setBookingLoading(true);
    
    // Simulate real database insertion and ticket generator
    setTimeout(() => {
      const generatedId = `LMN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      
      let docNameStr = '';
      if (bookingDoctor === 'any') {
        docNameStr = isArabic ? 'الطبيب المتاح أولاً' : 'First Available Practitioner';
      } else if (bookingDoctor) {
        docNameStr = isArabic ? bookingDoctor.nameAr : bookingDoctor.nameEn;
      }

      setCompletedTicket({
        ticketId: generatedId,
        serviceName: isArabic ? bookingService!.nameAr : bookingService!.nameEn,
        doctorName: docNameStr,
        dateStr: formatDate(bookingDate!),
        timeStr: formatTimeSlot(bookingTime),
        patientName: patientDetails.name,
        price: isArabic ? bookingService!.priceAr : bookingService!.priceEn
      });
      
      setBookingLoading(false);
      // Clean up inputs for next booking
      setBookingStep(5);
    }, 2000);
  };

  const resetBookingFlow = () => {
    setBookingStep(1);
    setBookingService(null);
    setBookingDoctor(null);
    setBookingDate(null);
    setBookingTime('');
    setPatientDetails({ name: '', email: '', phone: '', notes: '' });
    setCompletedTicket(null);
    setBookingError('');
  };

  // Helper render of Service Icon
  const renderServiceIcon = (iconName: string) => {
    const iconClass = "w-7 h-7 text-[#0d9488]";
    switch (iconName) {
      case "Sparkles": return <Sparkles className={iconClass} />;
      case "ShieldCheck": return <ShieldCheck className={iconClass} />;
      case "Activity": return <Activity className={iconClass} />;
      case "HeartPulse": return <HeartPulse className={iconClass} />;
      case "Smile": return <Smile className={iconClass} />;
      case "Stethoscope": return <Stethoscope className={iconClass} />;
      default: return <Sparkles className={iconClass} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans selection:bg-[#0d9488]/20 selection:text-[#0d9488]">
      
      {/* Clinic Emergency Alert Ribbon */}
      <div className="bg-[#0c1e36] text-white text-xs py-2 px-4 transition-all border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className={`inline-block w-2.5 h-2.5 rounded-full ${isClinicOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
            <span className="font-medium">
              {isClinicOpen ? t.conStatusOpen : t.conStatusClosed} — {isArabic ? CLINIC_INFO.workingHoursAr : CLINIC_INFO.workingHoursEn}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center gap-1 hover:text-[#0d9488] transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr" className="font-mono">{CLINIC_INFO.phone}</span>
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-amber-400 font-medium">
              <span>{t.conEmergency}:</span>
              <a href={`tel:${CLINIC_INFO.emergencyPhone}`} dir="ltr" className="font-mono hover:underline">{CLINIC_INFO.emergencyPhone}</a>
            </span>
          </div>
        </div>
      </div>

      {/* Main Luxury Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          
          {/* Clinic Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateToSection('home')}>
            <div className="bg-gradient-to-tr from-[#0c1e36] to-[#0d9488] p-2.5 rounded-xl shadow-md text-white">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight font-display bg-gradient-to-r from-[#0c1e36] via-[#112d52] to-[#0d9488] bg-clip-text text-transparent">
                {t.brandName}
              </span>
              <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-mono">
                {isArabic ? 'طب الأسنان المجهري التجميلي' : 'Microscopic Aesthetic Dentistry'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => navigateToSection('home')} 
              className={`text-sm font-semibold transition-colors py-1 relative ${activeTab === 'home' ? 'text-[#0d9488]' : 'text-slate-600 hover:text-slate-900'}`}
            >
              {t.navHome}
              {activeTab === 'home' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0d9488] rounded-full"></span>}
            </button>
            <button 
              onClick={() => navigateToSection('services')} 
              className={`text-sm font-semibold transition-colors py-1 relative ${activeTab === 'services' ? 'text-[#0d9488]' : 'text-slate-600 hover:text-[#0d9488]'}`}
            >
              {t.navServices}
              {activeTab === 'services' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0d9488] rounded-full"></span>}
            </button>
            <button 
              onClick={() => navigateToSection('doctors')} 
              className={`text-sm font-semibold transition-colors py-1 relative ${activeTab === 'doctors' ? 'text-[#0d9488]' : 'text-slate-600 hover:text-[#0d9488]'}`}
            >
              {t.navDoctors}
              {activeTab === 'doctors' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0d9488] rounded-full"></span>}
            </button>
            <button 
              onClick={() => navigateToSection('reviews')} 
              className={`text-sm font-semibold transition-colors py-1 relative ${activeTab === 'reviews' ? 'text-[#0d9488]' : 'text-slate-600 hover:text-[#0d9488]'}`}
            >
              {t.navReviews}
              {activeTab === 'reviews' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0d9488] rounded-full"></span>}
            </button>
            <button 
              onClick={() => navigateToSection('contact')} 
              className={`text-sm font-semibold transition-colors py-1 relative ${activeTab === 'contact' ? 'text-[#0d9488]' : 'text-slate-600 hover:text-[#0d9488]'}`}
            >
              {t.navContact}
              {activeTab === 'contact' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0d9488] rounded-full"></span>}
            </button>
          </nav>

          {/* Quick Controls */}
          <div className="flex items-center gap-3">
            
            {/* Language Toggle */}
            <button
              onClick={() => setIsArabic(!isArabic)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all text-xs font-semibold cursor-pointer"
              title="Switch Language / تغيير اللغة"
              id="lang-toggle-btn"
            >
              <Globe className="w-4 h-4 text-slate-500" />
              <span>{isArabic ? "English" : "العربية"}</span>
            </button>

            {/* Quick Reservation Button */}
            <button
              onClick={() => navigateToSection('book')}
              className="hidden sm:flex items-center gap-2 bg-[#0d9488] hover:bg-[#0b7a70] text-white px-5 py-2 rounded-xl shadow-sm transition-all text-sm font-semibold cursor-pointer"
              id="header-booking-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.navBookNow}</span>
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 shadow-inner">
            <button 
              onClick={() => navigateToSection('home')} 
              className="block w-full text-start px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-[#0d9488] rounded-lg text-sm font-medium transition-colors"
            >
              {t.navHome}
            </button>
            <button 
              onClick={() => navigateToSection('services')} 
              className="block w-full text-start px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-[#0d9488] rounded-lg text-sm font-medium transition-colors"
            >
              {t.navServices}
            </button>
            <button 
              onClick={() => navigateToSection('doctors')} 
              className="block w-full text-start px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-[#0d9488] rounded-lg text-sm font-medium transition-colors"
            >
              {t.navDoctors}
            </button>
            <button 
              onClick={() => navigateToSection('reviews')} 
              className="block w-full text-start px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-[#0d9488] rounded-lg text-sm font-medium transition-colors"
            >
              {t.navReviews}
            </button>
            <button 
              onClick={() => navigateToSection('contact')} 
              className="block w-full text-start px-3 py-2 text-slate-700 hover:bg-slate-50 hover:text-[#0d9488] rounded-lg text-sm font-medium transition-colors"
            >
              {t.navContact}
            </button>
            <button 
              onClick={() => navigateToSection('book')}
              className="w-full flex items-center justify-center gap-2 bg-[#0d9488] text-white py-2.5 rounded-xl shadow-sm font-semibold text-sm transition-colors"
              id="mobile-book-now-btn"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.navBookNow}</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="pb-16">

        {/* Home View / Combined Sections */}
        <div id="home">
          
          {/* Hero Section */}
          <section className="relative overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-white pt-12 pb-24 px-4 sm:px-6">
            
            {/* Visual background accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0d9488]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#0c1e36]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              
              {/* Left Column: Localized Content */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
                
                {/* Premium Gold Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-800 border border-amber-500/25 text-xs font-semibold uppercase tracking-wider mx-auto lg:mx-0">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{t.heroBadge}</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display text-[#0c1e36] leading-tight md:leading-[1.15]">
                  {t.heroTitle}
                </h1>

                {/* Subtitle */}
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  {t.heroSubtitle}
                </p>

                {/* Primary CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <button
                    onClick={() => navigateToSection('book')}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0c1e36] hover:bg-[#112d52] text-white px-8 py-4 rounded-2xl font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <span>{t.heroBtnBook}</span>
                    {isArabic ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => navigateToSection('services')}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-8 py-4 rounded-2xl font-bold shadow-sm transition-all cursor-pointer"
                  >
                    <span>{t.heroBtnExplore}</span>
                  </button>
                </div>

                {/* Mini Stat Badges */}
                <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200/60 max-w-lg mx-auto lg:mx-0">
                  <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 text-center">
                    <span className="block text-xl sm:text-2xl font-bold text-[#0c1e36] font-mono">12K+</span>
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">{t.heroStatHappy}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 text-center">
                    <span className="block text-xl sm:text-2xl font-bold text-[#0d9488] font-mono">100%</span>
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">{t.heroStatPainFree}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-100 text-center">
                    <span className="block text-xl sm:text-2xl font-bold text-[#0d9488] font-mono">3+</span>
                    <span className="text-[10px] sm:text-xs text-slate-500 font-medium">{t.heroStatSpecialists}</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Premium Visual Glassmorphic Mockup */}
              <div className="lg:col-span-5 relative">
                
                {/* Image Card Backdrop Glow */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#0d9488] to-[#0c1e36] rounded-3xl blur-md opacity-20" />
                
                {/* Main Hero Card */}
                <div className="relative bg-white border border-slate-100 rounded-3xl p-6 shadow-xl space-y-6">
                  
                  {/* Visual Header of medical card */}
                  <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse"></div>
                      <span className="text-xs font-mono font-bold tracking-wider text-slate-400">LUMINA CLINICAL ID</span>
                    </div>
                    <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                      {isArabic ? 'نظام رقمي بالكامل' : '100% Digital Workflow'}
                    </span>
                  </div>

                  {/* High Quality Unsplash Dental Imagery */}
                  <div className="relative h-64 rounded-2xl overflow-hidden shadow-inner group">
                    <img 
                      src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop" 
                      alt="Modern Dental Operatory" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-4">
                      <div className="text-white text-xs space-y-1">
                        <p className="font-bold text-sm">{isArabic ? 'تقنيات علاج بدون حفر ولا ألم' : 'Zero-Drill No-Anxiety Cavity Therapy'}</p>
                        <p className="opacity-85">{isArabic ? 'غرف علاجية هادئة مصممة لراحتك التامة' : 'Soothing treatment suites with VR headset setups'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Inside Card */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-start gap-2.5">
                      <div className="p-1 rounded bg-[#0d9488]/10 text-[#0d9488] mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-800">{isArabic ? 'مجاهر Carl Zeiss' : 'Zeiss Micro-dentistry'}</p>
                        <p className="text-[10px] text-slate-500">{isArabic ? 'دقة فائقة متناهية' : 'Maximum clinical detail'}</p>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-start gap-2.5">
                      <div className="p-1 rounded bg-[#0d9488]/10 text-[#0d9488] mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold text-slate-800">{isArabic ? 'تصوير ثلاثي أبعاد' : '3D CBCT Scans'}</p>
                        <p className="text-[10px] text-slate-500">{isArabic ? 'تشخيص فوري آمن' : '90% Less radiation dose'}</p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Floating doctor testimonial card */}
                <div className="absolute -bottom-8 -inline-block right-4 sm:-right-8 bg-white border border-slate-100 rounded-2xl p-3.5 shadow-lg max-w-xs flex items-center gap-3">
                  <img 
                    src={DOCTORS[0].image} 
                    alt="Dr. Marcus" 
                    className="w-10 h-10 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <Star className="w-3 h-3 fill-amber-400" />
                      <Star className="w-3 h-3 fill-amber-400" />
                      <Star className="w-3 h-3 fill-amber-400" />
                      <Star className="w-3 h-3 fill-amber-400" />
                    </div>
                    <p className="text-[11px] font-bold text-[#0c1e36]">
                      {isArabic ? "د. ماركوس: 'نصمم ابتسامتك في ٣ أبعاد'" : "Dr. Marcus: 'Try your new smile in 3D'"}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* Quick Innovative Features / Value Proposition */}
          <section className="py-16 bg-white border-y border-slate-100 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-[#0c1e36]">
                  {t.featTitle}
                </h2>
                <div className="w-16 h-1 bg-[#0d9488] mx-auto mt-3 rounded-full" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Feature 1 */}
                <div className="bg-slate-50/50 hover:bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0d9488]/10 text-[#0d9488] flex items-center justify-center mb-4">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0c1e36] mb-2">{t.featLaser}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{t.featLaserDesc}</p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="bg-slate-50/50 hover:bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0d9488]/10 text-[#0d9488] flex items-center justify-center mb-4">
                      <Stethoscope className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0c1e36] mb-2">{t.featMicro}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{t.featMicroDesc}</p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="bg-slate-50/50 hover:bg-white p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0d9488]/10 text-[#0d9488] flex items-center justify-center mb-4">
                      <Activity className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0c1e36] mb-2">{t.featMockup}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{t.featMockupDesc}</p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Signature Treatments (Services) Section */}
          <section id="services" className="py-20 bg-[#f8fafc] px-4 sm:px-6 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              
              <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-bold text-[#0d9488] tracking-widest uppercase">
                  {isArabic ? 'باقة من الخدمات الفاخرة' : 'Signature Dental Disciplines'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0c1e36]">
                  {t.servTitle}
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
                  {t.servSubtitle}
                </p>
                <div className="w-16 h-1 bg-[#0d9488] mx-auto rounded-full" />
              </div>

              {/* Grid Layout of Services */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.map((service) => (
                  <div 
                    key={service.id}
                    id={`service-card-${service.id}`}
                    className="bg-white border border-slate-100 hover:border-[#0d9488]/30 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      {/* Icon & Title Row */}
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 rounded-xl bg-[#0d9488]/10 text-[#0d9488]">
                          {renderServiceIcon(service.icon)}
                        </div>
                        <span className="text-xs font-bold bg-[#0d9488]/5 text-[#0d9488] px-2.5 py-1 rounded-full">
                          {isArabic ? service.durationAr : service.durationEn}
                        </span>
                      </div>

                      {/* Service Names */}
                      <h3 className="text-lg sm:text-xl font-bold text-[#0c1e36] group-hover:text-[#0d9488] transition-colors mb-2">
                        {isArabic ? service.nameAr : service.nameEn}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-slate-500 leading-relaxed mb-6">
                        {isArabic ? service.descAr : service.descEn}
                      </p>
                    </div>

                    {/* Footer Row: Investment and Reservation Action */}
                    <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t.servPrice}</span>
                        <span className="text-base font-extrabold text-[#0c1e36] font-mono">
                          {isArabic ? service.priceAr : service.priceEn}
                        </span>
                      </div>
                      
                      <button
                        onClick={() => handleSelectService(service)}
                        className="flex items-center gap-1 bg-[#0c1e36] hover:bg-[#0d9488] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
                      >
                        <span>{t.servBtnBook}</span>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isArabic ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* Expert Artisans (Doctors Profiles) Section */}
          <section id="doctors" className="py-20 bg-white px-4 sm:px-6 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              
              <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-bold text-[#0d9488] tracking-widest uppercase">
                  {isArabic ? 'خبرات أكاديمية بمستويات عالمية' : 'Accredited Medical Experts'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0c1e36]">
                  {t.docTitle}
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
                  {t.docSubtitle}
                </p>
                <div className="w-16 h-1 bg-[#0d9488] mx-auto rounded-full" />
              </div>

              {/* Doctors Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {DOCTORS.map((doc) => (
                  <div 
                    key={doc.id}
                    id={`doctor-card-${doc.id}`}
                    className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                  >
                    <div>
                      {/* Doctor Image & Overlay badge */}
                      <div className="relative h-72 overflow-hidden bg-slate-200">
                        <img 
                          src={doc.image} 
                          alt={doc.nameEn} 
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
                          <span className="bg-white/95 backdrop-blur-xs text-[#0c1e36] text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                            {t.docExp}: {isArabic ? doc.experienceAr : doc.experienceEn}
                          </span>
                          <span className="bg-[#0c1e36]/90 backdrop-blur-xs text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-xs">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            <span className="font-mono">{doc.rating}</span>
                          </span>
                        </div>
                      </div>

                      {/* Doctor Info */}
                      <div className="p-6">
                        <span className="block text-[11px] font-bold text-[#0d9488] uppercase tracking-wider mb-1">
                          {isArabic ? doc.roleAr : doc.roleEn}
                        </span>
                        <h3 className="text-xl font-extrabold text-[#0c1e36] mb-3">
                          {isArabic ? doc.nameAr : doc.nameEn}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                          {isArabic ? doc.bioAr : doc.bioEn}
                        </p>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="p-6 pt-0 border-t border-slate-100/60 mt-auto flex items-center justify-between gap-3">
                      <button
                        onClick={() => setSelectedDocModal(doc)}
                        className="flex-1 text-center bg-white hover:bg-slate-50 border border-slate-200 text-[#0c1e36] py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        {t.docBtnBio}
                      </button>
                      <button
                        onClick={() => {
                          setBookingDoctor(doc);
                          setBookingStep(3); // Date/time Selection
                          setActiveTab('book');
                          document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-[#0d9488] hover:bg-[#0b7a70] text-white p-2.5 rounded-xl shadow-xs transition-colors cursor-pointer"
                        title={isArabic ? 'حجز موعد فوري مع هذا الطبيب' : 'Book immediate session with this doctor'}
                      >
                        <Calendar className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </section>

          {/* Bio Drawer / Modal */}
          {selectedDocModal && (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs" id="doctor-bio-modal">
              <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-100">
                
                {/* Modal close button */}
                <button 
                  onClick={() => setSelectedDocModal(null)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 cursor-pointer"
                  aria-label="Close Bio"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Bio Header */}
                  <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center pb-6 border-b border-slate-100">
                    <img 
                      src={selectedDocModal.image} 
                      alt={selectedDocModal.nameEn} 
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-xs font-bold text-[#0d9488] uppercase tracking-wider block mb-1">
                        {isArabic ? selectedDocModal.roleAr : selectedDocModal.roleEn}
                      </span>
                      <h3 className="text-2xl font-black text-[#0c1e36]">
                        {isArabic ? selectedDocModal.nameAr : selectedDocModal.nameEn}
                      </h3>
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        {t.docExp}: {isArabic ? selectedDocModal.experienceAr : selectedDocModal.experienceEn} | ⭐ {selectedDocModal.rating} ({selectedDocModal.reviewsCount} {isArabic ? 'تقييم' : 'reviews'})
                      </p>
                    </div>
                  </div>

                  {/* Bio Content body */}
                  <div className="space-y-4">
                    
                    {/* Philosophical Text */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#0c1e36] uppercase tracking-widest">{t.docPhilosophy}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                        {isArabic ? selectedDocModal.bioAr : selectedDocModal.bioEn}
                      </p>
                    </div>

                    {/* Academic Credentials */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#0c1e36] uppercase tracking-widest">{t.docEdu}</h4>
                      <div className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                        <BadgeCheck className="w-5 h-5 text-[#0d9488] shrink-0 mt-0.5" />
                        <span>{isArabic ? selectedDocModal.eduAr : selectedDocModal.eduEn}</span>
                      </div>
                    </div>

                    {/* Languages spoken */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-[#0c1e36] uppercase tracking-widest">{t.docLangs}</h4>
                      <div className="flex gap-2">
                        {(isArabic ? selectedDocModal.languagesAr : selectedDocModal.languagesEn).map((lang, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full font-semibold">
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Modal Footer reservation CTA */}
                  <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
                    <button
                      onClick={() => setSelectedDocModal(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                    >
                      {t.docBtnClose}
                    </button>
                    <button
                      onClick={() => {
                        setBookingDoctor(selectedDocModal);
                        setBookingStep(3);
                        setSelectedDocModal(null);
                        setActiveTab('book');
                        document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-[#0d9488] hover:bg-[#0b7a70] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-xs hover:shadow-md transition-all cursor-pointer"
                    >
                      {t.navBookNow}
                    </button>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* Testimonials & Reviews Grid with Stateful User Posting */}
          <section id="reviews" className="py-20 bg-[#f8fafc] px-4 sm:px-6 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              
              <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-bold text-[#0d9488] tracking-widest uppercase">
                  {isArabic ? 'قصص نجاح من واقع الحياة' : 'Verified Clinical Success'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0c1e36]">
                  {t.revTitle}
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
                  {t.revSubtitle}
                </p>
                <div className="w-16 h-1 bg-[#0d9488] mx-auto rounded-full" />
              </div>

              {/* Feed of Reviews Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reviews.map((rev) => (
                  <div 
                    key={rev.id}
                    id={`review-card-${rev.id}`}
                    className="bg-white border border-slate-100 rounded-2xl p-6 shadow-xs relative flex flex-col justify-between"
                  >
                    <div>
                      {/* Quote layout and stars */}
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{rev.date}</span>
                      </div>

                      {/* Comment text */}
                      <p className="text-sm text-slate-600 leading-relaxed italic mb-6">
                        "{isArabic ? rev.commentAr : rev.commentEn}"
                      </p>
                    </div>

                    {/* Author layout */}
                    <div className="border-t border-slate-100 pt-4 flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#0d9488]/10 text-[#0d9488] flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-[#0c1e36]">{rev.author}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Create/Leave a Review Widget Form */}
              <div className="mt-12 max-w-xl mx-auto bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                    <Star className="w-5 h-5 fill-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0c1e36]">{t.revAddReview}</h3>
                    <p className="text-xs text-slate-400">{isArabic ? 'ساعدنا بنشر ابتسامتك وملاحظاتك' : 'Share your patient experience with others'}</p>
                  </div>
                </div>

                <form onSubmit={handleAddReview} className="space-y-4">
                  
                  {reviewSuccess && (
                    <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-xs font-bold border border-emerald-100 flex items-center gap-2">
                      <BadgeCheck className="w-5 h-5 text-emerald-600" />
                      <span>{t.revSuccessMsg}</span>
                    </div>
                  )}

                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-2">
                      {t.revFormRating}
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: starVal })}
                          className="p-1 cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star 
                            className={`w-6 h-6 ${starVal <= newReview.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Author Name */}
                  <div>
                    <label htmlFor="rev-author-input" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                      {t.revFormName}
                    </label>
                    <input 
                      type="text"
                      id="rev-author-input"
                      value={newReview.author}
                      onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                      placeholder={isArabic ? "مثال: مريم الغامدي" : "e.g. Marian Vance"}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#0d9488]/40 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                      required
                    />
                  </div>

                  {/* Comment */}
                  <div>
                    <label htmlFor="rev-comment-input" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                      {t.revFormComment}
                    </label>
                    <textarea 
                      id="rev-comment-input"
                      rows={3}
                      value={newReview.commentEn}
                      onChange={(e) => setNewReview({ ...newReview, commentEn: e.target.value, commentAr: e.target.value })}
                      placeholder={isArabic ? "اكتب تجربتك هنا بكل مصداقية..." : "Describe your treatment comfort, the doctor, or clinic environment..."}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#0d9488]/40 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all resize-none"
                      required
                    />
                  </div>

                  {/* Form Submission Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#0c1e36] hover:bg-[#0d9488] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                  >
                    {t.revFormSubmit}
                  </button>

                </form>
              </div>

            </div>
          </section>

          {/* Secure Interactive Dental Booking Section (Step-by-step Wizard) */}
          <section id="book" className="py-20 bg-white px-4 sm:px-6 scroll-mt-20">
            <div className="max-w-7xl mx-auto" id="booking-section">
              
              <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-bold text-[#0d9488] tracking-widest uppercase">
                  {isArabic ? 'جدولة رقمية فورية آمنة' : 'Digital Operatory Reservation'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0c1e36]">
                  {t.bookTitle}
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
                  {t.bookSubtitle}
                </p>
                <div className="w-16 h-1 bg-[#0d9488] mx-auto rounded-full" />
              </div>

              {/* Booking Dashboard split grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Step-by-Step Forms */}
                <div className="lg:col-span-8 bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs">
                  
                  {/* Step Indicators */}
                  {bookingStep < 5 && (
                    <div className="flex justify-between items-center pb-6 mb-8 border-b border-slate-200/60 overflow-x-auto gap-3">
                      <span className={`text-[11px] sm:text-xs font-bold tracking-tight py-1 px-3 rounded-full shrink-0 ${bookingStep === 1 ? 'bg-[#0c1e36] text-white' : 'text-slate-500 bg-slate-100'}`}>
                        {t.bookStep1}
                      </span>
                      <span className={`text-[11px] sm:text-xs font-bold tracking-tight py-1 px-3 rounded-full shrink-0 ${bookingStep === 2 ? 'bg-[#0c1e36] text-white' : 'text-slate-500 bg-slate-100'}`}>
                        {t.bookStep2}
                      </span>
                      <span className={`text-[11px] sm:text-xs font-bold tracking-tight py-1 px-3 rounded-full shrink-0 ${bookingStep === 3 ? 'bg-[#0c1e36] text-white' : 'text-slate-500 bg-slate-100'}`}>
                        {t.bookStep3}
                      </span>
                      <span className={`text-[11px] sm:text-xs font-bold tracking-tight py-1 px-3 rounded-full shrink-0 ${bookingStep === 4 ? 'bg-[#0c1e36] text-white' : 'text-slate-500 bg-slate-100'}`}>
                        {t.bookStep4}
                      </span>
                    </div>
                  )}

                  {/* Step Error Notification */}
                  {bookingError && (
                    <div className="bg-red-50 text-red-800 p-4 rounded-xl text-xs font-bold border border-red-100 mb-6 flex items-center gap-2">
                      <Info className="w-5 h-5 text-red-600 shrink-0" />
                      <span>{bookingError}</span>
                    </div>
                  )}

                  {/* STEP 1: Select Treatment */}
                  {bookingStep === 1 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-[#0c1e36] mb-4">
                        {isArabic ? 'اختر تخصص العلاج السريري المكلّف:' : 'Choose clinical treatment scope:'}
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {SERVICES.map((serv) => {
                          const isSelected = bookingService?.id === serv.id;
                          return (
                            <button
                              key={serv.id}
                              type="button"
                              onClick={() => {
                                setBookingService(serv);
                                setBookingError('');
                              }}
                              className={`text-start p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-start gap-3 ${isSelected ? 'border-[#0d9488] bg-[#0d9488]/5 shadow-xs' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                            >
                              <div className="space-y-1">
                                <span className="block font-bold text-sm text-[#0c1e36]">
                                  {isArabic ? serv.nameAr : serv.nameEn}
                                </span>
                                <span className="block text-xs text-slate-400 font-mono">
                                  {t.servPrice}: {isArabic ? serv.priceAr : serv.priceEn}
                                </span>
                              </div>
                              <div className={`p-1 rounded-full ${isSelected ? 'bg-[#0d9488] text-white' : 'bg-slate-100 text-slate-300'}`}>
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Select Dentist */}
                  {bookingStep === 2 && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-[#0c1e36] mb-4">
                        {isArabic ? 'اختر طبيب الأسنان المعالج:' : 'Select Practitioner:'}
                      </h3>
                      
                      <div className="space-y-3">
                        
                        {/* Option: First available */}
                        <button
                          type="button"
                          onClick={() => {
                            setBookingDoctor('any');
                            setBookingError('');
                          }}
                          className={`w-full text-start p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-3 ${bookingDoctor === 'any' ? 'border-[#0d9488] bg-[#0d9488]/5' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#0d9488]/10 text-[#0d9488] flex items-center justify-center">
                              <Sparkles className="w-5 h-5 animate-pulse" />
                            </div>
                            <div>
                              <span className="block font-bold text-sm text-[#0c1e36]">
                                {t.bookAnyDoctor}
                              </span>
                              <span className="block text-xs text-slate-400">
                                {isArabic ? 'أسرع طريقة لبدء جلستك العلاجية مع أفضل الخبراء المتاحين' : 'Optimizes wait time. Fully clinical certified doctor guaranteed.'}
                              </span>
                            </div>
                          </div>
                          <div className={`p-1 rounded-full ${bookingDoctor === 'any' ? 'bg-[#0d9488] text-white' : 'bg-slate-100 text-slate-300'}`}>
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        </button>

                        {/* Doctors List */}
                        {DOCTORS.map((doc) => {
                          const isSelected = bookingDoctor !== 'any' && bookingDoctor?.id === doc.id;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={() => {
                                setBookingDoctor(doc);
                                setBookingError('');
                              }}
                              className={`w-full text-start p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center gap-3 ${isSelected ? 'border-[#0d9488] bg-[#0d9488]/5' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                            >
                              <div className="flex items-center gap-3">
                                <img 
                                  src={doc.image} 
                                  alt={doc.nameEn} 
                                  className="w-10 h-10 rounded-full object-cover object-top"
                                  referrerPolicy="no-referrer"
                                />
                                <div>
                                  <span className="block font-bold text-sm text-[#0c1e36]">
                                    {isArabic ? doc.nameAr : doc.nameEn}
                                  </span>
                                  <span className="block text-xs text-slate-400">
                                    {isArabic ? doc.roleAr : doc.roleEn}
                                  </span>
                                </div>
                              </div>
                              <div className={`p-1 rounded-full ${isSelected ? 'bg-[#0d9488] text-white' : 'bg-slate-100 text-slate-300'}`}>
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            </button>
                          );
                        })}

                      </div>
                    </div>
                  )}

                  {/* STEP 3: Choose Date & Time */}
                  {bookingStep === 3 && (
                    <div className="space-y-6">
                      
                      {/* Date Select Grid */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <CalendarDays className="w-4 h-4 text-[#0d9488]" />
                          <span>{t.bookSelectDate}</span>
                        </h4>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {clinicDays.map((dateItem, idx) => {
                            const isSelected = bookingDate?.toDateString() === dateItem.toDateString();
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setBookingDate(dateItem);
                                  setBookingError('');
                                }}
                                className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col justify-center items-center ${isSelected ? 'border-[#0d9488] bg-[#0d9488]/5 text-[#0d9488]' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
                              >
                                <span className="block text-[11px] text-slate-400 uppercase font-semibold">
                                  {isArabic 
                                    ? ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "السبت", "الأحد"][dateItem.getDay() % 8] 
                                    : ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Sat", "Sun"][dateItem.getDay() % 8]}
                                </span>
                                <span className="block text-base font-bold font-mono my-0.5">{dateItem.getDate()}</span>
                                <span className="block text-[10px] text-slate-500">
                                  {isArabic 
                                    ? ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"][dateItem.getMonth()]
                                    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][dateItem.getMonth()]}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time Slot Selector */}
                      <div className="space-y-3 pt-4 border-t border-slate-200/60">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-[#0d9488]" />
                          <span>{t.bookSelectTime}</span>
                        </h4>
                        
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {TIME_SLOTS.map((slot) => {
                            const isSelected = bookingTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => {
                                  setBookingTime(slot);
                                  setBookingError('');
                                }}
                                className={`py-2 px-3 rounded-xl border text-center transition-all font-semibold text-xs sm:text-sm font-mono cursor-pointer ${isSelected ? 'bg-[#0d9488] border-[#0d9488] text-white shadow-xs' : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'}`}
                              >
                                {formatTimeSlot(slot)}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* STEP 4: Patient details & Submit */}
                  {bookingStep === 4 && (
                    <form onSubmit={handleConfirmReservation} className="space-y-4">
                      <h3 className="text-lg font-bold text-[#0c1e36] mb-4">
                        {isArabic ? 'تفاصيل الاتصال بالرقم الطبي للمريض:' : 'Patient Clinical Contact Record:'}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label htmlFor="patient-name" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.bookFormName} *</label>
                          <input 
                            type="text"
                            id="patient-name"
                            value={patientDetails.name}
                            onChange={(e) => setPatientDetails({ ...patientDetails, name: e.target.value })}
                            placeholder={isArabic ? "اسمك الثلاثي الكريم" : "e.g. Elena Petrova"}
                            className="w-full bg-white border border-slate-200 focus:border-[#0d9488]/40 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                            required
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label htmlFor="patient-email" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.bookFormEmail} *</label>
                          <input 
                            type="email"
                            id="patient-email"
                            value={patientDetails.email}
                            onChange={(e) => setPatientDetails({ ...patientDetails, email: e.target.value })}
                            placeholder="patient@example.com"
                            className="w-full bg-white border border-slate-200 focus:border-[#0d9488]/40 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all animate-none"
                            required
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="patient-phone" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.bookFormPhone} *</label>
                        <input 
                          type="tel"
                          id="patient-phone"
                          value={patientDetails.phone}
                          onChange={(e) => setPatientDetails({ ...patientDetails, phone: e.target.value })}
                          placeholder="+966 50 XXXXXXX"
                          className="w-full bg-white border border-slate-200 focus:border-[#0d9488]/40 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                          required
                        />
                      </div>

                      {/* Notes */}
                      <div>
                        <label htmlFor="patient-notes" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.bookFormNotes}</label>
                        <textarea 
                          id="patient-notes"
                          rows={3}
                          value={patientDetails.notes}
                          onChange={(e) => setPatientDetails({ ...patientDetails, notes: e.target.value })}
                          placeholder={isArabic ? "أخبرنا بملاحظاتك كالحساسية لبعض الأدوية، فوبيا الأسنان، أو تفاصيل خاصة..." : "e.g. extreme dental fear, medical history, pregnancy, allergy to latex..."}
                          className="w-full bg-white border border-slate-200 focus:border-[#0d9488]/40 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all resize-none"
                        />
                      </div>

                    </form>
                  )}

                  {/* STEP 5: Success Ticket View */}
                  {bookingStep === 5 && completedTicket && (
                    <div className="space-y-6 text-center py-6">
                      <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                        <BadgeCheck className="w-10 h-10 animate-bounce" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-2xl font-black text-[#0c1e36]">
                          {t.bookSuccessTitle}
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md mx-auto">
                          {t.bookSuccessSub}
                        </p>
                      </div>

                      {/* The printable high-fidelity Medical Ticket */}
                      <div className="max-w-md mx-auto bg-white border-2 border-dashed border-slate-200 rounded-3xl p-6 text-start space-y-4 shadow-sm relative">
                        
                        {/* Top Notch Brand Badge */}
                        <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                          <span className="text-xs font-extrabold text-[#0c1e36]">{t.brandName}</span>
                          <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                            CONFIRMED
                          </span>
                        </div>

                        {/* Ticket Grid details */}
                        <div className="space-y-3 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-medium">{t.bookTicketNum}:</span>
                            <span className="font-bold text-[#0c1e36] font-mono">{completedTicket.ticketId}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-medium">{isArabic ? 'الاسم' : 'Patient'}:</span>
                            <span className="font-bold text-[#0c1e36]">{completedTicket.patientName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-medium">{t.bookSummaryService}:</span>
                            <span className="font-bold text-[#0c1e36]">{completedTicket.serviceName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-medium">{t.bookSummaryDoctor}:</span>
                            <span className="font-bold text-[#0c1e36]">{completedTicket.doctorName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400 font-medium">{t.bookSummaryTime}:</span>
                            <span className="font-bold text-[#0d9488] font-mono">{completedTicket.dateStr} @ {completedTicket.timeStr}</span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-slate-100 font-bold">
                            <span className="text-slate-500">{t.bookSummaryPrice}:</span>
                            <span className="text-sm font-black text-[#0c1e36] font-mono">{completedTicket.price}</span>
                          </div>
                        </div>

                        {/* barcode simulator */}
                        <div className="pt-4 flex flex-col items-center border-t border-slate-100 gap-1.5">
                          <div className="flex gap-0.5 justify-center h-8 w-full">
                            {[1,3,1,2,4,2,1,3,1,4,2,1,1,3,2,1,4,1,2].map((w, i) => (
                              <div key={i} className="bg-slate-800 h-full" style={{ width: `${w}px` }}></div>
                            ))}
                          </div>
                          <span className="text-[9px] font-mono tracking-widest text-slate-400">{completedTicket.ticketId}</span>
                        </div>

                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed max-w-sm mx-auto">
                        {t.bookTicketNotice}
                      </p>

                      <button
                        type="button"
                        onClick={resetBookingFlow}
                        className="bg-[#0c1e36] hover:bg-[#0d9488] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                      >
                        {t.bookNewBooking}
                      </button>

                    </div>
                  )}

                  {/* Navigation Buttons for Wizard */}
                  {bookingStep < 5 && (
                    <div className="mt-8 pt-6 border-t border-slate-200/60 flex items-center justify-between gap-4">
                      
                      {/* Prev Button */}
                      {bookingStep > 1 ? (
                        <button
                          type="button"
                          onClick={handleBookingBack}
                          className="flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 px-5 py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                        >
                          {isArabic ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                          <span>{t.bookBtnPrev}</span>
                        </button>
                      ) : (
                        <div></div>
                      )}

                      {/* Next / Submit Button */}
                      {bookingStep < 4 ? (
                        <button
                          type="button"
                          onClick={handleBookingNext}
                          className="flex items-center gap-2 bg-[#0c1e36] hover:bg-[#0d9488] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                        >
                          <span>{t.bookBtnNext}</span>
                          {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleConfirmReservation}
                          disabled={bookingLoading}
                          className="flex items-center justify-center gap-2 bg-[#0d9488] hover:bg-[#0b7a70] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md disabled:opacity-50 cursor-pointer"
                        >
                          {bookingLoading ? (
                            <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                          <span>{bookingLoading ? (isArabic ? "جاري الحجز..." : "Confirming...") : t.bookBtnSubmit}</span>
                        </button>
                      )}

                    </div>
                  )}

                </div>

                {/* Right Side: Real-Time Sticky Booking Summary Widget */}
                <div className="lg:col-span-4 bg-[#0c1e36] text-white rounded-3xl p-6 shadow-md lg:sticky lg:top-24 space-y-6">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
                    <Info className="w-5 h-5 text-[#0d9488]" />
                    <h3 className="text-base font-bold font-display">{t.bookSummaryTitle}</h3>
                  </div>

                  <div className="space-y-4 text-xs">
                    
                    {/* Selected Service */}
                    <div className="space-y-1">
                      <span className="text-white/50 block uppercase text-[9px] tracking-wider font-bold">{t.bookSummaryService}</span>
                      <div className="font-semibold text-sm">
                        {bookingService ? (isArabic ? bookingService.nameAr : bookingService.nameEn) : <span className="text-white/30 font-normal italic">{isArabic ? "لم يتم الاختيار" : "Not selected yet"}</span>}
                      </div>
                    </div>

                    {/* Selected Doctor */}
                    <div className="space-y-1">
                      <span className="text-white/50 block uppercase text-[9px] tracking-wider font-bold">{t.bookSummaryDoctor}</span>
                      <div className="font-semibold text-sm">
                        {bookingDoctor ? (
                          bookingDoctor === 'any' ? t.bookAnyDoctor : (isArabic ? bookingDoctor.nameAr : bookingDoctor.nameEn)
                        ) : <span className="text-white/30 font-normal italic">{isArabic ? "لم يتم الاختيار" : "Not selected yet"}</span>}
                      </div>
                    </div>

                    {/* Selected Date & Time */}
                    <div className="space-y-1">
                      <span className="text-white/50 block uppercase text-[9px] tracking-wider font-bold">{t.bookSummaryTime}</span>
                      <div className="font-semibold text-sm font-mono">
                        {bookingDate && bookingTime ? (
                          `${formatDate(bookingDate)} @ ${formatTimeSlot(bookingTime)}`
                        ) : <span className="text-white/30 font-normal italic">{isArabic ? "لم يتم التحديد" : "Not scheduled yet"}</span>}
                      </div>
                    </div>

                    {/* Estimated Cost */}
                    <div className="space-y-1 pt-4 border-t border-white/10 flex justify-between items-center text-sm">
                      <span className="text-white/60 font-bold uppercase text-[9px] tracking-wider">{t.bookSummaryPrice}</span>
                      <span className="font-black text-[#0d9488] font-mono text-base">
                        {bookingService ? (isArabic ? bookingService.priceAr : bookingService.priceEn) : "—"}
                      </span>
                    </div>

                    {/* Estimated Duration */}
                    <div className="flex justify-between items-center text-sm pt-2">
                      <span className="text-white/60 font-bold uppercase text-[9px] tracking-wider">{t.bookSummaryDuration}</span>
                      <span className="font-semibold text-slate-300">
                        {bookingService ? (isArabic ? bookingService.durationAr : bookingService.durationEn) : "—"}
                      </span>
                    </div>

                  </div>

                  {/* Trust Shield indicator */}
                  <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 text-[11px] text-white/50 leading-relaxed">
                    <ShieldCheck className="w-5 h-5 text-[#0d9488] shrink-0" />
                    <span>
                      {isArabic 
                        ? "لومينا هي منشأة معتمدة من وزارة الصحة. حجزك مضمون ومحمي بموجب لوائح الخصوصية الطبية HIPAA." 
                        : "Lumina Dental is fully MOH compliant. All personal medical info is safeguarded in encrypted records."}
                    </span>
                  </div>

                </div>

              </div>

            </div>
          </section>

          {/* Luxury Contact Information & Functional Form */}
          <section id="contact" className="py-20 bg-[#f8fafc] px-4 sm:px-6 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              
              <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-bold text-[#0d9488] tracking-widest uppercase">
                  {isArabic ? 'خدمة كبار الشخصيات والدعم' : 'Concierge Patient Support'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0c1e36]">
                  {t.conTitle}
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
                  {t.conSubtitle}
                </p>
                <div className="w-16 h-1 bg-[#0d9488] mx-auto rounded-full" />
              </div>

              {/* Grid split of coordinates & Message Box */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                
                {/* Coordinates Info Panel */}
                <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-[#0c1e36] pb-3 border-b border-slate-100 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-[#0d9488]" />
                      <span>{t.conClinicDetails}</span>
                    </h3>

                    {/* Address block */}
                    <div className="space-y-1">
                      <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">{isArabic ? "موقع العيادة" : "Address"}</span>
                      <p className="text-sm text-slate-700 leading-relaxed font-semibold">
                        {isArabic ? CLINIC_INFO.addressAr : CLINIC_INFO.addressEn}
                      </p>
                    </div>

                    {/* Working Hours block */}
                    <div className="space-y-1">
                      <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t.conHours}</span>
                      <p className="text-sm text-slate-700 font-semibold flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#0d9488]" />
                        <span>{isArabic ? CLINIC_INFO.workingHoursAr : CLINIC_INFO.workingHoursEn}</span>
                      </p>
                    </div>

                    {/* Reservation Line */}
                    <div className="space-y-1">
                      <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t.conPhone}</span>
                      <a href={`tel:${CLINIC_INFO.phone}`} className="text-base font-black text-[#0c1e36] font-mono hover:text-[#0d9488] block transition-colors">
                        {CLINIC_INFO.phone}
                      </a>
                    </div>

                    {/* Email Inquiry */}
                    <div className="space-y-1">
                      <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">{t.conEmail}</span>
                      <a href={`mailto:${CLINIC_INFO.email}`} className="text-sm font-bold text-slate-600 hover:text-[#0d9488] block transition-colors">
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* Mock Visual Map Coordinate Card */}
                  <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 flex items-center gap-4 text-xs">
                    <div className="p-3.5 rounded-xl bg-[#0c1e36] text-white shadow-xs shrink-0 font-bold font-mono">
                      GPS
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{isArabic ? "مواقف مجانية مخصصة" : "Valet & Dedicated Parking"}</p>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {isArabic ? "يتوفر باركينج كبار الشخصيات ومواقف مجانية تحت برج العيادة." : "Complementary underground valet parking is reserved for all Lumina patients."}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Secure clinical Inquiry message Form */}
                <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs">
                  
                  <h3 className="text-lg font-bold text-[#0c1e36] mb-6 pb-3 border-b border-slate-100">
                    {isArabic ? "أرسل استفساراً طبياً مباشراً" : "Secure Clinical Inquiry Desk"}
                  </h3>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    
                    {contactSuccess && (
                      <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-xs font-bold border border-emerald-100 flex items-center gap-2">
                        <BadgeCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span>{t.conFormSuccess}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="con-name" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.conFormName} *</label>
                        <input 
                          type="text"
                          id="con-name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder={isArabic ? "اسمك الكريم" : "e.g. Faisal Salman"}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-[#0d9488]/40 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                          required
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="con-email" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.conFormEmail} *</label>
                        <input 
                          type="email"
                          id="con-email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="faisal@example.com"
                          className="w-full bg-slate-50 border border-slate-200 focus:border-[#0d9488]/40 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="con-phone" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.conFormPhone}</label>
                      <input 
                        type="tel"
                        id="con-phone"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+966 50 XXXXXXX"
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#0d9488]/40 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="con-msg" className="block text-xs font-bold text-slate-600 uppercase mb-1.5">{t.conFormMsg} *</label>
                      <textarea 
                        id="con-msg"
                        rows={4}
                        value={contactForm.msg}
                        onChange={(e) => setContactForm({ ...contactForm, msg: e.target.value })}
                        placeholder={isArabic ? "اكتب سؤالك بخصوص الأسعار، المواعيد، أو المشاكل الصحية هنا..." : "Detail your cosmetic preferences, or ask any clinical questions..."}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#0d9488]/40 focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-all resize-none"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={contactLoading}
                      className="w-full flex items-center justify-center gap-2 bg-[#0c1e36] hover:bg-[#0d9488] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xs disabled:opacity-50 cursor-pointer"
                    >
                      {contactLoading ? (
                        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>{contactLoading ? t.conFormSending : t.conFormSubmit}</span>
                    </button>

                  </form>
                </div>

              </div>
            </div>
          </section>

        </div>

      </main>

      {/* Luxury Brand Footer */}
      <footer className="bg-[#0c1e36] text-white pt-16 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto divide-y divide-white/10 space-y-12">
          
          {/* Top section split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12">
            
            {/* Column 1: Brand description */}
            <div className="md:col-span-5 space-y-4 text-center md:text-start">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <div className="bg-[#0d9488] p-2 rounded-lg text-white">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold font-display tracking-tight text-white">{t.brandName}</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed max-w-sm mx-auto md:mx-0">
                {t.footDesc}
              </p>
            </div>

            {/* Column 2: Navigation Links mapping */}
            <div className="md:col-span-4 grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <span className="block text-[10px] text-white/40 uppercase font-mono tracking-widest">{isArabic ? "روابط سريعة" : "EXPLORE"}</span>
                <ul className="text-xs space-y-2 text-white/70">
                  <li><button onClick={() => navigateToSection('home')} className="hover:text-[#0d9488] transition-colors">{t.navHome}</button></li>
                  <li><button onClick={() => navigateToSection('services')} className="hover:text-[#0d9488] transition-colors">{t.navServices}</button></li>
                  <li><button onClick={() => navigateToSection('doctors')} className="hover:text-[#0d9488] transition-colors">{t.navDoctors}</button></li>
                </ul>
              </div>
              <div className="space-y-3">
                <span className="block text-[10px] text-white/40 uppercase font-mono tracking-widest">{isArabic ? "ملاحظات" : "FEEDBACK"}</span>
                <ul className="text-xs space-y-2 text-white/70">
                  <li><button onClick={() => navigateToSection('reviews')} className="hover:text-[#0d9488] transition-colors">{t.navReviews}</button></li>
                  <li><button onClick={() => navigateToSection('contact')} className="hover:text-[#0d9488] transition-colors">{t.navContact}</button></li>
                  <li><button onClick={() => navigateToSection('book')} className="hover:text-[#0d9488] transition-colors">{t.navBookNow}</button></li>
                </ul>
              </div>
            </div>

            {/* Column 3: Accredited Medical Badges */}
            <div className="md:col-span-3 space-y-4 text-center md:text-start">
              <span className="block text-[10px] text-white/40 uppercase font-mono tracking-widest">{isArabic ? "اعتمادات الرعاية" : "CERTIFIED ACCREDITATION"}</span>
              <div className="flex justify-center md:justify-start gap-4">
                <div className="px-3 py-2 bg-white/5 rounded-xl border border-white/10 text-center text-white/70">
                  <span className="block text-xs font-bold font-mono">MOH</span>
                  <span className="text-[8px] uppercase tracking-wider text-white/40">Approved</span>
                </div>
                <div className="px-3 py-2 bg-white/5 rounded-xl border border-white/10 text-center text-white/70">
                  <span className="block text-xs font-bold font-mono">ISO</span>
                  <span className="text-[8px] uppercase tracking-wider text-white/40">9001:2026</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Disclaimer */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-start">
            <div className="space-y-1">
              <p className="text-xs text-white/45">
                &copy; {new Date().getFullYear()} {t.brandName}. {t.footRights}
              </p>
              <p className="text-[9px] text-white/35 max-w-2xl leading-relaxed">
                {t.footDisclaimer}
              </p>
            </div>
            
            {/* Tech credit */}
            <span className="text-[9px] text-white/20 font-mono">
              SECURE BIO-REST RESTORATIONS
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
