export interface Service {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  icon: string;
  priceEn: string;
  priceAr: string;
  durationEn: string;
  durationAr: string;
}

export interface Doctor {
  id: string;
  nameEn: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  bioEn: string;
  bioAr: string;
  eduEn: string;
  eduAr: string;
  rating: number;
  reviewsCount: number;
  languagesEn: string[];
  languagesAr: string[];
  image: string;
  experienceEn: string;
  experienceAr: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  commentEn: string;
  commentAr: string;
  date: string;
}

export const SERVICES: Service[] = [
  {
    id: "cosmetic",
    nameEn: "Cosmetic Smile Design",
    nameAr: "تصميم الابتسامة التجميلية",
    descEn: "Premium porcelain veneers, painless teeth whitening, and complete artistic smile transformations.",
    descAr: "عدسات الفينير الفاخرة، تبييض الأسنان الخالي من الألم، وتحويل فني كامل لابتسامتك.",
    icon: "Sparkles",
    priceEn: "From $250",
    priceAr: "تبدأ من 950 ر.س",
    durationEn: "60 mins",
    durationAr: "٦٠ دقيقة"
  },
  {
    id: "implants",
    nameEn: "Dental Implants",
    nameAr: "زراعة الأسنان الفورية",
    descEn: "State-of-the-art computer-guided titanium implant placement with natural-looking custom zirconia crowns.",
    descAr: "زراعة التيتانيوم الموجهة بالكمبيوتر مع تيجان الزيركون المصممة خصيصاً بمظهر طبيعي للغاية.",
    icon: "ShieldCheck",
    priceEn: "From $1,200",
    priceAr: "تبدأ من 4500 ر.س",
    durationEn: "90 mins",
    durationAr: "٩٠ دقيقة"
  },
  {
    id: "ortho",
    nameEn: "Elite Orthodontics",
    nameAr: "تقويم الأسنان المتقدم",
    descEn: "Next-generation clear aligners and modern aesthetic ceramic braces tailored for all ages.",
    descAr: "قوالب التقويم الشفافة من الجيل الحديث والتقويم الخزفي الجمالي المناسب لجميع الأعمار.",
    icon: "Activity",
    priceEn: "From $800",
    priceAr: "تبدأ من 3000 ر.س",
    durationEn: "45 mins",
    durationAr: "٤٥ دقيقة"
  },
  {
    id: "general",
    nameEn: "General & Preventative",
    nameAr: "العناية العامة والوقائية",
    descEn: "Ultrasonic cleaning, high-definition digital diagnostics, and painless advanced cavity composite restorations.",
    descAr: "تنظيف الأسنان بالموجات فوق الصوتية، التشخيص الرقمي عالي الدقة، وحشوات الكومبوزيت المتطورة بدون ألم.",
    icon: "HeartPulse",
    priceEn: "From $80",
    priceAr: "تبدأ من 300 ر.س",
    durationEn: "30 mins",
    durationAr: "٣٠ دقيقة"
  },
  {
    id: "pediatric",
    nameEn: "Pediatric Dentistry",
    nameAr: "طب أسنان الأطفال اللطيف",
    descEn: "A magical, stress-free dental experience for children, focusing on prevention, sealants, and positive habits.",
    descAr: "تجربة أسنان ساحرة وخالية من التوتر للأطفال، تركز على الوقاية، سد شقوق الأسنان وبناء عادات إيجابية.",
    icon: "Smile",
    priceEn: "From $90",
    priceAr: "تبدأ من 350 ر.س",
    durationEn: "45 mins",
    durationAr: "٤٥ دقيقة"
  },
  {
    id: "rootcanal",
    nameEn: "Microscopic Root Canals",
    nameAr: "علاج الجذور المجهري",
    descEn: "Painless microscopic root therapy to save your natural teeth, finished with custom protective ceramic overlays.",
    descAr: "علاج القنوات العصبية المجهري بدون ألم لإنقاذ أسنانك الطبيعية، مكتمل بتركيبات سيراميكية واقية.",
    icon: "Stethoscope",
    priceEn: "From $300",
    priceAr: "تبدأ من 1100 ر.س",
    durationEn: "60 mins",
    durationAr: "٦٠ دقيقة"
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-vance",
    nameEn: "Dr. Marcus Vance, DDS",
    nameAr: "د. ماركوس فانس",
    roleEn: "Senior Cosmetic Dentist & Implantologist",
    roleAr: "كبير أخصائيي تجميل وزراعة الأسنان",
    bioEn: "Dr. Vance is a world-renowned cosmetic dentist with over 15 years of experience crafting flawless Hollywood smiles. He is an active member of the American Academy of Cosmetic Dentistry (AACD) and specializes in computer-guided minimally invasive implant therapy.",
    bioAr: "دكتور فانس هو طبيب أسنان تجميلي مشهور عالميًا يتمتع بخبرة تزيد عن 15 عامًا في تصميم ابتسامات هوليوود الخالية من العيوب. وهو عضو نشط في الأكاديمية الأمريكية لطب الأسنان التجميلي (AACD) ومتخصص في زراعة الأسنان الموجهة بالكمبيوتر وبأقل تدخل جراحي.",
    eduEn: "Doctor of Dental Surgery (DDS) - NYU College of Dentistry; Fellowship in Oral Implantology.",
    eduAr: "دكتوراه في جراحة الأسنان (DDS) - كلية طب الأسنان بجامعة نيويورك؛ زمالة في زراعة الأسنان.",
    rating: 4.9,
    reviewsCount: 342,
    languagesEn: ["English", "Spanish"],
    languagesAr: ["الإنجليزية", "الإسبانية"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
    experienceEn: "15+ Years",
    experienceAr: "١٥+ عامًا"
  },
  {
    id: "dr-sabah",
    nameEn: "Dr. Layla Al-Sabah",
    nameAr: "د. ليلى الصباح",
    roleEn: "Pediatric Dentist & Orthodontic Specialist",
    roleAr: "أخصائية طب أسنان الأطفال وتقويم الأسنان",
    bioEn: "Dr. Layla is dedicated to making every child's visit an exciting, positive adventure. Armed with infinite patience and specialized pediatric training from King's College London, she combines advanced interceptive orthodontics (Invisalign First) with gentle care.",
    bioAr: "تكرس الدكتورة ليلى جهدها لجعل زيارة كل طفل مغامرة مثيرة وإيجابية. متسلحة بصبر لا ينتهي وتدريب متخصص في طب أسنان الأطفال من كينجز كوليدج لندن، وهي تجمع بين علاجات التقويم الوقائي المتقدم للأطفال والرعاية اللطيفة للغاية.",
    eduEn: "MSc in Pediatric Dentistry - King's College London; Certified Invisalign Diamond Provider.",
    eduAr: "ماجستير طب أسنان الأطفال - كينجز كوليدج لندن؛ ممارس معتمد لتقويم إنفيزالاين الشفاف.",
    rating: 4.95,
    reviewsCount: 289,
    languagesEn: ["Arabic", "English"],
    languagesAr: ["العربية", "الإنجليزية"],
    image: "https://images.unsplash.com/photo-1594824813573-246434e3b96f?q=80&w=600&auto=format&fit=crop",
    experienceEn: "11 Years",
    experienceAr: "١١ عامًا"
  },
  {
    id: "dr-tarek",
    nameEn: "Dr. Kareem Tarek, BDS",
    nameAr: "د. كريم طارق",
    roleEn: "Lead Restorative & Endodontic Specialist",
    roleAr: "أخصائي حشوات الأسنان وعلاج العصب المجهري",
    bioEn: "Dr. Kareem is a master of micro-dentistry. Using high-powered clinical microscopes, he performs incredibly precise root canals and conservative biomimetic fillings that blend seamlessly with natural tooth structures, preserving maximum healthy bone.",
    bioAr: "الدكتور كريم هو خبير في طب الأسنان المجهري الدقيق. باستخدام المجاهر السريرية عالية القوة، يقوم بإجراء علاجات قنوات عصبية دقيقة للغاية وحشوات حيوية محافظة تندمج بسلاسة مع البنية الطبيعية للأسنان وتحافظ على أكبر قدر من العظام السليمة.",
    eduEn: "BDS - Cairo University Faculty of Dentistry; Masters in Endodontics and Restoration.",
    eduAr: "بكالوريوس طب وجراحة الأسنان (BDS) - كلية طب الأسنان جامعة القاهرة؛ ماجستير علاج الجذور والترميم السني.",
    rating: 4.88,
    reviewsCount: 198,
    languagesEn: ["Arabic", "English", "French"],
    languagesAr: ["العربية", "الإنجليزية", "الفرنسية"],
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop",
    experienceEn: "9 Years",
    experienceAr: "٩ أعوام"
  }
];

export const DEFAULT_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Sarah Al-Ghamdi (سارة الغامدي)",
    rating: 5,
    commentEn: "Dr. Marcus completely transformed my smile with veneers. I used to be so self-conscious, but now I can't stop smiling! The painless laser technique was amazing.",
    commentAr: "لقد قام الدكتور ماركوس بتغيير ابتسامتي بالكامل باستخدام الفينير. كنت أشعر بالحرج دائماً، لكنني الآن لا أستطيع التوقف عن الابتسام! تقنية الليزر الخالية من الألم كانت مذهلة فعلاً.",
    date: "2026-06-15"
  },
  {
    id: "r2",
    author: "Faisal Bin Salman (فيصل بن سلمان)",
    rating: 5,
    commentEn: "Brought my 6-year-old son to Dr. Layla. She has a magical presence; he didn't shed a single tear and actually asked when we are going back to the dentist!",
    commentAr: "أحضرت ابني البالغ من العمر 6 سنوات إلى الدكتورة ليلى. لديها حضور ساحر ولطيف جداً؛ لم يذرف دمعة واحدة بل وسألني متى سنعود لزيارة طبيبة الأسنان مجدداً!",
    date: "2026-06-22"
  },
  {
    id: "r3",
    author: "Elena Petrova",
    rating: 5,
    commentEn: "Excellent clinical care. Dr. Kareem repaired a failed root canal I had done elsewhere. The microscopic tools made a huge difference. Highly recommend Lumina Dental.",
    commentAr: "رعاية سريرية ممتازة بكل المقاييس. قام الدكتور كريم بإعادة علاج عصب فاشل تم إجراؤه لي في عيادة أخرى. الأدوات المجهرية صنعت فارقاً هائلاً. أنصح بشدة بـ لومينا.",
    date: "2026-06-29"
  }
];

export const CLINIC_INFO = {
  addressEn: "Lumina Towers, 4th Floor, Elite Medical District, Riyadh, KSA",
  addressAr: "أبراج لومينا، الطابق الرابع، حي النخبة الطبي، الرياض، المملكة العربية السعودية",
  phone: "+966 11 456 7890",
  email: "care@luminadental.com",
  workingHoursEn: "Saturday - Thursday: 9:00 AM - 9:00 PM",
  workingHoursAr: "السبت - الخميس: ٩:٠٠ صباحاً - ٩:٠٠ مساءً",
  emergencyPhone: "+966 50 999 8877"
};

export const TRANSLATIONS = {
  en: {
    // Nav
    brandName: "Lumina Dental",
    navHome: "Home",
    navServices: "Services",
    navDoctors: "Our Doctors",
    navReviews: "Reviews",
    navContact: "Contact Us",
    navBookNow: "Book Appointment",
    
    // Hero
    heroBadge: "Award-Winning Luxury Dental Care",
    heroTitle: "Crafting Exquisite Smiles with Digital Precision",
    heroSubtitle: "Experience world-class, painless dentistry in a soothing, private atmosphere equipped with microscopic and computer-guided technology.",
    heroBtnBook: "Reserve Your Session",
    heroBtnExplore: "Explore Elite Services",
    heroStatHappy: "Happy Smiles",
    heroStatSpecialists: "Top Specialists",
    heroStatPainFree: "Pain-Free Guarantee",
    
    // Quick features
    featTitle: "Why Elite Smiles Choose Lumina",
    featLaser: "No-Drill Laser Therapy",
    featLaserDesc: "Advanced waterlase lasers remove cavities painlessly without the annoying vibration of traditional drills.",
    featMicro: "Microscopic Accuracy",
    featMicroDesc: "Restorations and root canals under high-magnification clinical microscopes ensure flawless dental longevity.",
    featMockup: "3D Virtual Smile Mockup",
    featMockupDesc: "See and test-drive your proposed brand-new smile in 3D before we even begin any treatment.",
    
    // Services Section
    servTitle: "Signature Treatments",
    servSubtitle: "Our bespoke specialties are tailored to enhance both oral aesthetics and optimal systemic health.",
    servPrice: "Investment",
    servDuration: "Duration",
    servBtnBook: "Select & Book",
    
    // Doctors Section
    docTitle: "The Elite Dental Artisans",
    docSubtitle: "Meet our master practitioners who blend advanced medical science with artistic vision.",
    docExp: "Experience",
    docLangs: "Languages",
    docEdu: "Credentials & Education",
    docPhilosophy: "Treatment Philosophy",
    docBtnBio: "View Full Profile",
    docBtnClose: "Close Profile",
    
    // Booking wizard
    bookTitle: "Schedule Your Bespoke Session",
    bookSubtitle: "Complete our secure real-time booking form to reserve your dedicated dentist slot.",
    bookStep1: "1. Select Treatment",
    bookStep2: "2. Choose Practitioner",
    bookStep3: "3. Choose Date & Time",
    bookStep4: "4. Your Details",
    bookAnyDoctor: "First Available Practitioner",
    bookNoDoctorSelect: "Please select a dentist",
    bookSelectDate: "Choose Date",
    bookSelectTime: "Choose Time Slot",
    bookSelected: "Selected",
    bookFormName: "Full Name",
    bookFormEmail: "Email Address",
    bookFormPhone: "Phone Number",
    bookFormNotes: "Special requests or clinical concerns (Optional)",
    bookBtnPrev: "Back",
    bookBtnNext: "Continue",
    bookBtnSubmit: "Confirm Appointment Reservation",
    bookSummaryTitle: "Your Reservation Summary",
    bookSummaryService: "Treatment",
    bookSummaryDoctor: "Dentist",
    bookSummaryPrice: "Estimated Price",
    bookSummaryDuration: "Duration",
    bookSummaryTime: "Date & Time",
    bookSuccessTitle: "Reservation Confirmed!",
    bookSuccessSub: "Your medical appointment has been successfully secured. Below is your reference ticket.",
    bookTicketNum: "Reservation Ticket",
    bookTicketNotice: "A secure confirmation with preparation guidelines has been sent to your email and phone.",
    bookNewBooking: "Book Another Session",
    
    // Reviews
    revTitle: "Smiles of Lumina",
    revSubtitle: "Read reviews from distinguished patients who transformed their smiles and oral health with us.",
    revAddReview: "Share Your Experience",
    revFormName: "Your Name",
    revFormRating: "Rating (Stars)",
    revFormComment: "Your Review Comment",
    revFormSubmit: "Post Review",
    revSuccessMsg: "Thank you! Your review has been published.",
    
    // Contact
    conTitle: "Get in Touch",
    conSubtitle: "Connect with our hospitality team to ask questions, schedule emergency care, or request custom coordinate support.",
    conClinicDetails: "Clinic Location & Coordinates",
    conPhone: "Call Reservations",
    conEmail: "Send Inquiry",
    conHours: "Working Hours",
    conEmergency: "24/7 Emergency Line",
    conStatusOpen: "Open Now",
    conStatusClosed: "Closed (Opens Saturday 9 AM)",
    conFormName: "Your Name",
    conFormEmail: "Email",
    conFormPhone: "Phone Number",
    conFormMsg: "Your Message / Clinical Question",
    conFormSubmit: "Send Secure Message",
    conFormSending: "Sending securely...",
    conFormSuccess: "Message Sent Successfully! We will contact you within 2 business hours.",
    
    // Footer
    footDesc: "Lumina Dental Clinic delivers premium aesthetic smile craft and advanced biological restorative therapies.",
    footRights: "All rights reserved.",
    footDisclaimer: "Disclaimer: Prices are estimates. Final diagnosis is subject to in-person clinical examination."
  },
  ar: {
    // Nav
    brandName: "لومينا لطب الأسنان",
    navHome: "الرئيسية",
    navServices: "خدماتنا",
    navDoctors: "أطباؤنا",
    navReviews: "آراء المرضى",
    navContact: "اتصل بنا",
    navBookNow: "احجز موعداً",
    
    // Hero
    heroBadge: "رعاية أسنان فاخرة وحائزة على جوائز",
    heroTitle: "نصنع ابتسامات رائعة بدقة رقمية متناهية",
    heroSubtitle: "اختبر طب الأسنان العالمي الخالي من الألم في بيئة مهدئة وخصوصية تامة، مجهزة بالمجاهر الطبية والزراعة الموجهة بالحاسوب.",
    heroBtnBook: "احجز جلستك الخاصة",
    heroBtnExplore: "استكشف خدماتنا المتميزة",
    heroStatHappy: "ابتسامة سعيدة",
    heroStatSpecialists: "أطباء متميزين",
    heroStatPainFree: "ضمان بدون ألم",
    
    // Quick features
    featTitle: "لماذا تختار عيادة لومينا؟",
    featLaser: "العلاج بالليزر بدون حفر",
    featLaserDesc: "تعمل ليزرات المائية المتطورة على إزالة التسوس بدون ألم وبدون اهتزازات الحفر التقليدية المزعجة.",
    featMicro: "الدقة المجهرية الفائقة",
    featMicroDesc: "إجراء الحشوات وعلاجات الجذور تحت مجاهر سريرية عالية التكبير يضمن متانة مثالية لأسنانك.",
    featMockup: "نمذجة الابتسامة ثلاثية الأبعاد",
    featMockupDesc: "شاهد وجرّب ابتسامتك المقترحة الجديدة كلياً بصيغة ثلاثية الأبعاد تفاعلية قبل أن نبدأ في أي علاج.",
    
    // Services Section
    servTitle: "تخصصاتنا الاستثنائية",
    servSubtitle: "خدماتنا المصممة خصيصاً تركز على تحسين جماليات الأسنان وصحة الجسم الحيوية.",
    servPrice: "تكلفة العلاج",
    servDuration: "المدة المتوقعة",
    servBtnBook: "اختر واحجز الآن",
    
    // Doctors Section
    docTitle: "أطباء الأسنان النخبة",
    docSubtitle: "تعرف على ممارسينا الحاصلين على شهادات عالمية، والذين يجمعون بين العلم الطبي والفن الجمالي.",
    docExp: "سنوات الخبرة",
    docLangs: "اللغات المتقنة",
    docEdu: "المؤهلات والشهادات العلمية",
    docPhilosophy: "فلسفة العلاج الخاصة",
    docBtnBio: "عرض الملف التعريفي الكامل",
    docBtnClose: "إغلاق الملف التعريفي",
    
    // Booking wizard
    bookTitle: "جدولة جلستك الخاصة",
    bookSubtitle: "أكمل نموذج الحجز الفوري الآمن لحجز موعدك المخصص مع طبيب الأسنان المفضل لديك.",
    bookStep1: "١. اختر العلاج",
    bookStep2: "٢. اختر الطبيب المعالج",
    bookStep3: "٣. اختر التاريخ والوقت",
    bookStep4: "٤. بياناتك الشخصية",
    bookAnyDoctor: "الطبيب المتاح أولاً",
    bookNoDoctorSelect: "الرجاء اختيار طبيب الأسنان أولاً",
    bookSelectDate: "اختر التاريخ",
    bookSelectTime: "اختر الوقت المتاح",
    bookSelected: "تم اختياره",
    bookFormName: "الاسم الكامل",
    bookFormEmail: "البريد الإلكتروني",
    bookFormPhone: "رقم الجوال",
    bookFormNotes: "طلبات خاصة أو مخاوف علاجية تريد إخبارنا بها (اختياري)",
    bookBtnPrev: "السابق",
    bookBtnNext: "متابعة",
    bookBtnSubmit: "تأكيد حجز الموعد الطبي",
    bookSummaryTitle: "ملخص الحجز الخاص بك",
    bookSummaryService: "نوع العلاج",
    bookSummaryDoctor: "طبيب الأسنان",
    bookSummaryPrice: "السعر التقديري",
    bookSummaryDuration: "المدة الزمنية",
    bookSummaryTime: "التاريخ والوقت",
    bookSuccessTitle: "تم تأكيد الحجز بنجاح!",
    bookSuccessSub: "تم حجز موعدك الطبي بنجاح وتأمينه في نظامنا الإلكتروني. تجد أدناه تذكرة الحجز الخاصة بك.",
    bookTicketNum: "رقم تذكرة الحجز",
    bookTicketNotice: "تم إرسال تأكيد آمن مع إرشادات التحضير للجلسة إلى بريدك الإلكتروني وهاتفك المحمول.",
    bookNewBooking: "حجز موعد جديد",
    
    // Reviews
    revTitle: "ابتسامات عملاء لومينا",
    revSubtitle: "اقرأ آراء مرضانا المتميزين الذين خضعوا لتحول في ابتساماتهم وصحتهم الفموية معنا.",
    revAddReview: "شاركنا تجربتك الخاصة",
    revFormName: "اسمك الكريم",
    revFormRating: "التقييم (بالنجوم)",
    revFormComment: "تفاصيل تجربتك معنا",
    revFormSubmit: "انشر تقييمك الآن",
    revSuccessMsg: "شكرًا لك! تم نشر تقييمك بنجاح.",
    
    // Contact
    conTitle: "تواصل معنا مباشرة",
    conSubtitle: "تواصل مع فريق الضيافة لدينا لطرح استفساراتك، أو لجدولة حالات الطوارئ العاجلة.",
    conClinicDetails: "موقع العيادة وإحداثيات الوصول",
    conPhone: "هاتف الحجوزات",
    conEmail: "استفسار إلكتروني",
    conHours: "ساعات العمل الرسمية",
    conEmergency: "خط الطوارئ ٢٤/٧ على مدار الساعة",
    conStatusOpen: "العيادة مفتوحة الآن",
    conStatusClosed: "مغلق الآن (نستقبلكم السبت ٩ صباحاً)",
    conFormName: "الاسم الكامل",
    conFormEmail: "البريد الإلكتروني",
    conFormPhone: "رقم الجوال",
    conFormMsg: "رسالتك / استفسارك الطبي",
    conFormSubmit: "إرسال رسالة آمنة",
    conFormSending: "جاري الإرسال بشكل آمن...",
    conFormSuccess: "تم إرسال رسالتك بنجاح! سيتواصل معك أحد ممثلي العيادة في غضون ساعتي عمل.",
    
    // Footer
    footDesc: "تقدم عيادة لومينا لطب الأسنان ابتسامات تجميلية راقية وعلاجات ترميمية حيوية متطورة.",
    footRights: "جميع الحقوق محفوظة.",
    footDisclaimer: "إخلاء مسؤولية: الأسعار المعروضة هي أسعار تقديرية، ويخضع التشخيص النهائي للفحص السريري المباشر داخل العيادة."
  }
};
