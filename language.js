// Language translations
const translations = {
  ar: {
    // Header Navigation
    navHome: '<i class="fa-solid fa-house"></i> الرئيسية',
    navFeatures: '<i class="fa-solid fa-star"></i> المميزات',
    navDashboard: '<i class="fa-solid fa-gauge-high"></i> لوحة التحكم',
    navAccounts: '<i class="fa-solid fa-user-gear"></i> الحسابات',
    navAttendance: '<i class="fa-solid fa-clipboard-check"></i> الحضور',
    navLogin: '<i class="fa-solid fa-right-to-bracket"></i> الدخول',

    // Home Page
    homeTitle: "أمان شركتك الذكي المتكامل",
    homeSubtitle:
      "تحكم كامل بأمان شركتك من أي مكان. مراقبة فورية، تنبيهات فعالة، وتكامل سلس مع جميع أجهزتك.",
    btnStart: "ابدأ الآن",
    btnLearnMore: "تعرف على المميزات",

    // Features Section
    featuresTitle: "المميزات الرئيسية",
    featuresSubtitle: "كل ما تحتاجه لحماية شركتك بأعلى مستويات الأمان",

    feature1Title: "المراقبة الفورية",
    feature1Desc: "راقب شركتك 24/7 مع بث فوري من جميع الكاميرات والمستشعرات.",

    feature2Title: "التنبيهات الذكية",
    feature2Desc:
      "احصل على إشعارات فورية للنشاط المريب مع كشف ذكي بقوة الذكاء الاصطناعي.",

    feature3Title: "التشفير المتقدم",
    feature3Desc: "حماية عسكرية لبياناتك مع الحفاظ على خصوصيتك طوال الوقت.",

    feature4Title: "التكامل السلس",
    feature4Desc: "تحكم بالأضواء والأقفال والحرارة وأكثر من لوحة تحكم موحدة.",

    // Stats
    statsTitle: "الإحصائيات والأرقام",
    statUsers: "مستخدم نشط",
    statUptime: "نسبة التوفر",
    statSupport: "دعم عملاء",
    statCountries: "دولة مدعومة",

    // Features Page Detailed
    featuresPageTitle: "المميزات المتقدمة",
    featuresPageSubtitle:
      "اكتشف جميع الميزات القوية التي تجعل Be Ready الخيار الأول لأمان شركتك",

    feature1DetailTitle:
      '<i class="fa-solid fa-video"></i> المراقبة الفورية والمتقدمة',
    feature1DetailDesc:
      "احصل على بث فيديو عالي الجودة في الوقت الفعلي من جميع الكاميرات الموصولة. مع دعم الرؤية الليلية والتصوير بزاوية واسعة.",
    feature1Item1: "بث 4K عالي الجودة",
    feature1Item2: "رؤية ليلية بالأشعة تحت الحمراء",
    feature1Item3: "تسجيل محلي وسحابي",
    feature1Item4: "تنبيهات حركة فورية",

    feature2DetailTitle:
      '<i class="fa-solid fa-bell"></i> التنبيهات الذكية بالذكاء الاصطناعي',
    feature2DetailDesc:
      "نظام تنبيهات ذكي يستخدم تعلم الآلة للتمييز بين الأنشطة الطبيعية والمريبة.",
    feature2Item1: "كشف الأشخاص والحيوانات",
    feature2Item2: "تنبيهات مخصصة حسب الوقت",
    feature2Item3: "إشعارات فورية على الهاتف",
    feature2Item4: "رسائل بريد إلكتروني تفصيلية",

    feature3DetailTitle:
      '<i class="fa-solid fa-shield-halved"></i> التشفير والأمان العسكري',
    feature3DetailDesc:
      "حماية شاملة لجميع البيانات والمعلومات باستخدام أحدث معايير التشفير العالمية.",
    feature3Item1: "تشفير AES-256",
    feature3Item2: "مصادقة ثنائية العوامل",
    feature3Item3: "تحكم الوصول المتقدم",
    feature3Item4: "مراجعات أمان منتظمة",

    feature4DetailTitle:
      '<i class="fa-solid fa-puzzle-piece"></i> التكامل السلس مع الأجهزة الذكية',
    feature4DetailDesc:
      "تحكم بجميع أجهزة شركتك الذكية من لوحة تحكم موحدة سهلة الاستخدام.",
    feature4Item1: "التحكم بالأضواء الذكية",
    feature4Item2: "إدارة الأقفال الإلكترونية",
    feature4Item3: "ضبط درجة الحرارة",
    feature4Item4: "أتمتة مكتبية متقدمة",

    feature5DetailTitle:
      '<i class="fa-solid fa-chart-line"></i> لوحة التحكم والتحليلات',
    feature5DetailDesc:
      "احصل على رؤى تفصيلية حول نشاط شركتك من خلال لوحة تحكم شاملة.",
    feature5Item1: "تقارير أنشطة يومية",
    feature5Item2: "رسوم بيانية تحليلية",
    feature5Item3: "إحصائيات استهلاك الطاقة",
    feature5Item4: "توقعات الأمان",

    feature6DetailTitle:
      '<i class="fa-solid fa-mobile-screen-button"></i> تطبيق الهاتف الذكي المتقدم',
    feature6DetailDesc: "تطبيق متكامل يوفر التحكم الكامل من أي مكان في العالم.",
    feature6Item1: "متوفر على iOS و Android",
    feature6Item2: "تحكم حقيقي الوقت",
    feature6Item3: "دعم التعرف البيومتري",
    feature6Item4: "وضع المغترب والعطلة",

    // Dashboard
    dashboardTitle: '<i class="fa-solid fa-gauge-high"></i> لوحة التحكم',
    dashboardSubtitle: "إدارة المستخدمين والنشاطات والتحليلات",

    statTotalUsers: "إجمالي المستخدمين",
    statActiveSessions: "الجلسات النشطة",
    statBlockedUsers: "المستخدمون المحظورون",
    statBannedUsers: "المستخدمون الممنوعون",

    searchPlaceholder: "أدخل البريد الإلكتروني أو الهاتف...",
    searchLabel: "البحث عن المستخدمين",
    filterLabel: "تصفية حسب الحالة",
    filterAll: "جميع المستخدمين",
    filterActive: "نشط",
    filterBlocked: "محظور",
    filterBanned: "ممنوع",

    btnExport: '<i class="fa-solid fa-download"></i> تصدير PDF',

    tableUserId: "معرف المستخدم",
    tableEmail: "البريد الإلكتروني",
    tableStatus: "الحالة",
    tableLastActive: "آخر نشاط",
    tableActions: "الإجراءات",

    btnBan: "منع",
    btnBlock: "حظر",
    btnUnblock: "إلغاء الحظر",
    btnLiftBan: "رفع الحظر",

    statusActive: "نشط",
    statusBlocked: "محظور",
    statusBanned: "ممنوع",

    // Dashboard Extra Controls
    dashQuickActions: '<i class="fa-solid fa-bolt"></i> إجراءات سريعة',
    dashAddUser: "إضافة مستخدم",
    dashBroadcast: "إرسال إشعار عام",
    dashGenReport: "إنشاء تقرير",
    dashBackup: "نسخ احتياطي",
    dashSecScan: "فحص أمني",
    dashViewLogs: "سجل الأحداث",
    dashSysControls: '<i class="fa-solid fa-sliders"></i> التحكم بالنظام',
    dashServerStatus: "حالة الخادم",
    dashServerOnline: "متصل - يعمل بشكل طبيعي",
    dashFirewall: "جدار الحماية",
    dashFirewallActive: "مُفعّل - لا تهديدات",
    dashAutoBlock: "حظر تلقائي",
    dashNetwork: "الشبكة",
    dashBandwidth: "استخدام النطاق: 67%",
    dashStorage: "التخزين",
    dashStorageDetail: "متاح: 344 GB",
    dashActivityLog:
      '<i class="fa-solid fa-clock-rotate-left"></i> سجل النشاطات',
    dashLog1: "تم تسجيل دخول المستخدم ahmed@beready.com.eg",
    dashLog2: "محاولة دخول فاشلة من IP: 192.168.1.45",
    dashLog3: "تم حظر المستخدم USR-045 بسبب نشاط مشبوه",
    dashLog4: "تم إنشاء نسخة احتياطية بنجاح",
    dashLog5: "تحديث النظام إلى الإصدار 3.2.1",
    dashSecOverview: '<i class="fa-solid fa-lock"></i> نظرة أمنية عامة',
    dashSecScore: "درجة الأمان",
    dashBlockedAttempts: "محاولات محظورة اليوم",
    dashSuccessLogins: "تسجيل دخول ناجح",
    dashActiveThreats: "تهديدات نشطة",
    dashSecActions: "إجراءات أمنية",
    dashForceLogout: "تسجيل خروج جماعي",
    dashResetPwd: "إعادة تعيين كلمات المرور",
    dashMaintenance: "وضع الصيانة",

    // Dashboard stat changes & timestamps
    dashStatBlockedWeek: "8 هذا الأسبوع",
    dashStatBannedMonth: "2 هذا الشهر",
    dashLastActive2h: "منذ ساعتين",
    dashLastActive5d: "منذ 5 أيام",
    dashLastActive30d: "منذ 30 يوم",
    dashTime5min: "منذ 5 دقائق",
    dashTime12min: "منذ 12 دقيقة",
    dashTime30min: "منذ 30 دقيقة",
    dashTime1h: "منذ ساعة",
    dashTime3h: "منذ 3 ساعات",

    // Login Page
    loginTitle: '<i class="fa-solid fa-lock"></i> تسجيل الدخول',
    loginEmail: "البريد الإلكتروني",
    loginPassword: "كلمة المرور",
    loginRemember: "تذكرني",
    loginForgot: "هل نسيت كلمة المرور؟",
    noAccountText: "ليس لديك حساب؟",
    createNewAccount: "إنشاء حساب جديد",
    btnSignIn: "دخول",

    signupTitle: '<i class="fa-solid fa-user-plus"></i> إنشاء حساب جديد',
    signupName: "الاسم الكامل",
    signupConfirm: "تأكيد كلمة المرور",
    signupAgree: "أوافق على الشروط والأحكام",
    btnSignUp: "إنشاء حساب",

    socialGoogle: '<i class="fa-brands fa-google"></i> Google',
    socialFacebook: '<i class="fa-brands fa-facebook-f"></i> Facebook',

    // Messages
    msgSuccess: "تم بنجاح!",
    msgConfirmBan: "هل تريد حقاً منع المستخدم",
    msgConfirmBlock: "هل تريد حقاً حظر المستخدم",
    msgConfirmUnblock: "هل تريد إلغاء حظر المستخدم",
    msgConfirmLift: "هل تريد رفع الحظر عن المستخدم",
    msgUserBanned: "تم منع المستخدم بنجاح!",
    msgUserBlocked: "تم حظر المستخدم بنجاح!",
    msgUserUnblocked: "تم إلغاء حظر المستخدم بنجاح!",
    msgBanLifted: "تم رفع الحظر بنجاح!",
    msgLoginSuccess: "تم تسجيل الدخول بنجاح!",
    msgSignupSuccess: "تم إنشاء الحساب بنجاح!",
    msgExport: "سيتم تنزيل الملف كـ PDF",

    // Login Page Extended
    loginPageTitle: "مرحباً بك في Be Ready",
    loginPageSubtitle:
      "قم بتسجيل الدخول للوصول إلى لوحة التحكم أو أنشئ حساباً جديداً للبدء في حماية شركتك",
    loginSubtitle: "ادخل بياناتك للوصول إلى حسابك",
    signupSubtitle: "انضم إلينا وابدأ بحماية شركتك الآن",
    loginEmailPlaceholder: "your@email.com",
    loginPasswordPlaceholder: "••••••••",
    signupNamePlaceholder: "أدخل اسمك الكامل",
    signupConfirmPlaceholder: "••••••••",
    dividerOr: "أو الدخول عبر",
    badgeSSL: "تشفير SSL 256-bit",
    badge2FA: "مصادقة ثنائية",
    badgeGDPR: "متوافق مع GDPR",
    badgePrivacy: "خصوصية تامة",
    benefitFast: "إعداد سريع في أقل من 5 دقائق",
    benefitSupport: "دعم فني على مدار الساعة",
    benefitCancel: "إلغاء الاشتراك في أي وقت",
    footerPrivacy: "سياسة الخصوصية",
    footerTerms: "الشروط والأحكام",
    footerContact: "اتصل بنا",

    // Accounts Page
    accountsTitle: '<i class="fa-solid fa-user-gear"></i> إدارة الحساب',
    accountsSubtitle: "عرض وتعديل إعدادات حسابك وأمانه وأجهزتك المتصلة",
    tabProfile: '<i class="fa-solid fa-user"></i> الملف الشخصي',
    tabSecurity: '<i class="fa-solid fa-shield-halved"></i> الأمان',
    tabDevices: '<i class="fa-solid fa-laptop"></i> الأجهزة',
    tabActivity: '<i class="fa-solid fa-clock-rotate-left"></i> سجل النشاط',
    accDefaultName: "أحمد محمد",
    accRole: "مشرف النظام",
    accJoinDate: "انضم في يناير 2024",
    accLocation: "القاهرة، مصر",
    accPersonalInfo: '<i class="fa-solid fa-list"></i> المعلومات الشخصية',
    accFirstName: "الاسم الأول",
    accLastName: "اسم العائلة",
    accFirstNamePh: "أدخل الاسم الأول",
    accLastNamePh: "أدخل اسم العائلة",
    accEmail: "البريد الإلكتروني",
    accPhone: "رقم الهاتف",
    accTimezone: "المنطقة الزمنية",
    accLanguage: "اللغة المفضلة",
    accLangAr: "العربية",
    accLangEn: "English",
    accBtnReset: "إلغاء التغييرات",
    accBtnSave: '<i class="fa-solid fa-floppy-disk"></i> حفظ التغييرات',
    accChangePassword: "تغيير كلمة المرور",
    accChangePasswordDesc: "قم بتحديث كلمة المرور الخاصة بك لضمان أمان حسابك",
    accCurrentPassword: "كلمة المرور الحالية",
    accNewPassword: "كلمة المرور الجديدة",
    accConfirmNewPassword: "تأكيد كلمة المرور الجديدة",
    accBtnUpdatePassword: '<i class="fa-solid fa-key"></i> تحديث كلمة المرور',
    acc2FA: "المصادقة الثنائية",
    acc2FADesc: "أضف طبقة أمان إضافية لحسابك عند تسجيل الدخول من أجهزة جديدة",
    accBtnSetup2FA:
      '<i class="fa-solid fa-toggle-on"></i> إعداد المصادقة الثنائية',
    accLoginNotify: "إشعارات تسجيل الدخول",
    accLoginNotifyDesc:
      "احصل على إشعار فوري عند تسجيل الدخول إلى حسابك من جهاز أو موقع جديد",
    accSessionTimeout: "مهلة الجلسة",
    accSessionTimeoutDesc:
      "تسجيل الخروج التلقائي بعد فترة من عدم النشاط لحماية حسابك",
    accTimeout15: "15 دقيقة",
    accTimeout30: "30 دقيقة",
    accTimeout60: "ساعة واحدة",
    accTimeoutNever: "بدون مهلة",
    accDangerZone: "منطقة الخطر",
    accDangerDesc:
      "هذه الإجراءات لا يمكن التراجع عنها. يرجى التأكد قبل المتابعة.",
    accBtnDeactivate: '<i class="fa-solid fa-pause"></i> تعطيل الحساب',
    accBtnDelete: '<i class="fa-solid fa-trash"></i> حذف الحساب نهائياً',
    accConnectedDevices: '<i class="fa-solid fa-laptop"></i> الأجهزة المتصلة',
    accDeviceOnline: "متصل الآن",
    accDeviceOffline: "غير متصل",
    accDeviceCurrent: "الجهاز الحالي",
    accBtnRemoveDevice: "إزالة",
    accBtnLogoutAll:
      '<i class="fa-solid fa-power-off"></i> تسجيل الخروج من جميع الأجهزة',
    accActivityLog:
      '<i class="fa-solid fa-clock-rotate-left"></i> سجل النشاطات الأخيرة',
    actLogin: "تسجيل دخول ناجح",
    actNow: "الآن",
    actProfileUpdate: "تحديث الملف الشخصي",
    actProfileUpdateDesc: "تم تغيير رقم الهاتف والمنطقة الزمنية",
    act2h: "منذ ساعتين",
    actPasswordChange: "تغيير كلمة المرور",
    actPasswordChangeDesc: "تم تحديث كلمة المرور بنجاح",
    actYesterday: "أمس",
    actNewDevice: "جهاز جديد متصل",
    act2d: "منذ يومين",
    act2FAEnabled: "تفعيل المصادقة الثنائية",
    act2FAEnabledDesc: "تم تفعيل المصادقة عبر تطبيق Google Authenticator",
    act3d: "منذ 3 أيام",
    act5d: "منذ 5 أيام",
    actFailedLogin: "محاولة دخول فاشلة",
    actFailedLoginDesc: "محاولة دخول من عنوان IP غير معروف - تم الحظر",
    act1w: "منذ أسبوع",
    actEmailChange: "تغيير البريد الإلكتروني",
    actEmailChangeDesc: "تم تحديث البريد الإلكتروني للحساب",
    act2w: "منذ أسبوعين",

    // Attendance Page
    attTitle:
      '<i class="fa-solid fa-clipboard-check"></i> تسجيل الحضور والغياب',
    attSubtitle: "سجل حضور وغياب الموظفين يومياً واحفظ التقارير",
    attLocalTime: "التوقيت المحلي",
    attStatTotal: "إجمالي الموظفين",
    attStatPresent: "حاضر",
    attStatAbsent: "غائب",
    attStatLate: "متأخر",
    attStatLeave: "إجازة",
    attAllPresent: '<i class="fa-solid fa-right-to-bracket"></i> تحضير الكل',
    attAllAbsent: '<i class="fa-solid fa-right-from-bracket"></i> غياب الكل',
    attAllLate: '<i class="fa-solid fa-mug-hot"></i> تأخير الكل',
    attAllLeave: '<i class="fa-solid fa-clock"></i> إجازة الكل',
    attReset: '<i class="fa-solid fa-rotate-left"></i> إعادة تعيين',
    attEmpNamePh: "اسم الموظف",
    attDeptIT: "تكنولوجيا المعلومات",
    attDeptHR: "الموارد البشرية",
    attDeptFinance: "المالية",
    attDeptMarketing: "التسويق",
    attDeptOps: "العمليات",
    attDeptSec: "الأمن",
    attAddEmployee: "إضافة موظف",
    attThName: "الموظف",
    attThDept: "القسم",
    attThStatus: "الحالة",
    attThCheckIn: "الحضور",
    attThCheckOut: "الانصراف",
    attThNotes: "ملاحظات",
    attThAction: "إجراء",
    attSaveExcel: "حفظ كملف Excel",
    attPrint: "طباعة التقرير",

    // Footer
    footerCopyright: "© 2026 Be Ready.",

    // Notifications
    notifTitle: '<i class="fa-solid fa-bell"></i> الإشعارات الفورية',
    notifSubtitle: "تلقّ جميع التنبيهات والإشعارات المهمة",
    notifEnable: "تفعيل الإشعارات",
    notifEmail: "إشعارات البريد الإلكتروني",
    notifEmailDesc: "استلام التنبيهات عبر البريد",
    notifSMS: "إشعارات SMS",
    notifSMSDesc: "استلام رسائل نصية فورية",
    notifPush: "إشعارات التطبيق",
    notifPushDesc: "إشعارات فورية على الهاتف",
    notifSecurity: "تنبيهات أمنية",
    notifSecurityDesc: "إشعار عند اكتشاف نشاط مشبوه",
    notifSave: '<i class="fa-solid fa-floppy-disk"></i> حفظ إعدادات الإشعارات',

    // Account Requests
    reqTitle:
      '<i class="fa-solid fa-envelope-open-text"></i> طلبات تعديل الحسابات',
    reqSubtitle: "أرسل طلب لتعديل بيانات حسابك أو طلب صلاحيات إضافية",
    reqType: "نوع الطلب",
    reqTypeChangeName: "تغيير الاسم",
    reqTypeChangeEmail: "تغيير البريد الإلكتروني",
    reqTypeChangeRole: "تغيير الصلاحيات",
    reqTypeChangePhone: "تغيير رقم الهاتف",
    reqTypeOther: "طلب آخر",
    reqDetails: "تفاصيل الطلب",
    reqDetailsPlaceholder: "اكتب تفاصيل طلبك هنا...",
    reqSubmit: '<i class="fa-solid fa-paper-plane"></i> إرسال الطلب',
    reqPending: "طلباتك السابقة",
    reqStatusPending: "قيد المراجعة",
    reqStatusApproved: "تمت الموافقة",
    reqStatusRejected: "مرفوض",
  },

  en: {
    // Header Navigation
    navHome: '<i class="fa-solid fa-house"></i> Home',
    navFeatures: '<i class="fa-solid fa-star"></i> Features',
    navDashboard: '<i class="fa-solid fa-gauge-high"></i> Dashboard',
    navAccounts: '<i class="fa-solid fa-user-gear"></i> Accounts',
    navAttendance: '<i class="fa-solid fa-clipboard-check"></i> Attendance',
    navLogin: '<i class="fa-solid fa-right-to-bracket"></i> Login',

    // Home Page
    homeTitle: "Complete Smart Company Security",
    homeSubtitle:
      "Full control of your company security from anywhere. Real-time monitoring, effective alerts, and seamless integration with all your devices.",
    btnStart: "Get Started",
    btnLearnMore: "Learn More",

    // Features Section
    featuresTitle: "Main Features",
    featuresSubtitle:
      "Everything you need to protect your company with the highest security standards",

    feature1Title: "Real-time Monitoring",
    feature1Desc:
      "Monitor your company 24/7 with live streaming from all connected cameras and sensors.",

    feature2Title: "Smart Alerts",
    feature2Desc:
      "Get instant notifications for suspicious activity with smart detection powered by AI.",

    feature3Title: "Advanced Encryption",
    feature3Desc:
      "Military-grade protection for your data while maintaining your privacy at all times.",

    feature4Title: "Seamless Integration",
    feature4Desc:
      "Control lights, locks, thermostats and more from a single unified dashboard.",

    // Stats
    statsTitle: "Statistics and Numbers",
    statUsers: "Active Users",
    statUptime: "Uptime",
    statSupport: "Customer Support",
    statCountries: "Supported Countries",

    // Features Page Detailed
    featuresPageTitle: "Advanced Features",
    featuresPageSubtitle:
      "Discover all the powerful features that make Be Ready the top choice for your company security",

    feature1DetailTitle:
      '<i class="fa-solid fa-video"></i> Advanced Real-time Monitoring',
    feature1DetailDesc:
      "Get high-quality video streaming in real-time from all connected cameras. With night vision and wide-angle shooting support.",
    feature1Item1: "4K high-quality streaming",
    feature1Item2: "Night vision with infrared",
    feature1Item3: "Local and cloud recording",
    feature1Item4: "Instant motion alerts",

    feature2DetailTitle:
      '<i class="fa-solid fa-bell"></i> Smart Alerts with AI',
    feature2DetailDesc:
      "Smart alert system that uses machine learning to distinguish between natural and suspicious activities.",
    feature2Item1: "Person and animal detection",
    feature2Item2: "Time-based custom alerts",
    feature2Item3: "Instant phone notifications",
    feature2Item4: "Detailed email reports",

    feature3DetailTitle:
      '<i class="fa-solid fa-shield-halved"></i> Military-Grade Security',
    feature3DetailDesc:
      "Comprehensive protection for all data and information using the latest global encryption standards.",
    feature3Item1: "AES-256 encryption",
    feature3Item2: "Two-factor authentication",
    feature3Item3: "Advanced access control",
    feature3Item4: "Regular security audits",

    feature4DetailTitle:
      '<i class="fa-solid fa-puzzle-piece"></i> Seamless Smart Device Integration',
    feature4DetailDesc:
      "Control all your company smart devices from a single easy-to-use dashboard.",
    feature4Item1: "Smart lighting control",
    feature4Item2: "Electronic lock management",
    feature4Item3: "Temperature adjustment",
    feature4Item4: "Advanced office automation",

    feature5DetailTitle:
      '<i class="fa-solid fa-chart-line"></i> Dashboard and Analytics',
    feature5DetailDesc:
      "Get detailed insights into your company activity through a comprehensive dashboard.",
    feature5Item1: "Daily activity reports",
    feature5Item2: "Analytical charts",
    feature5Item3: "Energy consumption statistics",
    feature5Item4: "Security predictions",

    feature6DetailTitle:
      '<i class="fa-solid fa-mobile-screen-button"></i> Advanced Mobile App',
    feature6DetailDesc:
      "A complete app that provides full control from anywhere in the world.",
    feature6Item1: "Available on iOS and Android",
    feature6Item2: "Real-time control",
    feature6Item3: "Biometric recognition support",
    feature6Item4: "Away and vacation modes",

    // Dashboard
    dashboardTitle: '<i class="fa-solid fa-gauge-high"></i> Dashboard',
    dashboardSubtitle: "Manage users, activities and analytics",

    statTotalUsers: "Total Users",
    statActiveSessions: "Active Sessions",
    statBlockedUsers: "Blocked Users",
    statBannedUsers: "Banned Users",

    searchPlaceholder: "Enter email or phone...",
    searchLabel: "Search Users",
    filterLabel: "Filter by Status",
    filterAll: "All Users",
    filterActive: "Active",
    filterBlocked: "Blocked",
    filterBanned: "Banned",

    btnExport: '<i class="fa-solid fa-download"></i> Export PDF',

    tableUserId: "User ID",
    tableEmail: "Email",
    tableStatus: "Status",
    tableLastActive: "Last Active",
    tableActions: "Actions",

    btnBan: "Ban",
    btnBlock: "Block",
    btnUnblock: "Unblock",
    btnLiftBan: "Lift Ban",

    statusActive: "Active",
    statusBlocked: "Blocked",
    statusBanned: "Banned",

    // Dashboard Extra Controls
    dashQuickActions: '<i class="fa-solid fa-bolt"></i> Quick Actions',
    dashAddUser: "Add User",
    dashBroadcast: "Send Broadcast",
    dashGenReport: "Generate Report",
    dashBackup: "System Backup",
    dashSecScan: "Security Scan",
    dashViewLogs: "Event Logs",
    dashSysControls: '<i class="fa-solid fa-sliders"></i> System Controls',
    dashServerStatus: "Server Status",
    dashServerOnline: "Online - Running normally",
    dashFirewall: "Firewall",
    dashFirewallActive: "Active - No threats",
    dashAutoBlock: "Auto-block",
    dashNetwork: "Network",
    dashBandwidth: "Bandwidth usage: 67%",
    dashStorage: "Storage",
    dashStorageDetail: "Available: 344 GB",
    dashActivityLog:
      '<i class="fa-solid fa-clock-rotate-left"></i> Activity Log',
    dashLog1: "User ahmed@beready.com.eg logged in",
    dashLog2: "Failed login attempt from IP: 192.168.1.45",
    dashLog3: "User USR-045 blocked for suspicious activity",
    dashLog4: "System backup created successfully",
    dashLog5: "System updated to version 3.2.1",
    dashSecOverview: '<i class="fa-solid fa-lock"></i> Security Overview',
    dashSecScore: "Security Score",
    dashBlockedAttempts: "Blocked attempts today",
    dashSuccessLogins: "Successful logins",
    dashActiveThreats: "Active threats",
    dashSecActions: "Security Actions",
    dashForceLogout: "Force Logout All",
    dashResetPwd: "Reset All Passwords",
    dashMaintenance: "Maintenance Mode",

    // Dashboard stat changes & timestamps
    dashStatBlockedWeek: "8 this week",
    dashStatBannedMonth: "2 this month",
    dashLastActive2h: "2 hours ago",
    dashLastActive5d: "5 days ago",
    dashLastActive30d: "30 days ago",
    dashTime5min: "5 minutes ago",
    dashTime12min: "12 minutes ago",
    dashTime30min: "30 minutes ago",
    dashTime1h: "1 hour ago",
    dashTime3h: "3 hours ago",

    // Login Page
    loginTitle: '<i class="fa-solid fa-lock"></i> Sign In',
    loginEmail: "Email Address",
    loginPassword: "Password",
    loginRemember: "Remember me",
    loginForgot: "Forgot password?",
    noAccountText: "Don't have an account?",
    createNewAccount: "Create new account",
    btnSignIn: "Sign In",

    signupTitle: '<i class="fa-solid fa-user-plus"></i> Create Account',
    signupName: "Full Name",
    signupConfirm: "Confirm Password",
    signupAgree: "I agree to the Terms and Conditions",
    btnSignUp: "Create Account",

    socialGoogle: '<i class="fa-brands fa-google"></i> Google',
    socialFacebook: '<i class="fa-brands fa-facebook-f"></i> Facebook',

    // Messages
    msgSuccess: "Success!",
    msgConfirmBan: "Are you sure you want to ban user",
    msgConfirmBlock: "Are you sure you want to block user",
    msgConfirmUnblock: "Are you sure you want to unblock user",
    msgConfirmLift: "Are you sure you want to lift ban on user",
    msgUserBanned: "User banned successfully!",
    msgUserBlocked: "User blocked successfully!",
    msgUserUnblocked: "User unblocked successfully!",
    msgBanLifted: "Ban lifted successfully!",
    msgLoginSuccess: "Logged in successfully!",
    msgSignupSuccess: "Account created successfully!",
    msgExport: "File will be downloaded as PDF",

    // Login Page Extended
    loginPageTitle: "Welcome to Be Ready",
    loginPageSubtitle:
      "Sign in to access your dashboard or create a new account to start protecting your company",
    loginSubtitle: "Enter your credentials to access your account",
    signupSubtitle: "Join us and start protecting your company now",
    loginEmailPlaceholder: "your@email.com",
    loginPasswordPlaceholder: "••••••••",
    signupNamePlaceholder: "Enter your full name",
    signupConfirmPlaceholder: "••••••••",
    dividerOr: "Or sign in with",
    badgeSSL: "SSL 256-bit Encryption",
    badge2FA: "Two-Factor Auth",
    badgeGDPR: "GDPR Compliant",
    badgePrivacy: "Full Privacy",
    benefitFast: "Quick setup in under 5 minutes",
    benefitSupport: "24/7 technical support",
    benefitCancel: "Cancel anytime",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms & Conditions",
    footerContact: "Contact Us",

    // Accounts Page
    accountsTitle: '<i class="fa-solid fa-user-gear"></i> Account Management',
    accountsSubtitle:
      "View and edit your account settings, security, and connected devices",
    tabProfile: '<i class="fa-solid fa-user"></i> Profile',
    tabSecurity: '<i class="fa-solid fa-shield-halved"></i> Security',
    tabDevices: '<i class="fa-solid fa-laptop"></i> Devices',
    tabActivity: '<i class="fa-solid fa-clock-rotate-left"></i> Activity Log',
    accDefaultName: "Ahmed Mohammed",
    accRole: "System Administrator",
    accJoinDate: "Joined January 2024",
    accLocation: "Cairo, Egypt",
    accPersonalInfo: '<i class="fa-solid fa-list"></i> Personal Information',
    accFirstName: "First Name",
    accLastName: "Last Name",
    accFirstNamePh: "Enter first name",
    accLastNamePh: "Enter last name",
    accEmail: "Email Address",
    accPhone: "Phone Number",
    accTimezone: "Timezone",
    accLanguage: "Preferred Language",
    accLangAr: "Arabic",
    accLangEn: "English",
    accBtnReset: "Reset Changes",
    accBtnSave: '<i class="fa-solid fa-floppy-disk"></i> Save Changes',
    accChangePassword: "Change Password",
    accChangePasswordDesc: "Update your password to keep your account secure",
    accCurrentPassword: "Current Password",
    accNewPassword: "New Password",
    accConfirmNewPassword: "Confirm New Password",
    accBtnUpdatePassword: '<i class="fa-solid fa-key"></i> Update Password',
    acc2FA: "Two-Factor Authentication",
    acc2FADesc:
      "Add an extra layer of security when signing in from new devices",
    accBtnSetup2FA: '<i class="fa-solid fa-toggle-on"></i> Setup 2FA',
    accLoginNotify: "Login Notifications",
    accLoginNotifyDesc:
      "Get instant notification when someone signs in to your account from a new device or location",
    accSessionTimeout: "Session Timeout",
    accSessionTimeoutDesc:
      "Automatically log out after a period of inactivity to protect your account",
    accTimeout15: "15 minutes",
    accTimeout30: "30 minutes",
    accTimeout60: "1 hour",
    accTimeoutNever: "No timeout",
    accDangerZone: "Danger Zone",
    accDangerDesc:
      "These actions are irreversible. Please be certain before proceeding.",
    accBtnDeactivate: '<i class="fa-solid fa-pause"></i> Deactivate Account',
    accBtnDelete:
      '<i class="fa-solid fa-trash"></i> Delete Account Permanently',
    accConnectedDevices: '<i class="fa-solid fa-laptop"></i> Connected Devices',
    accDeviceOnline: "Online now",
    accDeviceOffline: "Offline",
    accDeviceCurrent: "Current device",
    accBtnRemoveDevice: "Remove",
    accBtnLogoutAll:
      '<i class="fa-solid fa-power-off"></i> Logout from All Devices',
    accActivityLog:
      '<i class="fa-solid fa-clock-rotate-left"></i> Recent Activity Log',
    actLogin: "Successful login",
    actNow: "Just now",
    actProfileUpdate: "Profile updated",
    actProfileUpdateDesc: "Phone number and timezone changed",
    act2h: "2 hours ago",
    actPasswordChange: "Password changed",
    actPasswordChangeDesc: "Password updated successfully",
    actYesterday: "Yesterday",
    actNewDevice: "New device connected",
    act2d: "2 days ago",
    act2FAEnabled: "2FA enabled",
    act2FAEnabledDesc:
      "Two-factor authentication enabled via Google Authenticator",
    act3d: "3 days ago",
    act5d: "5 days ago",
    actFailedLogin: "Failed login attempt",
    actFailedLoginDesc: "Login attempt from unknown IP address — blocked",
    act1w: "1 week ago",
    actEmailChange: "Email changed",
    actEmailChangeDesc: "Account email address updated",
    act2w: "2 weeks ago",

    // Attendance Page
    attTitle: '<i class="fa-solid fa-clipboard-check"></i> Attendance Tracking',
    attSubtitle: "Record daily employee attendance and export data as Excel",
    attLocalTime: "Local Time",
    attStatTotal: "Total Employees",
    attStatPresent: "Present",
    attStatAbsent: "Absent",
    attStatLate: "Late",
    attStatLeave: "Leave",
    attAllPresent:
      '<i class="fa-solid fa-right-to-bracket"></i> Mark All Present',
    attAllAbsent: '<i class="fa-solid fa-right-from-bracket"></i> All Absent',
    attAllLate: '<i class="fa-solid fa-mug-hot"></i> All Late',
    attAllLeave: '<i class="fa-solid fa-clock"></i> All Leave',
    attReset: '<i class="fa-solid fa-rotate-left"></i> Reset',
    attEmpNamePh: "Employee name",
    attDeptIT: "IT",
    attDeptHR: "Human Resources",
    attDeptFinance: "Finance",
    attDeptMarketing: "Marketing",
    attDeptOps: "Operations",
    attDeptSec: "Security",
    attAddEmployee: "Add Employee",
    attThName: "Employee",
    attThDept: "Department",
    attThStatus: "Status",
    attThCheckIn: "Check-In",
    attThCheckOut: "Check-Out",
    attThNotes: "Notes",
    attThAction: "Action",
    attSaveExcel: "Save as Excel",
    attPrint: "Print Report",

    // Footer
    footerCopyright: "© 2026 Be Ready.",

    // Notifications
    notifTitle: '<i class="fa-solid fa-bell"></i> Instant Notifications',
    notifSubtitle: "Receive all important alerts and notifications",
    notifEnable: "Enable Notifications",
    notifEmail: "Email Notifications",
    notifEmailDesc: "Receive alerts via email",
    notifSMS: "SMS Notifications",
    notifSMSDesc: "Receive instant text messages",
    notifPush: "Push Notifications",
    notifPushDesc: "Instant notifications on your phone",
    notifSecurity: "Security Alerts",
    notifSecurityDesc: "Alert on suspicious activity detected",
    notifSave:
      '<i class="fa-solid fa-floppy-disk"></i> Save Notification Settings',

    // Account Requests
    reqTitle:
      '<i class="fa-solid fa-envelope-open-text"></i> Account Modification Requests',
    reqSubtitle:
      "Submit a request to modify your account data or request additional permissions",
    reqType: "Request Type",
    reqTypeChangeName: "Change Name",
    reqTypeChangeEmail: "Change Email",
    reqTypeChangeRole: "Change Permissions",
    reqTypeChangePhone: "Change Phone Number",
    reqTypeOther: "Other Request",
    reqDetails: "Request Details",
    reqDetailsPlaceholder: "Write your request details here...",
    reqSubmit: '<i class="fa-solid fa-paper-plane"></i> Submit Request',
    reqPending: "Your Previous Requests",
    reqStatusPending: "Under Review",
    reqStatusApproved: "Approved",
    reqStatusRejected: "Rejected",
  },
};

// Language management functions
function getCurrentLanguage() {
  return localStorage.getItem("language") || "ar";
}

function setLanguage(lang) {
  localStorage.setItem("language", lang);
  applyLanguage(lang);
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // Update all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      const value = translations[lang][key];

      // ⚠️ XSS Prevention: Only allow innerHTML for known safe HTML content
      // If content contains HTML tags (like <i> for icons), use innerHTML
      // Otherwise use textContent for safety
      if (
        value.includes("<i") ||
        value.includes("</") ||
        value.includes("<span")
      ) {
        // Known safe HTML from our translations object
        element.innerHTML = value;
      } else {
        // Plain text - safer
        element.textContent = value;
      }
    }
  });

  // Update placeholders - always safe (no HTML)
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      element.placeholder = translations[lang][key];
    }
  });

  // Dispatch event for other scripts to listen
  window.dispatchEvent(
    new CustomEvent("languageChanged", { detail: { language: lang } }),
  );
}

// Initialize language on page load
window.addEventListener("DOMContentLoaded", function () {
  const lang = getCurrentLanguage();
  applyLanguage(lang);
});
