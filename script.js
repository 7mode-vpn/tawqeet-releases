/**
 * Tawqeet (تَوقيت) - Complete Interactive Landing Page & App Simulator
 * Mirrors the real Tauri + Rust + React desktop application faithfully.
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. Complete Bilingual Dictionary (Arabic RTL / English LTR)
  // =========================================================================
  const translations = {
    ar: {
      "nav.simulator": "تجربة تفاعلية",
      "nav.features": "المميزات",
      "nav.platforms": "الأنظمة",
      "nav.screenshots": "صور التطبيق",
      "nav.security": "الأمان",
      "nav.faq": "الأسئلة",
      "header.downloadBtn": "تحميل البرنامج",

      "os.ready": "متاح",
      "os.win78Arch": "32/64 بت",
      "os.soon": "متاح",

      "hero.badgeWindows": "الإصدار 1.0.0 • متوفر رسمياً لـ Windows 10/11 و Windows 7/8 و macOS و Linux",
      "hero.badgeWin78": "إصدار مستقل خاص لـ Windows 7 & 8 / 8.1 • يدعم 32-بت و 64-بت بدون WebView2 أو .NET",
      "hero.badgeMac": "متوفر الآن • macOS Universal (Apple Silicon M1–M4 & Intel) • 6.5 MB",
      "hero.badgeLinux": "متوفر الآن • حزمة Linux الموحدة (AppImage & .deb) • X11 & Wayland",
      "hero.title": "التحكم المطلق في طاقة حاسوبك، <br /><span class=\"gradient-text\">بذكاء وخفة متناهية</span>",
      "hero.description": "برنامج <strong>تَوقيت (Tawqeet)</strong> هو الأداة الأسرع والأذكى لجدولة إيقاف تشغيل الحاسوب، السكون، المراقبة عند الخمول، وخفض مستوى الصوت تدريجياً لراحة نومك — متوفر الآن للتحميل المباشر على <strong>Windows 10/11</strong> و <strong>Windows 7/8 (32/64-bit)</strong> و <strong>macOS</strong> و <strong>Linux</strong>.",
      "hero.downloadMain": "تنزيل تَوقيت لنظام Windows 10/11 (Setup.exe)",
      "hero.downloadMeta": "الإصدار 1.0.0 • 2.7 ميغابايت • Windows 10 & 11 (64-bit) • مجاني 100%",
      "hero.moreOptions": "خيارات Windows إضافية:",
      "hero.portableBtn": "نسخة محمولة (Portable .exe • 6.1 MB)",
      "hero.msiBtn": "حزمة MSI للشركات (3.6 MB)",
      "hero.win78SwitchBtn": "نسخة Windows 7 & 8 (32/64-bit)",

      "hero.downloadWin78": "تنزيل نسخة Windows 7 & 8 (المثبت الموحد 32/64-bit)",
      "hero.downloadWin78Meta": "الإصدار 1.0.0 • 737 كيلوبايت • Win 7 & Win 8/8.1 (32 & 64-bit) • بدون متطلبات إضافية",
      "hero.win78Options": "نسخ منفصلة لـ Windows 7/8:",
      "hero.win78Portable64": "محمولة 64-بت (x64 • 859 KB)",
      "hero.win78Portable32": "محمولة 32-بت (x86 • 772 KB)",
      "hero.win78GithubDirect": "تحميل مباشر من GitHub",
      "hero.win78GithubReleases": "صفحة GitHub Releases",
      "hero.win78Note": "نسخة أصلية مستقلة بلغة C++17 (Win32 + GDI+) تعمل فوراً على Windows 7 و Windows 8 / 8.1 بدون WebView2 أو .NET أو VC++ Redist — مع دعم 32-بت و 64-بت وخفض الصوت ومجدول المهام.",

      "hero.downloadMac": "تحميل تَوقيت لنظام macOS (Universal .dmg)",
      "hero.downloadMacMeta": "الإصدار 1.0.0 • 6.5 MB • Apple Silicon (M1–M4) & Intel • macOS 10.13+ • مجاني 100%",
      "hero.macArchs": "خيارات التحميل:",
      "hero.macUniversalMirror": "مرآة GitHub Releases (.dmg • 6.5 MB)",
      "hero.macNativeNote": "معمارية Universal (ARM64 + Intel) • تكامل pmset و caffeinate وشريط القوائم",

      "hero.downloadLinux": "تحميل تَوقيت لنظام Linux (AppImage • 79.3 MB)",
      "hero.downloadLinuxMeta": "الإصدار 1.0.0 • Ubuntu, Debian, Fedora, Arch • Wayland & X11 • تحميل مباشر",
      "hero.linuxFormats": "حزم التوزيع المتاحة:",
      "hero.linuxAppImageAlt": "حزمة Tawqeet_Linux.AppImage (79.3 MB)",
      "hero.linuxDebAlt": "حزمة Tawqeet_amd64.deb (4.3 MB • Ubuntu/Debian)",
      "hero.linuxRunGuide": "أمر التشغيل القياسي لحزمة AppImage:",
      "hero.copyCmd": "نسخ",

      "hero.allPlatformsLabel": "التحميل المباشر حسب نظامك:",
      "hero.btnWinQuick": "تحميل لـ Win 10/11 (.exe)",
      "hero.btnWin78Quick": "نسخة Win 7/8 (32/64-bit)",
      "hero.btnMacQuick": "تحميل لـ Mac (.dmg)",
      "hero.btnLinuxQuick": "تحميل لـ Linux (.AppImage)",

      "hero.trustClean": "آمن 100% ومفحوص (VirusTotal Clean)",
      "hero.trustNoAds": "بدون إعلانات أو برمجيات تتبع",
      "hero.trustRAM": "استهلاك ذاكرة ضئيل (< 20 MB)",

      "metrics.size": "حجم المثبت",
      "metrics.ram": "استهلاك الذاكرة",
      "metrics.modes": "أوضاع طاقة متكاملة",
      "metrics.timers": "أنماط جدولة ذكية",

      "sim.tag": "محاكي حي مطابق 100% للتطبيق",
      "sim.title": "جرب واجهة البرنامج الكاملة الآن في متصفحك!",
      "sim.desc": "جرّب كافة الأنماط (العد التنازلي، وقت محدد، عند الخمول)، الإعدادات، المهام المجدولة، خفض الصوت، وتنبيهات ما قبل الإيقاف كما لو كان مثبتاً على جهازك.",
      "sim.windowThemeLabel": "مظهر النافذة:",
      "sim.darkMode": "الوضع الليلي",
      "sim.lightMode": "الوضع النهاري",
      "sim.test10s": "اختبار آخر 10 ثوانٍ والتنبيه",
      "sim.fastForwardIdle": "محاكاة خمول سريع",
      "sim.restoreWindow": "استعادة النافذة",
      "sim.keyStart": "بدء",
      "sim.keyPause": "إيقاف / استئناف",
      "sim.keyClose": "رجوع / إغلاق",
      "sim.keyWheel": "انقر على الأرقام أو مرر عجلة الفأرة للتعديل",
      "sim.cmdTitle": "تنفيذ الأمر مباشرة عبر سطر الأوامر",
      "sim.cmdSub": "اختر نظام التشغيل وانسخ الكود لتفعيل إيقاف التشغيل أو إعادة التشغيل حسب الدقائق المحددة أعلاه",
      "sim.copyActivate": "نسخ وتفعيل",
      "sim.copiedActivate": "تم النسخ والتفعيل ✓",
      "sim.cancelLabel": "للإلغاء لاحقاً:",

      "app.name": "تَوقيت",
      "app.dryRunTag": "وضع المحاكاة",
      "app.screenOffNotice": "وضع إطفاء الشاشة الذكي مفعل • ستبقى الشاشة في السكون • اضغط هنا لإلغائه",
      "app.modeCountdown": "العد التنازلي",
      "app.modeSpecific": "وقت محدد",
      "app.modeIdle": "عند الخمول",
      "app.hours": "ساعات",
      "app.minutes": "دقائق",
      "app.seconds": "ثوانٍ",
      "app.hour": "الساعة",
      "app.minute": "الدقيقة",
      "app.morning": "صباحاً",
      "app.evening": "مساءً",
      "app.postpone5m": "+5 د",
      "app.cancelShort": "إلغاء",
      "app.simVolumeLabel": "مستوى الصوت المحاكى:",
      "app.back": "رجوع",
      "app.settingsTitle": "الإعدادات",
      "app.tasksTitle": "المهام المجدولة",
      "app.saveTask": "حفظ",
      "app.wakeSim": "إعادة تشغيل المحاكي",

      "actions.shutdown": "إيقاف التشغيل",
      "actions.restart": "إعادة التشغيل",
      "actions.sleep": "وضع السكون",
      "actions.hibernate": "وضع الإسبات",
      "actions.lock": "قفل الشاشة",
      "actions.sign_out": "تسجيل الخروج",
      "actions.turn_off_display": "إطفاء الشاشة",

      "set.notifications": "الإشعارات",
      "set.hotkeys": "اختصارات لوحة المفاتيح",
      "set.appStartup": "التشغيل مع بدء النظام",
      "set.restore": "استعادة الجدولة عند الإقلاع",
      "set.saveType": "تذكر نوع المؤقت",
      "set.hideClose": "الإخفاء عند الإغلاق",
      "set.preventSleep": "منع السكون أثناء العمل",
      "set.forced": "الإيقاف الإجباري",
      "set.preWarn": "التنبيه والتحذير قبل الإيقاف",
      "set.audioToggle": "تخفيض مستوى الصوت تدريجياً",
      "set.volEvery": "خفض كل",
      "set.volMin": "دقيقة",
      "set.volBy": "بنسبة",
      "set.volMinLvl": "الحد الأدنى",
      "set.langLabel": "اللغة (Language)",
      "set.themeLabel": "المظهر (Theme)",

      "feat.tag": "مميزات استثنائية",
      "feat.title": "كل ما تحتاجه لإدارة طاقة حاسوبك باحترافية",
      "feat.desc": "مبني بلغة Rust وتقنية Tauri 2 ليمنحك سرعة فورية واستهلاكاً شبه معدوم للذاكرة مع تكامل أصلي مع النظام.",
      "feat.f1Title": "7 أوضاع طاقة متكاملة",
      "feat.f1Desc": "تحكم كامل في إيقاف التشغيل، إعادة التشغيل، وضع السكون، الإسبات، قفل الشاشة الفوري، تسجيل الخروج، وإطفاء الشاشة.",
      "feat.f2Title": "جدولة بساعة محددة ومؤقت خمول",
      "feat.f2Desc": "اختر ساعة محددة (مثلاً 02:30 صباحاً) أو وضع «عند الخمول» لتنفيذ الإجراء تلقائياً إذا تركت الجهاز دون استخدام.",
      "feat.f3Title": "تخفيض الصوت تدريجياً قبل النوم",
      "feat.f3Desc": "خفض تلقائي وهادئ لمستوى صوت النظام بنسبة مئوية محددة كل X دقائق حتى يصل للحد الأدنى المريح دون انقطاع مفاجئ.",
      "feat.f4Title": "استمرار الجدولة حتى بعد الإغلاق",
      "feat.f4Desc": "يعمل بصمت في شريط المهام مع تسجيل رسمي في Windows Task Scheduler 2.0 واستعادة تلقائية للجدولة عند إقلاع النظام.",
      "feat.f5Title": "إطفاء الشاشة الذكي ومنع السكون",
      "feat.f5Desc": "قفل إطفاء الشاشة لحمايتها من حركة الفأرة العرضية، مع منع السكون التلقائي للنظام طوال فترة عمل المؤقت.",
      "feat.f6Title": "تنبيه قبل التنفيذ ووضع المحاكاة",
      "feat.f6Desc": "نافذة تحذيرية أنيقة قبل الإطفاء بمهلة قابلة للتخصيص مع زر تأجيل 5 دقائق، بالإضافة إلى وضع Dry-Run للتجربة الآمنة.",

      "plat.tag": "دعم متعدد المنصات",
      "plat.title": "مصمم ليعمل بكفاءة أصلية على نظامك",
      "plat.desc": "جميع الإصدارات الرسمية لأنظمة Windows 10/11 و Windows 7/8 (32/64-bit) و macOS Universal و Linux جاهزة للتحميل المباشر الآن.",
      "plat.availableNow": "متوفر الآن • v1.0.0",
      "plat.availableWin78": "متوفر الآن • 32-bit & 64-bit",
      "plat.availableMac": "متوفر الآن • Universal .dmg",
      "plat.availableLinux": "متوفر الآن • AppImage & .deb",
      "plat.comingSoon": "متوفر الآن • Universal .dmg",
      "plat.comingSoonLinux": "متوفر الآن • AppImage & .deb",
      "plat.win1": "Windows 10 (1903+) & Windows 11 (64-bit)",
      "plat.win2": "تكامل Win32 Native & Task Scheduler 2.0",
      "plat.win3": "يتوفر مثبت Setup ونسخة Portable و MSI",
      "plat.winDownload": "تحميل لـ Win 10/11 (.exe)",
      "plat.win78Title": "Windows 7 & 8 (32/64-bit)",
      "plat.w78_1": "Windows 7 RTM/SP1 و Windows 8 / 8.1 (معمارية x86 و x64)",
      "plat.w78_2": "نواة C++17 أصلية مستقلة بالكامل بدون WebView2 أو .NET",
      "plat.w78_3": "مثبت موحد ذكي + نسختين Portable منفصلتين (32 & 64-bit)",
      "plat.w78Download": "تحميل مثبت Win 7/8 (737 KB)",
      "plat.w78Sub64": "محمولة 64-بت",
      "plat.w78Sub32": "محمولة 32-بت",
      "plat.w78SubGit": "GitHub",
      "plat.mac1": "Apple Silicon (M1–M4) & Intel x86_64",
      "plat.mac2": "تكامل pmset و caffeinate و LaunchAgents",
      "plat.mac3": "أزرار Mac الأصلية وشريط القوائم العلوي",
      "plat.macDownload": "تحميل لنظام Mac (6.5 MB • .dmg)",
      "plat.macSubGit": "مرآة GitHub",
      "plat.lin1": "Ubuntu, Debian, Fedora, Arch, Mint",
      "plat.lin2": "تكامل systemd user timers و PipeWire",
      "plat.lin3": "متوافق مع X11 و Wayland بدون Root",
      "plat.linDownload": "تحميل AppImage (79.3 MB)",
      "plat.linSubDeb": "حزمة .deb (4.3 MB)",
      "plat.linSubGit": "صفحة GitHub",

      "shots.tag": "لقطات حقيقية",
      "shots.title": "تصميم أنيق يندمج بسلاسة مع سطح المكتب",
      "shots.desc": "انقر على أي صورة لتكبيرها واستعراض الواجهات النهارية والليلية والإعدادات.",
      "shots.caption1": "الوضعان النهاري والداكن للواجهة",
      "shots.caption2": "الواجهة الرئيسية - الوضع الفاتح",
      "shots.caption3": "نوافذ الإعدادات الكاملة والصوت",
      "shots.caption4": "الإعدادات العامة - الوضع الداكن",
      "shots.caption5": "ضبط خفض الصوت التدريجي",
      "shots.caption6": "تخصيص المظهر واللغة",

      "sec.title": "الأمان والتحقق من سلامة الملفات الرسمية",
      "sec.desc": "جميع الحزم الرسمية لأنظمة Windows و macOS و Linux مفحوصة وتطابق بصمات SHA-256 الموثقة أدناه.",
      "sec.colFile": "الملف",
      "sec.colType": "الحزمة",
      "sec.colSize": "الحجم",
      "sec.colHash": "تجزئة SHA-256 للتحقق",
      "sec.colAction": "إجراء",

      "faq.tag": "إجابات واضحة",
      "faq.title": "الأسئلة الأكثر شيوعاً",
      "faq.q1": "هل برنامج تَوقيت مجاني بالفعل؟ هل هناك مشتريات داخل التطبيق؟",
      "faq.a1": "نعم، برنامج تَوقيت مجاني بالكامل 100% ولا يحتوي على أي إعلانات، أو اشتراكات، أو مشتريات خفية. جميع المميزات متاحة مجاناً لكافة المستخدمين.",
      "faq.q2": "هل البرنامج مفتوح المصدر أم مغلق المصدر؟",
      "faq.a2": "البرنامج مجاني ومغلق المصدر (Closed Source Freeware) ومحمي بحقوق الملكية الفكرية، ويتم توزيعه حصرياً كملفات تنفيذية رسمية جاهزة للتشغيل.",
      "faq.q3": "ماذا يحدث إذا قمت بإغلاق نافذة البرنامج بعد ضبط المؤقت؟",
      "faq.a3": "يستمر البرنامج في العمل بصمت في شريط المهام بجانب الساعة، كما يدعم تسجيل المهام في مجدول مهام ويندوز (Windows Task Scheduler 2.0) واستعادة المؤقت تلقائياً عند الإقلاع.",
      "faq.q4": "هل تتوفر نسخ macOS و Linux رسمياً الآن؟",
      "faq.a4": "نعم! جميع النسخ متوفرة الآن للتحميل المباشر: حزمة Windows 10/11، ونسخة Windows 7/8 المستقلة (32/64-bit)، وحزمة macOS Universal (.dmg) لأجهزة Apple Silicon و Intel، وحزمتا Linux (AppImage و .deb) متوفرتان جميعاً أعلى الصفحة.",
      "faq.q5": "كيف تعمل ميزة «عند الخمول» وميزة تخفيض الصوت تدريجياً؟",
      "faq.a5": "يراقب وضع الخمول حركة الفأرة ولوحة المفاتيح وينفذ الإجراء المختار فقط إذا تُرك الجهاز خاملاً للمدة المحددة. أما ميزة الصوت فتخفض مستوى الصوت بنسبة دورية هادئة كل X دقيقة حتى تصل للحد الأدنى.",
      "faq.q6": "هل يعمل تَوقيت على Windows 7 و Windows 8 بمعمارية 32-بت و 64-بت؟",
      "faq.a6": "نعم! تم بناء إصدار مستقل تماماً ومخصص لأنظمة Windows 7 و Windows 8 / 8.1 بلغة C++17 الأصلية وواجهة GDI+ بدون الحاجة لـ WebView2 أو .NET. المثبت الموحد (Tawqeet_Win7_8_Setup.exe) يكتشف معمارية جهازك تلقائياً، كما تتوفر نسختا Portable منفصلتان لـ 64-bit و 32-bit للتحميل من الموقع أو GitHub.",

      "cta.title": "جاهز لتجربة التحكم الذكي في حاسوبك؟",
      "cta.desc": "حمّل تَوقيت الآن مجاناً واختر نظام التشغيل الخاص بك.",
      "cta.btnWin": "تحميل لـ Win 10/11 (2.7 MB)",
      "cta.btnWin78": "نسخة Win 7/8 32/64-bit (737 KB)",
      "cta.btnMac": "تحميل لـ Mac (.dmg)",
      "cta.btnLinux": "تحميل لـ Linux (.AppImage)",

      "footer.copy": "جميع الحقوق محفوظة © 2026 محمد أحمد (Mohammed Ahmed - 7mode-vpn). <br />برنامج مجاني مغلق المصدر لجدولة طاقة الحاسوب.",
      "footer.license": "اتفاقية الترخيص (EULA)",
      "footer.changelog": "سجل الإصدارات",
      "footer.security": "سياسة الأمان",

      "modal.tryWindows": "تحميل نسخة Windows المتوفرة الآن",
      "modal.tryBrowser": "جرب المحاكي الكامل في المتصفح"
    },

    en: {
      "nav.simulator": "Live Simulator",
      "nav.features": "Features",
      "nav.platforms": "Platforms",
      "nav.screenshots": "Screenshots",
      "nav.security": "Security",
      "nav.faq": "FAQ",
      "header.downloadBtn": "Download App",

      "os.ready": "Ready",
      "os.win78Arch": "32/64-bit",
      "os.soon": "Ready",

      "hero.badgeWindows": "Version 1.0.0 • Now Available for Windows 10/11, Windows 7/8, macOS & Linux",
      "hero.badgeWin78": "Dedicated Native Edition for Windows 7 & 8 / 8.1 • 32-bit & 64-bit • Zero Dependencies",
      "hero.badgeMac": "Available Now • macOS Universal (Apple Silicon M1–M4 & Intel) • 6.5 MB",
      "hero.badgeLinux": "Available Now • Linux Standalone (AppImage & .deb) • X11 & Wayland",
      "hero.title": "Absolute Control Over Your PC's Power, <br /><span class=\"gradient-text\">Smart & Ultra-Lightweight</span>",
      "hero.description": "<strong>Tawqeet</strong> is the smartest, fastest power scheduler to automate shutdown, sleep, idle monitoring, and gradual bedtime volume dimming — available for direct download across <strong>Windows 10/11</strong>, <strong>Windows 7/8 (32/64-bit)</strong>, <strong>macOS</strong>, and <strong>Linux</strong>.",
      "hero.downloadMain": "Download Tawqeet for Windows 10/11 (Setup.exe)",
      "hero.downloadMeta": "Version 1.0.0 • 2.7 MB • Windows 10 & 11 (64-bit) • 100% Free",
      "hero.moreOptions": "More Windows options:",
      "hero.portableBtn": "Portable Edition (.exe • 6.1 MB)",
      "hero.msiBtn": "Enterprise MSI Package (3.6 MB)",
      "hero.win78SwitchBtn": "Windows 7 & 8 Edition (32/64-bit)",

      "hero.downloadWin78": "Download for Windows 7 & 8 (Unified 32/64-bit Setup)",
      "hero.downloadWin78Meta": "Version 1.0.0 • 737 KB • Win 7 & Win 8/8.1 (32 & 64-bit) • Zero Dependencies",
      "hero.win78Options": "Separate Windows 7/8 Builds:",
      "hero.win78Portable64": "Portable 64-bit (x64 • 859 KB)",
      "hero.win78Portable32": "Portable 32-bit (x86 • 772 KB)",
      "hero.win78GithubDirect": "Direct Download on GitHub",
      "hero.win78GithubReleases": "GitHub Releases Page",
      "hero.win78Note": "Standalone native C++17 (Win32 + GDI+) edition built exclusively for Windows 7 and Windows 8 / 8.1 with zero WebView2, .NET, or VC++ Redist dependencies — full 32-bit & 64-bit support.",

      "hero.downloadMac": "Download Tawqeet for macOS (Universal .dmg)",
      "hero.downloadMacMeta": "Version 1.0.0 • 6.5 MB • Apple Silicon (M1–M4) & Intel • macOS 10.13+ • 100% Free",
      "hero.macArchs": "Download Options:",
      "hero.macUniversalMirror": "GitHub Releases Mirror (.dmg • 6.5 MB)",
      "hero.macNativeNote": "Universal Binary (ARM64 + Intel) • Native pmset, caffeinate & Menu Bar",

      "hero.downloadLinux": "Download Tawqeet for Linux (AppImage • 79.3 MB)",
      "hero.downloadLinuxMeta": "Version 1.0.0 • Ubuntu, Debian, Fedora, Arch • Wayland & X11 • Direct Download",
      "hero.linuxFormats": "Available Packages:",
      "hero.linuxAppImageAlt": "Tawqeet_Linux.AppImage (79.3 MB)",
      "hero.linuxDebAlt": "Tawqeet_amd64.deb (4.3 MB • Ubuntu/Debian)",
      "hero.linuxRunGuide": "Standard AppImage Run Command:",
      "hero.copyCmd": "Copy",

      "hero.allPlatformsLabel": "Direct download for your OS:",
      "hero.btnWinQuick": "Download Win 10/11 (.exe)",
      "hero.btnWin78Quick": "Win 7/8 Edition (32/64-bit)",
      "hero.btnMacQuick": "Download for Mac (.dmg)",
      "hero.btnLinuxQuick": "Download for Linux (.AppImage)",

      "hero.trustClean": "100% Safe (VirusTotal Clean)",
      "hero.trustNoAds": "No Ads, No Telemetry, No Bloat",
      "hero.trustRAM": "Ultra-Low Memory Footprint (< 20 MB)",

      "metrics.size": "Installer Size",
      "metrics.ram": "RAM Usage",
      "metrics.modes": "Power Actions",
      "metrics.timers": "Timer Modes",

      "sim.tag": "100% Faithful Live Desktop Simulator",
      "sim.title": "Experience the Full App Right in Your Browser!",
      "sim.desc": "Test all 3 timer modes (Countdown, Specific Time, On Idle), Settings, Scheduled Tasks, Volume Dimming, and Pre-Execution Alerts just like the installed desktop app.",
      "sim.windowThemeLabel": "Window Theme:",
      "sim.darkMode": "Dark Mode",
      "sim.lightMode": "Light Mode",
      "sim.test10s": "Test Final 10s & Warning",
      "sim.fastForwardIdle": "Fast-Forward Idle",
      "sim.restoreWindow": "Restore Window",
      "sim.keyStart": "Start",
      "sim.keyPause": "Pause / Resume",
      "sim.keyClose": "Back / Close",
      "sim.keyWheel": "Click digits or scroll mouse wheel to edit",
      "sim.cmdTitle": "Instant System Command Generator",
      "sim.cmdSub": "Choose your OS and copy the code to activate shutdown, restart, or sleep for the configured duration",
      "sim.copyActivate": "Copy & Activate",
      "sim.copiedActivate": "Copied & Activated ✓",
      "sim.cancelLabel": "To cancel later:",

      "app.name": "Tawqeet",
      "app.dryRunTag": "Dry-Run",
      "app.screenOffNotice": "Smart Screen Off active • Display stays asleep • Click here to cancel",
      "app.modeCountdown": "Countdown",
      "app.modeSpecific": "Specific Time",
      "app.modeIdle": "On Idle",
      "app.hours": "HOURS",
      "app.minutes": "MINUTES",
      "app.seconds": "SECONDS",
      "app.hour": "HOUR",
      "app.minute": "MINUTE",
      "app.morning": "AM",
      "app.evening": "PM",
      "app.postpone5m": "+5m",
      "app.cancelShort": "Cancel",
      "app.simVolumeLabel": "Simulated Volume:",
      "app.back": "Back",
      "app.settingsTitle": "Settings",
      "app.tasksTitle": "Scheduled Tasks",
      "app.saveTask": "Save",
      "app.wakeSim": "Reset Simulator",

      "actions.shutdown": "SHUT DOWN",
      "actions.restart": "RESTART",
      "actions.sleep": "SLEEP",
      "actions.hibernate": "HIBERNATE",
      "actions.lock": "LOCK",
      "actions.sign_out": "SIGN OUT",
      "actions.turn_off_display": "TURN OFF DISPLAY",

      "set.notifications": "Notifications",
      "set.hotkeys": "Hotkeys",
      "set.appStartup": "Application startup",
      "set.restore": "Restore timer on boot",
      "set.saveType": "Save timer type",
      "set.hideClose": "Hide on close",
      "set.preventSleep": "Prevent sleep mode",
      "set.forced": "Forced shutdown",
      "set.preWarn": "Warning alert before action",
      "set.audioToggle": "Decrease volume gradually",
      "set.volEvery": "Decrease every",
      "set.volMin": "min",
      "set.volBy": "Decrease by",
      "set.volMinLvl": "Min level",
      "set.langLabel": "Language",
      "set.themeLabel": "Theme",

      "feat.tag": "Unmatched Capabilities",
      "feat.title": "Everything You Need to Master PC Power",
      "feat.desc": "Built with Rust & Tauri 2 for instant responsiveness, negligible RAM overhead, and deep OS-level reliability.",
      "feat.f1Title": "7 Comprehensive Power Modes",
      "feat.f1Desc": "Full control over Shut Down, Restart, Sleep, Hibernate, Workstation Lock, Sign Out, and Turn Off Display.",
      "feat.f2Title": "Specific Clock & On-Idle Modes",
      "feat.f2Desc": "Schedule an exact time (e.g., 02:30 AM) or let Tawqeet trigger automatically when your mouse and keyboard remain idle.",
      "feat.f3Title": "Gradual Bedtime Volume Dimmer",
      "feat.f3Desc": "Smoothly lowers system audio by X% every Y minutes down to your chosen floor volume while you fall asleep.",
      "feat.f4Title": "Persists Even If App Is Closed",
      "feat.f4Desc": "Runs silently in the System Tray with native Windows Task Scheduler 2.0 integration and automatic boot restoration.",
      "feat.f5Title": "Smart Screen Off & Sleep Guard",
      "feat.f5Desc": "Locks your screen off against accidental mouse nudges and keeps Windows awake until your timer completes.",
      "feat.f6Title": "Pre-Execution Alert & Dry-Run Mode",
      "feat.f6Desc": "Graceful warning banner with a 5-minute snooze button before execution, plus safe Dry-Run simulation testing.",

      "plat.tag": "Cross-Platform Architecture",
      "plat.title": "Engineered for Native OS Performance",
      "plat.desc": "All official editions for Windows 10/11, Windows 7/8 (32/64-bit), macOS Universal, and Linux are live and ready for direct download today.",
      "plat.availableNow": "Available Now • v1.0.0",
      "plat.availableWin78": "Available Now • 32-bit & 64-bit",
      "plat.availableMac": "Available Now • Universal .dmg",
      "plat.availableLinux": "Available Now • AppImage & .deb",
      "plat.comingSoon": "Available Now • Universal .dmg",
      "plat.comingSoonLinux": "Available Now • AppImage & .deb",
      "plat.win1": "Windows 10 (1903+) & Windows 11 (64-bit)",
      "plat.win2": "Native Win32 & Windows Task Scheduler 2.0",
      "plat.win3": "Setup Installer, Portable .exe & Enterprise MSI",
      "plat.winDownload": "Download Win 10/11 (.exe)",
      "plat.win78Title": "Windows 7 & 8 (32/64-bit)",
      "plat.w78_1": "Windows 7 RTM/SP1 & Windows 8 / 8.1 (x86 32-bit & x64 64-bit)",
      "plat.w78_2": "Standalone native C++17 & GDI+ core — zero WebView2 or .NET required",
      "plat.w78_3": "Unified Setup Installer + separate 32-bit & 64-bit Portable binaries",
      "plat.w78Download": "Download Win 7/8 Setup (737 KB)",
      "plat.w78Sub64": "Portable 64-bit",
      "plat.w78Sub32": "Portable 32-bit",
      "plat.w78SubGit": "GitHub",
      "plat.mac1": "Apple Silicon (M1–M4) & Intel x86_64",
      "plat.mac2": "Native pmset, caffeinate & LaunchAgents",
      "plat.mac3": "Traffic Lights UI & macOS Menu Bar",
      "plat.macDownload": "Download for Mac (6.5 MB • .dmg)",
      "plat.macSubGit": "GitHub Mirror",
      "plat.lin1": "Ubuntu, Debian, Fedora, Arch, Mint",
      "plat.lin2": "systemd user timers & PipeWire/PulseAudio",
      "plat.lin3": "Works on X11 & Wayland without Root",
      "plat.linDownload": "Download AppImage (79.3 MB)",
      "plat.linSubDeb": ".deb Package (4.3 MB)",
      "plat.linSubGit": "GitHub Releases",

      "shots.tag": "Real App Previews",
      "shots.title": "Clean UI Crafted for Modern Desktops",
      "shots.desc": "Click any screenshot to inspect light mode, dark mode, audio dimming, and settings.",
      "shots.caption1": "Light & Dark Theme Side-by-Side",
      "shots.caption2": "Main Timer Interface - Light Theme",
      "shots.caption3": "Settings & Audio Dimming Showcase",
      "shots.caption4": "General Settings - Dark Theme",
      "shots.caption5": "Gradual Volume Reduction Preferences",
      "shots.caption6": "Appearance & Language Options",

      "sec.title": "Security & Verified Checksums",
      "sec.desc": "All official Windows, macOS, and Linux packages are verified against the SHA-256 hashes below before distribution.",
      "sec.colFile": "File",
      "sec.colType": "Package",
      "sec.colSize": "Size",
      "sec.colHash": "SHA-256 Verification Hash",
      "sec.colAction": "Action",

      "faq.tag": "Clear Answers",
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Is Tawqeet genuinely free? Are there any hidden purchases?",
      "faq.a1": "Yes, Tawqeet is 100% freeware with zero ads, subscriptions, or paywalls. Every feature is unlocked for everyone.",
      "faq.q2": "Is Tawqeet open source or closed source?",
      "faq.a2": "Tawqeet is proprietary closed-source freeware distributed exclusively as verified official executables.",
      "faq.q3": "What happens if I close the window while a timer is running?",
      "faq.a3": "Tawqeet keeps running in your system tray, syncs with Windows Task Scheduler 2.0, and can restore active schedules on reboot.",
      "faq.q4": "Are macOS and Linux builds available now?",
      "faq.a4": "Yes! Windows 10/11, Windows 7/8 (32/64-bit), macOS Universal (.dmg for Apple Silicon & Intel), and Linux (AppImage & .deb) are all officially available for direct download at the top of this page.",
      "faq.q5": "How do On-Idle mode and Gradual Volume Dimming work?",
      "faq.a5": "On-Idle monitors mouse and keyboard inactivity and triggers only when idle reaches your set duration. Volume Dimming smoothly lowers audio by X% every Y minutes down to your floor level.",
      "faq.q6": "Does Tawqeet support Windows 7 and Windows 8 (32-bit & 64-bit)?",
      "faq.a6": "Yes! We built a separate native C++17 Win32 + GDI+ edition specifically for Windows 7 and Windows 8 / 8.1 that needs zero WebView2, .NET, or VC++ Redistributable. The unified Setup auto-detects 32-bit/64-bit, and standalone x64 & x86 Portable binaries are available on both this site and GitHub.",

      "cta.title": "Ready for Smarter Power Control?",
      "cta.desc": "Download Tawqeet free today and choose your platform.",
      "cta.btnWin": "Download Win 10/11 (2.7 MB)",
      "cta.btnWin78": "Win 7/8 32/64-bit (737 KB)",
      "cta.btnMac": "Download for Mac (.dmg)",
      "cta.btnLinux": "Download for Linux (.AppImage)",

      "footer.copy": "Copyright © 2026 Mohammed Ahmed (7mode-vpn). All rights reserved. <br />Proprietary Freeware for Desktop Power Scheduling.",
      "footer.license": "License (EULA)",
      "footer.changelog": "Changelog",
      "footer.security": "Security Policy",

      "modal.tryWindows": "Download Windows Edition Now",
      "modal.tryBrowser": "Try Full Simulator in Browser"
    }
  };

  let currentLang = localStorage.getItem('tawqeet_lang') || 'ar';
  let currentTheme = localStorage.getItem('tawqeet_theme') || 'dark';
  let currentOsTab = 'windows';

  const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
    }
    return fallbackCopyText(text);
  }

  function fallbackCopyText(text) {
    return new Promise((resolve, reject) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('execCommand copy failed'));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  // =========================================================================
  // 2. Language, Page Theme & Mobile Navigation
  // =========================================================================
  const langToggleBtn = document.getElementById('langToggleBtn');
  const langLabel = document.getElementById('langLabel');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  function applyPageLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('tawqeet_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    if (langLabel) langLabel.textContent = (lang === 'ar') ? 'English' : 'العربية';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Update OS hero badge text for selected tab
    updateHeroBadgeText();

    // Sync simulator UI texts
    syncSimLanguageUI();
  }

  function applyPageTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('tawqeet_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyPageLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyPageTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileNavDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNavDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // =========================================================================
  // 3. Multi-OS Download Tabs (Win 10/11 / Win 7&8 / macOS / Linux) + Modal
  // =========================================================================
  const tabWindows = document.getElementById('tabWindows');
  const tabWin78 = document.getElementById('tabWin78');
  const tabMac = document.getElementById('tabMac');
  const tabLinux = document.getElementById('tabLinux');
  const winSection = document.getElementById('windowsDownloadSection');
  const win78Section = document.getElementById('win78DownloadSection');
  const macSection = document.getElementById('macDownloadSection');
  const linuxSection = document.getElementById('linuxDownloadSection');
  const switchToWin78Btn = document.getElementById('switchToWin78Btn');
  const heroBadgeText = document.getElementById('heroBadgeText');

  function updateHeroBadgeText() {
    if (!heroBadgeText) return;
    const key = currentOsTab === 'win78'
      ? 'hero.badgeWin78'
      : (currentOsTab === 'mac' ? 'hero.badgeMac' : (currentOsTab === 'linux' ? 'hero.badgeLinux' : 'hero.badgeWindows'));
    heroBadgeText.textContent = translations[currentLang][key];
  }

  function switchOsTab(os) {
    currentOsTab = os;
    [tabWindows, tabWin78, tabMac, tabLinux].forEach(t => {
      if (!t) return;
      const active = t.getAttribute('data-os') === os;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (winSection) winSection.style.display = (os === 'windows') ? 'block' : 'none';
    if (win78Section) win78Section.style.display = (os === 'win78') ? 'block' : 'none';
    if (macSection) macSection.style.display = (os === 'mac') ? 'block' : 'none';
    if (linuxSection) linuxSection.style.display = (os === 'linux') ? 'block' : 'none';
    updateHeroBadgeText();
  }

  if (tabWindows) tabWindows.addEventListener('click', () => switchOsTab('windows'));
  if (tabWin78) tabWin78.addEventListener('click', () => switchOsTab('win78'));
  if (switchToWin78Btn) switchToWin78Btn.addEventListener('click', () => switchOsTab('win78'));
  if (tabMac) tabMac.addEventListener('click', () => switchOsTab('mac'));
  if (tabLinux) tabLinux.addEventListener('click', () => switchOsTab('linux'));

  // Auto-detect visitor OS (including Windows 7 / 8 / 8.1 NT 6.1–6.3)
  const ua = (navigator.userAgent || '').toLowerCase();
  if (ua.includes('windows nt 6.1') || ua.includes('windows nt 6.2') || ua.includes('windows nt 6.3')) {
    switchOsTab('win78');
  } else if (ua.includes('mac os') || ua.includes('macintosh')) {
    switchOsTab('mac');
  } else if (ua.includes('linux') && !ua.includes('android')) {
    switchOsTab('linux');
  }

  // Copy Linux command
  const copyLinuxCmdBtn = document.getElementById('copyLinuxCmdBtn');
  if (copyLinuxCmdBtn) {
    copyLinuxCmdBtn.addEventListener('click', () => {
      const cmd = 'chmod +x Tawqeet_Linux.AppImage && ./Tawqeet_Linux.AppImage';
      copyToClipboard(cmd).then(() => {
        const span = copyLinuxCmdBtn.querySelector('.copy-text');
        if (span) {
          span.textContent = currentLang === 'ar' ? 'تم النسخ!' : 'Copied!';
          copyLinuxCmdBtn.style.background = '#10b981';
          setTimeout(() => {
            span.textContent = translations[currentLang]['hero.copyCmd'];
            copyLinuxCmdBtn.style.background = '';
          }, 1800);
        }
      });
    });
  }

  // Platform Release Modal (macOS & Linux honest status)
  const osStatusModal = document.getElementById('osStatusModal');
  const osModalCloseBtn = document.getElementById('osModalCloseBtn');
  const osModalIcon = document.getElementById('osModalIcon');
  const osModalBadge = document.getElementById('osModalBadge');
  const osModalTitle = document.getElementById('osModalTitle');
  const osModalDesc = document.getElementById('osModalDesc');
  const osModalTrySimBtn = document.getElementById('osModalTrySimBtn');

  function openOsStatusModal(platform) {
    if (!osStatusModal) return;
    const isAr = currentLang === 'ar';
    if (platform === 'mac') {
      switchOsTab('mac');
      if (osModalIcon) {
        osModalIcon.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30"><path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.62.72-1.17 1.89-1.02 3.01 1.1.09 2.2-.53 2.88-1.36z"/></svg>';
      }
      if (osModalBadge) osModalBadge.textContent = isAr ? 'متاح الآن • حزمة macOS Universal (.dmg)' : 'Available Now • macOS Universal (.dmg)';
      if (osModalTitle) osModalTitle.textContent = isAr ? 'تَوقيت لنظام macOS متوفر الآن' : 'Tawqeet for macOS Is Live';
      if (osModalDesc) {
        osModalDesc.textContent = isAr
          ? 'نسخة macOS الرسمية (المتوافقة مع Apple Silicon M1–M4 ومعالجات Intel وتكامل pmset و caffeinate) جاهزة للتحميل المباشر عبر Tawqeet_macOS.dmg.'
          : 'The official macOS edition (Apple Silicon M1–M4 & Intel with native pmset & caffeinate) is live for direct download as Tawqeet_macOS.dmg.';
      }
    } else {
      switchOsTab('linux');
      if (osModalIcon) {
        osModalIcon.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" style="color:#10b981;"><path fill="currentColor" d="M12 2C9.5 2 7.5 4 7.5 6.5c0 .6.1 1.2.3 1.7C6.6 9 5.8 10.4 5.8 12c0 2.2 1.4 4.1 3.4 4.7-.2.6-.2 1.3-.2 2 0 1.8 1.3 3.3 3 3.3s3-1.5 3-3.3c0-.7-.1-1.4-.2-2 2-.6 3.4-2.5 3.4-4.7 0-1.6-.8-3-2-3.8.2-.5.3-1.1.3-1.7C16.5 4 14.5 2 12 2zm-1.5 4.5c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm3 0c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm-1.5 2c1 0 1.8.4 2.2 1-.4.4-1.2.7-2.2.7s-1.8-.3-2.2-.7c.4-.6 1.2-1 2.2-1z"/></svg>';
      }
      if (osModalBadge) osModalBadge.textContent = isAr ? 'متاح الآن • Linux AppImage & .deb' : 'Available Now • Linux AppImage & .deb';
      if (osModalTitle) osModalTitle.textContent = isAr ? 'تَوقيت لنظام Linux متوفر الآن' : 'Tawqeet for Linux Is Live';
      if (osModalDesc) {
        osModalDesc.textContent = isAr
          ? 'نسخة Linux الأصلية المتكاملة مع systemd user timers و PipeWire / PulseAudio جاهزة الآن للتحميل عبر حزم Tawqeet_Linux.AppImage و Tawqeet_amd64.deb.'
          : 'The native Linux edition (systemd user timers & PipeWire/PulseAudio) is live now via Tawqeet_Linux.AppImage and Tawqeet_amd64.deb packages.';
      }
    }
    osStatusModal.style.display = 'flex';
  }

  document.querySelectorAll('.os-info-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const plat = btn.getAttribute('data-platform') || 'linux';
      openOsStatusModal(plat);
    });
  });

  if (osModalCloseBtn) osModalCloseBtn.addEventListener('click', () => { osStatusModal.style.display = 'none'; });
  if (osModalTrySimBtn) osModalTrySimBtn.addEventListener('click', () => { osStatusModal.style.display = 'none'; });
  if (osStatusModal) {
    osStatusModal.addEventListener('click', (e) => {
      if (e.target === osStatusModal) osStatusModal.style.display = 'none';
    });
  }

  // =========================================================================
  // 4. Full Pixel-Faithful In-Browser Tawqeet App Simulator
  // =========================================================================
  const simAppFrame = document.getElementById('simAppFrame');
  const simTrayDock = document.getElementById('simTrayDock');
  const simTrayRestoreBtn = document.getElementById('simTrayRestoreBtn');
  const simTrayText = document.getElementById('simTrayText');

  const simThemeDarkBtn = document.getElementById('simThemeDarkBtn');
  const simThemeLightBtn = document.getElementById('simThemeLightBtn');
  const simAppThemeDarkBtn = document.getElementById('simAppThemeDarkBtn');
  const simAppThemeLightBtn = document.getElementById('simAppThemeLightBtn');
  const simTestWarningBtn = document.getElementById('simTestWarningBtn');
  const simTestIdleFinishBtn = document.getElementById('simTestIdleFinishBtn');

  const simScreenOffBtn = document.getElementById('simScreenOffBtn');
  const simScreenOffBanner = document.getElementById('simScreenOffBanner');
  const simTasksBtn = document.getElementById('simTasksBtn');
  const simSettingsBtn = document.getElementById('simSettingsBtn');
  const simMinimizeBtn = document.getElementById('simMinimizeBtn');
  const simCloseBtn = document.getElementById('simCloseBtn');

  const simSettingsView = document.getElementById('simSettingsView');
  const simTasksView = document.getElementById('simTasksView');
  const simSettingsBackBtn = document.getElementById('simSettingsBackBtn');
  const simSettingsCloseBtn = document.getElementById('simSettingsCloseBtn');
  const simTasksBackBtn = document.getElementById('simTasksBackBtn');
  const simTasksCloseBtn = document.getElementById('simTasksCloseBtn');

  const simDryRunToggleBtn = document.getElementById('simDryRunToggleBtn');
  const simDryRunPill = document.getElementById('simDryRunPill');

  const simThreeUnitView = document.getElementById('simThreeUnitView');
  const simSpecificView = document.getElementById('simSpecificView');
  const simDigitH = document.getElementById('simDigitH');
  const simDigitM = document.getElementById('simDigitM');
  const simDigitS = document.getElementById('simDigitS');
  const simInputH = document.getElementById('simInputH');
  const simInputM = document.getElementById('simInputM');
  const simInputS = document.getElementById('simInputS');

  const simSpecDigitH = document.getElementById('simSpecDigitH');
  const simSpecDigitM = document.getElementById('simSpecDigitM');
  const simSpecInputH = document.getElementById('simSpecInputH');
  const simSpecInputM = document.getElementById('simSpecInputM');
  const simPeriodAM = document.getElementById('simPeriodAM');
  const simPeriodPM = document.getElementById('simPeriodPM');

  const simTargetBanner = document.getElementById('simTargetBanner');
  const simWarningCard = document.getElementById('simWarningCard');
  const simWarningMsg = document.getElementById('simWarningMsg');
  const simWarningSub = document.getElementById('simWarningSub');
  const simPostponeBtn = document.getElementById('simPostponeBtn');
  const simWarnCancelBtn = document.getElementById('simWarnCancelBtn');

  const simPlayPauseBtn = document.getElementById('simPlayPauseBtn');
  const simPlaySvg = document.getElementById('simPlaySvg');
  const simPauseBars = document.getElementById('simPauseBars');
  const simTrashBtn = document.getElementById('simTrashBtn');

  const simActionBtn = document.getElementById('simActionBtn');
  const simActionText = document.getElementById('simActionText');
  const simActionMenu = document.getElementById('simActionMenu');

  const simVolumeStatusBar = document.getElementById('simVolumeStatusBar');
  const simVolFill = document.getElementById('simVolFill');
  const simVolPercent = document.getElementById('simVolPercent');

  const simToast = document.getElementById('simToast');
  const simPowerOverlay = document.getElementById('simPowerOverlay');
  const simPowerTitle = document.getElementById('simPowerTitle');
  const simPowerDesc = document.getElementById('simPowerDesc');
  const simPowerWakeBtn = document.getElementById('simPowerWakeBtn');

  // Simulator State
  const sim = {
    mode: 'countdown', // 'countdown' | 'specific_time' | 'idle'
    status: 'idle',    // 'idle' | 'running' | 'paused'
    action: 'shutdown',
    countdownSec: 30 * 60,
    idleThresholdSec: 20 * 60,
    remainingSec: 30 * 60,
    currentIdleSec: 0,
    specHour: 2,
    specMinute: 30,
    specPeriod: 'AM',
    screenOffLock: false,
    simVolume: 80,
    volumeTickCounter: 0,
    settings: {
      notifications: true,
      hotkeys: true,
      appStartup: false,
      restoreOnStartup: true,
      saveTimerType: true,
      hideOnClose: true,
      preventSleep: true,
      forcedShutdown: false,
      preExecutionWarning: true,
      warningSeconds: 30,
      decreaseVolumeGradually: false,
      volInterval: 5,
      volStep: 5,
      volFloor: 5,
      dryRun: false,
      appTheme: 'dark'
    },
    tasks: [
      { id: 1, titleAr: 'إطفاء ليلي تلقائي', titleEn: 'Nightly Auto Shutdown', time: '02:00', action: 'shutdown', repeat: 'daily', enabled: true },
      { id: 2, titleAr: 'سكون استراحة الظهيرة', titleEn: 'Afternoon Sleep Break', time: '14:30', action: 'sleep', repeat: 'weekdays', enabled: false }
    ],
    intervalId: null,
    toastTimer: null
  };

  function playSoftChime() {
    if (!sim.settings.notifications) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.46);
    } catch (_) { /* ignore audio policy errors */ }
  }

  function showSimToast(msg) {
    if (!simToast) return;
    simToast.textContent = msg;
    simToast.style.display = 'block';
    clearTimeout(sim.toastTimer);
    sim.toastTimer = setTimeout(() => {
      simToast.style.display = 'none';
    }, 3000);
  }

  function setSimAppTheme(theme) {
    sim.settings.appTheme = theme;
    if (simAppFrame) {
      simAppFrame.classList.toggle('theme-dark', theme === 'dark');
      simAppFrame.classList.toggle('theme-light', theme === 'light');
    }
    [simThemeDarkBtn, simAppThemeDarkBtn].forEach(b => b && b.classList.toggle('active', theme === 'dark'));
    [simThemeLightBtn, simAppThemeLightBtn].forEach(b => b && b.classList.toggle('active', theme === 'light'));
  }

  if (simThemeDarkBtn) simThemeDarkBtn.addEventListener('click', () => setSimAppTheme('dark'));
  if (simThemeLightBtn) simThemeLightBtn.addEventListener('click', () => setSimAppTheme('light'));
  if (simAppThemeDarkBtn) simAppThemeDarkBtn.addEventListener('click', () => setSimAppTheme('dark'));
  if (simAppThemeLightBtn) simAppThemeLightBtn.addEventListener('click', () => setSimAppTheme('light'));

  function getActionLabel(action) {
    return translations[currentLang][`actions.${action}`] || action;
  }

  function computeSpecificTarget() {
    let h24 = sim.specHour;
    if (sim.specPeriod === 'PM' && h24 < 12) h24 += 12;
    if (sim.specPeriod === 'AM' && h24 === 12) h24 = 0;

    const now = new Date();
    const target = new Date();
    target.setHours(h24, sim.specMinute, 0, 0);
    let isTomorrow = false;
    if (target <= now) {
      target.setDate(target.getDate() + 1);
      isTomorrow = true;
    }
    const diffSec = Math.max(1, Math.floor((target.getTime() - now.getTime()) / 1000));
    return { isTomorrow, diffSec, target };
  }

  function formatTargetClock(dateObj) {
    let h = dateObj.getHours();
    const m = pad(dateObj.getMinutes());
    const period = h >= 12 ? translations[currentLang]['app.evening'] : translations[currentLang]['app.morning'];
    h = h % 12 || 12;
    return `${pad(h)}:${m} ${period}`;
  }

  function renderSimulator() {
    const isAr = currentLang === 'ar';

    // Mode segmented buttons
    document.querySelectorAll('.app-segmented-opt').forEach(btn => {
      const m = btn.getAttribute('data-mode');
      btn.classList.toggle('selected', m === sim.mode);
    });

    // Helper button visibility for Idle
    if (simTestIdleFinishBtn) {
      simTestIdleFinishBtn.style.display = (sim.mode === 'idle') ? 'inline-flex' : 'none';
    }

    // Specific vs Three-Unit display
    const showSpecificEditor = (sim.mode === 'specific_time' && sim.status === 'idle');
    if (simThreeUnitView) simThreeUnitView.style.display = showSpecificEditor ? 'none' : 'flex';
    if (simSpecificView) simSpecificView.style.display = showSpecificEditor ? 'flex' : 'none';

    const activeSec = (sim.status === 'idle')
      ? (sim.mode === 'idle' ? sim.idleThresholdSec : sim.countdownSec)
      : sim.remainingSec;

    const h = Math.floor(activeSec / 3600);
    const m = Math.floor((activeSec % 3600) / 60);
    const s = activeSec % 60;

    if (simDigitH) simDigitH.textContent = pad(h);
    if (simDigitM) simDigitM.textContent = pad(m);
    if (simDigitS) simDigitS.textContent = pad(s);

    if (simSpecDigitH) simSpecDigitH.textContent = pad(sim.specHour);
    if (simSpecDigitM) simSpecDigitM.textContent = pad(sim.specMinute);
    if (simPeriodAM) simPeriodAM.classList.toggle('active', sim.specPeriod === 'AM');
    if (simPeriodPM) simPeriodPM.classList.toggle('active', sim.specPeriod === 'PM');

    // Warning phase check
    const inWarning = (sim.status === 'running' && sim.remainingSec > 0 && sim.settings.preExecutionWarning && sim.remainingSec <= sim.settings.warningSeconds);
    [simDigitH, simDigitM, simDigitS].forEach(el => el && el.classList.toggle('warning-glow', inWarning));

    if (simWarningCard && simTargetBanner) {
      if (inWarning) {
        simWarningCard.style.display = 'flex';
        simTargetBanner.style.display = 'none';
        const actLabel = getActionLabel(sim.action);
        if (sim.mode === 'idle') {
          simWarningMsg.textContent = isAr
            ? `خمول: لم يتم لمس الحاسوب! سيتم ${actLabel} خلال ${sim.remainingSec} ثانية`
            : `Idle detected! ${actLabel} in ${sim.remainingSec}s`;
          if (simWarningSub) {
            simWarningSub.style.display = 'block';
            simWarningSub.textContent = isAr ? 'حرك الفأرة أو اضغط أي زر لإعادة ضبط العداد' : 'Move mouse inside window to reset';
          }
        } else {
          simWarningMsg.textContent = isAr
            ? `تنبيه: سيتم ${actLabel} خلال ${sim.remainingSec} ثانية!`
            : `Alert: ${actLabel} in ${sim.remainingSec} seconds!`;
          if (simWarningSub) simWarningSub.style.display = 'none';
        }
      } else {
        simWarningCard.style.display = 'none';
        simTargetBanner.style.display = 'block';

        if (sim.mode === 'idle') {
          if (sim.status === 'idle') {
            simTargetBanner.textContent = isAr
              ? 'سيتم تنفيذ الإجراء تلقائياً إذا لم تلمس الماوس أو الكيبورد للمدة المحددة'
              : 'Triggers automatically if mouse & keyboard stay untouched for this duration';
          } else {
            const idleStr = `${pad(Math.floor(sim.currentIdleSec / 60))}:${pad(sim.currentIdleSec % 60)}`;
            simTargetBanner.innerHTML = isAr
              ? `الخمول الحالي: <strong>${idleStr}</strong> • يُعاد الضبط عند تحريك الفأرة داخل النافذة`
              : `Current idle: <strong>${idleStr}</strong> • Move mouse inside window to reset`;
          }
        } else if (sim.mode === 'specific_time' && sim.status === 'idle') {
          const { isTomorrow, diffSec } = computeSpecificTarget();
          const dayLbl = isTomorrow ? (isAr ? 'غداً في تمام' : 'Tomorrow at') : (isAr ? 'اليوم في تمام' : 'Today at');
          const perLbl = sim.specPeriod === 'AM' ? (isAr ? 'صباحاً' : 'AM') : (isAr ? 'مساءً' : 'PM');
          const remStr = `${pad(Math.floor(diffSec / 3600))}:${pad(Math.floor((diffSec % 3600) / 60))}:${pad(diffSec % 60)}`;
          simTargetBanner.innerHTML = `${dayLbl} <strong>${pad(sim.specHour)}:${pad(sim.specMinute)} ${perLbl}</strong> • ${isAr ? 'المتبقي' : 'Remaining'}: <strong>${remStr}</strong>`;
        } else {
          const secs = (sim.status === 'idle') ? sim.countdownSec : sim.remainingSec;
          const targetDate = new Date(Date.now() + secs * 1000);
          const isTomorrow = targetDate.getDate() !== new Date().getDate();
          const dayLbl = isTomorrow ? (isAr ? 'غداً في تمام' : 'Tomorrow at') : (isAr ? 'اليوم في تمام' : 'Today at');
          simTargetBanner.innerHTML = `${dayLbl} <strong>${formatTargetClock(targetDate)}</strong> • ${getActionLabel(sim.action)}`;
        }
      }
    }

    // Play / Pause state
    const isRunning = (sim.status === 'running');
    if (simPlayPauseBtn) simPlayPauseBtn.classList.toggle('running', isRunning);
    if (simPlaySvg) simPlaySvg.style.display = isRunning ? 'none' : 'block';
    if (simPauseBars) simPauseBars.style.display = isRunning ? 'flex' : 'none';

    // Trash button visibility
    if (simTrashBtn) {
      const hasVal = sim.status !== 'idle' || (sim.mode === 'countdown' && sim.countdownSec > 0) || (sim.mode === 'idle' && sim.idleThresholdSec > 0);
      simTrashBtn.style.visibility = hasVal ? 'visible' : 'hidden';
    }

    // Action label
    if (simActionText) simActionText.textContent = getActionLabel(sim.action);
    document.querySelectorAll('.app-action-item').forEach(item => {
      const act = item.getAttribute('data-action');
      const sel = act === sim.action;
      item.classList.toggle('selected', sel);
      const chk = item.querySelector('.act-check');
      if (chk) chk.textContent = sel ? '✓' : '';
    });

    // Volume status bar
    if (simVolumeStatusBar) {
      const showVol = sim.settings.decreaseVolumeGradually;
      simVolumeStatusBar.style.display = showVol ? 'flex' : 'none';
      if (simVolFill) simVolFill.style.width = `${sim.simVolume}%`;
      if (simVolPercent) simVolPercent.textContent = `${sim.simVolume}%`;
    }

    // Dry Run indicator
    if (simDryRunPill) simDryRunPill.style.display = sim.settings.dryRun ? 'inline-block' : 'none';
    if (simDryRunToggleBtn) simDryRunToggleBtn.classList.toggle('active', sim.settings.dryRun);

    // Tray dock text when minimized
    if (simTrayText) {
      const timeTxt = `${pad(h)}:${pad(m)}:${pad(s)}`;
      simTrayText.textContent = isAr
        ? `تَوقيت يعمل في شريط المهام (${sim.status === 'running' ? timeTxt : 'جاهز'})`
        : `Tawqeet running in System Tray (${sim.status === 'running' ? timeTxt : 'Ready'})`;
    }

    if (typeof updateCommandGenerator === 'function') {
      updateCommandGenerator();
    }
  }

  function startSimEngine() {
    if (sim.mode === 'countdown') {
      if (sim.status === 'idle') {
        if (sim.countdownSec <= 0) {
          showSimToast(currentLang === 'ar' ? 'يرجى تحديد مدة أكبر من 0' : 'Please set a duration above 0');
          return;
        }
        sim.remainingSec = sim.countdownSec;
      }
    } else if (sim.mode === 'specific_time') {
      if (sim.status === 'idle') {
        const { diffSec } = computeSpecificTarget();
        sim.remainingSec = diffSec;
      }
    } else if (sim.mode === 'idle') {
      if (sim.status === 'idle') {
        if (sim.idleThresholdSec <= 0) return;
        sim.remainingSec = sim.idleThresholdSec;
        sim.currentIdleSec = 0;
      }
    }

    sim.status = 'running';
    sim.volumeTickCounter = 0;
    clearInterval(sim.intervalId);
    sim.intervalId = setInterval(() => {
      if (sim.status !== 'running') return;

      if (sim.mode === 'idle') {
        sim.currentIdleSec++;
      }

      if (sim.settings.decreaseVolumeGradually && sim.simVolume > sim.settings.volFloor) {
        sim.volumeTickCounter++;
        // Accelerated simulation step every 3s so user sees gradual volume drop in real time
        if (sim.volumeTickCounter >= 3) {
          sim.volumeTickCounter = 0;
          sim.simVolume = Math.max(sim.settings.volFloor, sim.simVolume - sim.settings.volStep);
        }
      }

      if (sim.remainingSec > 1) {
        sim.remainingSec--;
        renderSimulator();
      } else {
        sim.remainingSec = 0;
        clearInterval(sim.intervalId);
        sim.status = 'idle';
        triggerSimulatedActionComplete();
      }
    }, 1000);

    renderSimulator();
  }

  function pauseSimEngine() {
    if (sim.status !== 'running') return;
    sim.status = 'paused';
    clearInterval(sim.intervalId);
    renderSimulator();
  }

  function cancelOrResetSim() {
    clearInterval(sim.intervalId);
    if (sim.status !== 'idle') {
      sim.status = 'idle';
      sim.currentIdleSec = 0;
      sim.remainingSec = sim.countdownSec;
    } else {
      if (sim.mode === 'countdown') sim.countdownSec = 0;
      if (sim.mode === 'idle') sim.idleThresholdSec = 0;
    }
    sim.simVolume = 80;
    renderSimulator();
  }

  function triggerSimulatedActionComplete() {
    playSoftChime();
    const isAr = currentLang === 'ar';
    const actName = getActionLabel(sim.action);
    showSimToast(isAr ? `🔔 انتهى المؤقت: ${actName}` : `🔔 Timer finished: ${actName}`);

    if (simPowerOverlay && simPowerTitle && simPowerDesc) {
      if (sim.settings.dryRun) {
        simPowerTitle.textContent = isAr ? `تمت محاكاة "${actName}" (وضع Dry-Run)` : `Simulated "${actName}" (Dry-Run Mode)`;
        simPowerDesc.textContent = isAr
          ? 'تم إرسال الإشعار والتحقق من التوقيت بنجاح دون إطفاء النظام لأن وضع المحاكاة التجريبي مفعل.'
          : 'Notification triggered safely without shutting down because Dry-Run test mode is enabled.';
      } else {
        simPowerTitle.textContent = isAr ? `تم تنفيذ "${actName}" بنجاح (محاكاة آمنة)` : `"${actName}" Triggered (Browser Simulation)`;
        simPowerDesc.textContent = isAr
          ? 'في النسخة المثبتة على حاسوبك، يتولى النظام الآن تنفيذ هذه العملية عبر Windows API و Task Scheduler.'
          : 'On the desktop app, the native OS power API executes this action reliably.';
      }
      simPowerOverlay.style.display = 'flex';
    }
    renderSimulator();
  }

  if (simPowerWakeBtn) {
    simPowerWakeBtn.addEventListener('click', () => {
      if (simPowerOverlay) simPowerOverlay.style.display = 'none';
      sim.countdownSec = 30 * 60;
      sim.simVolume = 80;
      renderSimulator();
    });
  }

  // Mode Segmented Switcher
  document.querySelectorAll('.app-segmented-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      if (sim.status !== 'idle') {
        showSimToast(currentLang === 'ar' ? 'أوقف المؤقت أولاً لتغيير النمط' : 'Cancel active timer before switching mode');
        return;
      }
      sim.mode = btn.getAttribute('data-mode');
      renderSimulator();
    });
  });

  // Play / Pause / Trash Buttons
  if (simPlayPauseBtn) {
    simPlayPauseBtn.addEventListener('click', () => {
      if (sim.status === 'running') pauseSimEngine();
      else startSimEngine();
    });
  }
  if (simTrashBtn) simTrashBtn.addEventListener('click', cancelOrResetSim);

  // Warning Card Postpone & Cancel
  if (simPostponeBtn) {
    simPostponeBtn.addEventListener('click', () => {
      sim.remainingSec += 300;
      showSimToast(currentLang === 'ar' ? 'تم تأجيل العملية +5 دقائق' : 'Postponed by +5 minutes');
      renderSimulator();
    });
  }
  if (simWarnCancelBtn) simWarnCancelBtn.addEventListener('click', cancelOrResetSim);

  // Helper: Test Final 10 Seconds
  if (simTestWarningBtn) {
    simTestWarningBtn.addEventListener('click', () => {
      if (sim.mode === 'specific_time') sim.mode = 'countdown';
      if (sim.mode === 'idle') sim.idleThresholdSec = 10;
      else sim.countdownSec = 10;
      sim.remainingSec = 10;
      sim.status = 'idle';
      startSimEngine();
      showSimToast(currentLang === 'ar' ? 'بدأت محاكاة آخر 10 ثوانٍ وتنبيه ما قبل الإيقاف' : 'Testing final 10s warning phase');
    });
  }

  // Helper: Fast-forward Idle
  if (simTestIdleFinishBtn) {
    simTestIdleFinishBtn.addEventListener('click', () => {
      sim.mode = 'idle';
      sim.idleThresholdSec = 12;
      sim.remainingSec = 10;
      sim.currentIdleSec = 2;
      sim.status = 'idle';
      startSimEngine();
    });
  }

  // Idle reset on mouse move inside app frame (only during idle mode > 1s after fast-forward)
  let lastIdleMouseMove = 0;
  if (simAppFrame) {
    simAppFrame.addEventListener('mousemove', () => {
      const now = Date.now();
      if (sim.mode === 'idle' && sim.status === 'running' && sim.currentIdleSec >= 3 && now - lastIdleMouseMove > 400) {
        lastIdleMouseMove = now;
        sim.currentIdleSec = 0;
        sim.remainingSec = sim.idleThresholdSec;
        renderSimulator();
      }
    });
  }

  // Quick Minutes Pills (+10..+60 & 0)
  document.querySelectorAll('.app-quick-pill[data-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mins = parseInt(btn.getAttribute('data-add'), 10);
      if (sim.mode === 'countdown') {
        if (sim.status !== 'idle') sim.remainingSec += mins * 60;
        else sim.countdownSec += mins * 60;
      } else if (sim.mode === 'idle') {
        if (sim.status !== 'idle') sim.remainingSec += mins * 60;
        else sim.idleThresholdSec += mins * 60;
      } else {
        let totalMin = sim.specMinute + mins;
        let addHours = Math.floor(totalMin / 60);
        sim.specMinute = totalMin % 60;
        let h = sim.specHour + addHours;
        while (h > 12) {
          h -= 12;
          sim.specPeriod = sim.specPeriod === 'AM' ? 'PM' : 'AM';
        }
        sim.specHour = h || 12;
      }
      renderSimulator();
    });
  });

  const simQuickClearBtn = document.getElementById('simQuickClearBtn');
  if (simQuickClearBtn) simQuickClearBtn.addEventListener('click', cancelOrResetSim);

  // Editable Digits (Click & Mouse Wheel) for Countdown / Idle
  function bindUnitEdit(spanEl, inputEl, unit) {
    if (!spanEl || !inputEl) return;

    function adjustUnit(delta) {
      if (sim.status !== 'idle') return;
      let total = (sim.mode === 'idle') ? sim.idleThresholdSec : sim.countdownSec;
      let h = Math.floor(total / 3600);
      let m = Math.floor((total % 3600) / 60);
      let s = total % 60;
      if (unit === 'h') h = Math.max(0, Math.min(99, h + delta));
      if (unit === 'm') m = Math.max(0, Math.min(59, m + delta));
      if (unit === 's') s = Math.max(0, Math.min(59, s + delta));
      const next = h * 3600 + m * 60 + s;
      if (sim.mode === 'idle') sim.idleThresholdSec = next;
      else sim.countdownSec = next;
      renderSimulator();
    }

    spanEl.addEventListener('click', () => {
      if (sim.status !== 'idle') return;
      spanEl.style.display = 'none';
      inputEl.style.display = 'block';
      inputEl.value = spanEl.textContent;
      inputEl.focus();
      inputEl.select();
    });

    function commitInput() {
      const val = parseInt(inputEl.value.replace(/\D/g, ''), 10) || 0;
      const clamped = unit === 'h' ? Math.min(99, val) : Math.min(59, val);
      let total = (sim.mode === 'idle') ? sim.idleThresholdSec : sim.countdownSec;
      let h = Math.floor(total / 3600);
      let m = Math.floor((total % 3600) / 60);
      let s = total % 60;
      if (unit === 'h') h = clamped;
      if (unit === 'm') m = clamped;
      if (unit === 's') s = clamped;
      const next = h * 3600 + m * 60 + s;
      if (sim.mode === 'idle') sim.idleThresholdSec = next;
      else sim.countdownSec = next;
      inputEl.style.display = 'none';
      spanEl.style.display = 'block';
      renderSimulator();
    }

    inputEl.addEventListener('blur', commitInput);
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.stopPropagation(); commitInput(); }
    });
    spanEl.addEventListener('wheel', (e) => {
      if (sim.status !== 'idle') return;
      e.preventDefault();
      adjustUnit(e.deltaY < 0 ? 1 : -1);
    }, { passive: false });
  }

  bindUnitEdit(simDigitH, simInputH, 'h');
  bindUnitEdit(simDigitM, simInputM, 'm');
  bindUnitEdit(simDigitS, simInputS, 's');

  // Specific Time Digits Editing & Period Toggle
  function bindSpecificEdit(spanEl, inputEl, field) {
    if (!spanEl || !inputEl) return;
    spanEl.addEventListener('click', () => {
      spanEl.style.display = 'none';
      inputEl.style.display = 'block';
      inputEl.value = spanEl.textContent;
      inputEl.focus();
      inputEl.select();
    });
    function commit() {
      const v = parseInt(inputEl.value.replace(/\D/g, ''), 10);
      if (field === 'h') sim.specHour = isNaN(v) ? 12 : Math.max(1, Math.min(12, v));
      else sim.specMinute = isNaN(v) ? 0 : Math.max(0, Math.min(59, v));
      inputEl.style.display = 'none';
      spanEl.style.display = 'block';
      renderSimulator();
    }
    inputEl.addEventListener('blur', commit);
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.stopPropagation(); commit(); } });
    spanEl.addEventListener('wheel', (e) => {
      e.preventDefault();
      const d = e.deltaY < 0 ? 1 : -1;
      if (field === 'h') {
        let next = sim.specHour + d;
        if (next > 12) next = 1;
        if (next < 1) next = 12;
        sim.specHour = next;
      } else {
        sim.specMinute = (sim.specMinute + d + 60) % 60;
      }
      renderSimulator();
    }, { passive: false });
  }

  bindSpecificEdit(simSpecDigitH, simSpecInputH, 'h');
  bindSpecificEdit(simSpecDigitM, simSpecInputM, 'm');

  if (simPeriodAM) simPeriodAM.addEventListener('click', () => { sim.specPeriod = 'AM'; renderSimulator(); });
  if (simPeriodPM) simPeriodPM.addEventListener('click', () => { sim.specPeriod = 'PM'; renderSimulator(); });

  // 7-Action Dropdown
  if (simActionBtn && simActionMenu) {
    simActionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      simActionMenu.style.display = simActionMenu.style.display === 'block' ? 'none' : 'block';
    });
    simActionMenu.querySelectorAll('.app-action-item').forEach(item => {
      item.addEventListener('click', () => {
        sim.action = item.getAttribute('data-action');
        simActionMenu.style.display = 'none';
        renderSimulator();
      });
    });
    document.addEventListener('click', () => { simActionMenu.style.display = 'none'; });
  }

  // Smart Screen Off Lock
  function toggleScreenOff() {
    sim.screenOffLock = !sim.screenOffLock;
    if (simScreenOffBtn) simScreenOffBtn.classList.toggle('active', sim.screenOffLock);
    if (simScreenOffBanner) simScreenOffBanner.style.display = sim.screenOffLock ? 'flex' : 'none';
    if (sim.screenOffLock) {
      showSimToast(currentLang === 'ar' ? 'تم تفعيل وضع إطفاء الشاشة الذكي' : 'Smart Screen Off lock enabled');
    }
  }
  if (simScreenOffBtn) simScreenOffBtn.addEventListener('click', toggleScreenOff);
  if (simScreenOffBanner) simScreenOffBanner.addEventListener('click', toggleScreenOff);

  // Minimize & Hide to Tray
  function hideToTray() {
    if (simAppFrame) simAppFrame.style.display = 'none';
    if (simTrayDock) simTrayDock.style.display = 'flex';
  }
  function restoreFromTray() {
    if (simTrayDock) simTrayDock.style.display = 'none';
    if (simAppFrame) simAppFrame.style.display = 'flex';
  }
  if (simMinimizeBtn) simMinimizeBtn.addEventListener('click', hideToTray);
  if (simCloseBtn) simCloseBtn.addEventListener('click', hideToTray);
  if (simTrayRestoreBtn) simTrayRestoreBtn.addEventListener('click', restoreFromTray);

  // Settings Modal inside Simulator
  function openSettings() {
    if (simTasksView) simTasksView.style.display = 'none';
    if (simSettingsView) simSettingsView.style.display = 'flex';
  }
  function closeModals() {
    if (simSettingsView) simSettingsView.style.display = 'none';
    if (simTasksView) simTasksView.style.display = 'none';
  }

  if (simSettingsBtn) simSettingsBtn.addEventListener('click', openSettings);
  if (simSettingsBackBtn) simSettingsBackBtn.addEventListener('click', closeModals);
  if (simSettingsCloseBtn) simSettingsCloseBtn.addEventListener('click', closeModals);

  // Settings Sidebar Tabs
  const stabMap = {
    general: document.getElementById('simSetGeneral'),
    audio: document.getElementById('simSetAudio'),
    appearance: document.getElementById('simSetAppearance')
  };
  document.querySelectorAll('.app-side-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-stab');
      document.querySelectorAll('.app-side-tab').forEach(b => b.classList.toggle('active', b === btn));
      Object.entries(stabMap).forEach(([k, panel]) => {
        if (panel) panel.style.display = (k === tab) ? 'block' : 'none';
      });
    });
  });

  // Settings Checkboxes & Inputs
  document.querySelectorAll('.sim-set-cb').forEach(cb => {
    cb.addEventListener('change', () => {
      const key = cb.getAttribute('data-key');
      sim.settings[key] = cb.checked;
      const warnRow = document.getElementById('simWarnPillsRow');
      if (key === 'preExecutionWarning' && warnRow) {
        warnRow.style.display = cb.checked ? 'flex' : 'none';
      }
      renderSimulator();
    });
  });

  if (simDryRunToggleBtn) {
    simDryRunToggleBtn.addEventListener('click', () => {
      sim.settings.dryRun = !sim.settings.dryRun;
      showSimToast(sim.settings.dryRun
        ? (currentLang === 'ar' ? 'تم تفعيل وضع المحاكاة Dry-Run' : 'Dry-Run simulation mode ON')
        : (currentLang === 'ar' ? 'تم إيقاف وضع المحاكاة Dry-Run' : 'Dry-Run simulation mode OFF'));
      renderSimulator();
    });
  }

  document.querySelectorAll('.app-mini-pill[data-warn]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.app-mini-pill[data-warn]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      sim.settings.warningSeconds = parseInt(btn.getAttribute('data-warn'), 10);
      renderSimulator();
    });
  });

  // Audio Inputs & Dynamic Explanation
  const simVolInterval = document.getElementById('simVolInterval');
  const simVolStep = document.getElementById('simVolStep');
  const simVolFloor = document.getElementById('simVolFloor');
  const simVolExplain = document.getElementById('simVolExplain');

  function updateVolExplain() {
    sim.settings.volInterval = Math.max(1, Math.min(60, parseInt(simVolInterval?.value, 10) || 5));
    sim.settings.volStep = Math.max(1, Math.min(50, parseInt(simVolStep?.value, 10) || 5));
    sim.settings.volFloor = Math.max(0, Math.min(100, parseInt(simVolFloor?.value, 10) || 5));
    if (simVolExplain) {
      simVolExplain.textContent = currentLang === 'ar'
        ? `سيتم خفض مستوى الصوت كل ${sim.settings.volInterval} دقائق بنسبة ${sim.settings.volStep}% حتى يصل إلى ${sim.settings.volFloor}% من الصوت الإجمالي`
        : `The volume will decrease every ${sim.settings.volInterval} minutes by ${sim.settings.volStep}% until it reaches ${sim.settings.volFloor}% of overall volume`;
    }
  }
  [simVolInterval, simVolStep, simVolFloor].forEach(inp => inp && inp.addEventListener('input', updateVolExplain));

  // Appearance Language Toggle inside Simulator
  const simLangArBtn = document.getElementById('simLangArBtn');
  const simLangEnBtn = document.getElementById('simLangEnBtn');
  if (simLangArBtn) simLangArBtn.addEventListener('click', () => applyPageLanguage('ar'));
  if (simLangEnBtn) simLangEnBtn.addEventListener('click', () => applyPageLanguage('en'));

  // Tasks Modal inside Simulator
  const simTasksList = document.getElementById('simTasksList');
  const simAddTaskToggleBtn = document.getElementById('simAddTaskToggleBtn');
  const simAddTaskForm = document.getElementById('simAddTaskForm');
  const simSaveTaskBtn = document.getElementById('simSaveTaskBtn');
  const simNewTaskTitle = document.getElementById('simNewTaskTitle');
  const simNewTaskTime = document.getElementById('simNewTaskTime');
  const simNewTaskAction = document.getElementById('simNewTaskAction');
  const simNewTaskRepeat = document.getElementById('simNewTaskRepeat');

  function renderSimTasks() {
    if (!simTasksList) return;
    const isAr = currentLang === 'ar';
    const repMap = {
      daily: isAr ? 'يومياً' : 'Daily',
      weekdays: isAr ? 'أيام العمل' : 'Weekdays',
      once: isAr ? 'مرة واحدة' : 'Once'
    };

    simTasksList.innerHTML = '';
    sim.tasks.forEach(task => {
      const card = document.createElement('div');
      card.className = `app-task-card ${task.enabled ? '' : 'disabled'}`;
      const title = isAr ? (task.titleAr || task.titleEn) : (task.titleEn || task.titleAr);
      const actLabel = getActionLabel(task.action);

      card.innerHTML = `
        <div>
          <div class="app-task-title">${title}</div>
          <div class="app-task-meta">
            <span>🕒 ${task.time}</span>
            <span>⚡ ${actLabel}</span>
            <span>🔁 ${repMap[task.repeat] || task.repeat}</span>
            <span class="app-task-badge">${task.enabled ? (isAr ? '✓ نشطة' : '✓ Active') : (isAr ? 'معطلة' : 'Disabled')}</span>
          </div>
        </div>
        <div class="app-task-btns">
          <button type="button" class="app-task-mini-btn" data-act="toggle">${task.enabled ? (isAr ? 'تعطيل' : 'Disable') : (isAr ? 'تفعيل' : 'Enable')}</button>
          <button type="button" class="app-task-mini-btn" data-act="run">${isAr ? 'تشغيل' : 'Run'}</button>
          <button type="button" class="app-task-mini-btn" data-act="del">✕</button>
        </div>
      `;

      card.querySelector('[data-act="toggle"]').addEventListener('click', () => {
        task.enabled = !task.enabled;
        renderSimTasks();
      });
      card.querySelector('[data-act="run"]').addEventListener('click', () => {
        playSoftChime();
        showSimToast(isAr ? `▶ محاكاة تشغيل مهمة: ${title}` : `▶ Simulated task run: ${title}`);
      });
      card.querySelector('[data-act="del"]').addEventListener('click', () => {
        sim.tasks = sim.tasks.filter(t => t.id !== task.id);
        renderSimTasks();
      });

      simTasksList.appendChild(card);
    });
  }

  if (simTasksBtn) {
    simTasksBtn.addEventListener('click', () => {
      if (simSettingsView) simSettingsView.style.display = 'none';
      if (simTasksView) simTasksView.style.display = 'flex';
      renderSimTasks();
    });
  }
  if (simTasksBackBtn) simTasksBackBtn.addEventListener('click', closeModals);
  if (simTasksCloseBtn) simTasksCloseBtn.addEventListener('click', closeModals);

  if (simAddTaskToggleBtn && simAddTaskForm) {
    simAddTaskToggleBtn.addEventListener('click', () => {
      simAddTaskForm.style.display = simAddTaskForm.style.display === 'none' ? 'flex' : 'none';
    });
  }

  if (simSaveTaskBtn) {
    simSaveTaskBtn.addEventListener('click', () => {
      const txt = simNewTaskTitle?.value.trim();
      if (!txt) return;
      sim.tasks.unshift({
        id: Date.now(),
        titleAr: txt,
        titleEn: txt,
        time: simNewTaskTime?.value || '23:30',
        action: simNewTaskAction?.value || 'shutdown',
        repeat: simNewTaskRepeat?.value || 'daily',
        enabled: true
      });
      if (simNewTaskTitle) simNewTaskTitle.value = '';
      if (simAddTaskForm) simAddTaskForm.style.display = 'none';
      renderSimTasks();
      showSimToast(currentLang === 'ar' ? '✓ تمت إضافة المهمة المجدولة' : '✓ Scheduled task added');
    });
  }

  function syncSimLanguageUI() {
    if (simLangArBtn) simLangArBtn.classList.toggle('active', currentLang === 'ar');
    if (simLangEnBtn) simLangEnBtn.classList.toggle('active', currentLang === 'en');
    updateVolExplain();
    renderSimTasks();
    renderSimulator();
    if (typeof updateCommandGenerator === 'function') {
      updateCommandGenerator();
    }
  }

  // Keyboard Shortcuts inside Simulator Frame
  if (simAppFrame) {
    simAppFrame.addEventListener('keydown', (e) => {
      if (!sim.settings.hotkeys) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT') return;

      if (e.key === 'Enter') {
        e.preventDefault();
        if (sim.status === 'idle' || sim.status === 'paused') startSimEngine();
      } else if (e.code === 'Space') {
        e.preventDefault();
        if (sim.status === 'running') pauseSimEngine();
        else if (sim.status === 'paused') startSimEngine();
      } else if (e.key === 'Escape') {
        closeModals();
        if (simActionMenu) simActionMenu.style.display = 'none';
      }
    });
  }

  // =========================================================================
  // 4.5 OS Terminal Command Generator (Windows CMD/PowerShell, macOS, Linux)
  // =========================================================================
  const cmdOsTabs = document.querySelectorAll('.cmd-os-tab');
  const winShellPillsWrap = document.getElementById('winShellPills');
  const winShellBtns = document.querySelectorAll('.shell-pill');
  const unixShellBadge = document.getElementById('unixShellBadge');
  const unixShellName = document.getElementById('unixShellName');
  const cmdModeTag = document.getElementById('cmdModeTag');
  const cmdSyncSummary = document.getElementById('cmdSyncSummary');
  const terminalWindowTitle = document.getElementById('terminalWindowTitle');
  const cmdPrompt = document.getElementById('cmdPrompt');
  const cmdOutput = document.getElementById('cmdOutput');
  const copySimCmdBtn = document.getElementById('copySimCmdBtn');
  const copySimCmdText = document.getElementById('copySimCmdText');
  const cmdCopyFeedback = document.getElementById('cmdCopyFeedback');
  const cmdHowToTip = document.getElementById('cmdHowToTip');
  const cmdCancelCode = document.getElementById('cmdCancelCode');
  const copyCancelCmdBtn = document.getElementById('copyCancelCmdBtn');

  let cmdOs = 'windows';     // 'windows' | 'macos' | 'linux'
  let cmdWinShell = 'cmd';   // 'cmd' | 'powershell'
  let copySimCmdResetTimer = null;
  let copyCancelResetTimer = null;

  function getConfiguredSimSeconds() {
    if (sim.mode === 'specific_time') {
      return computeSpecificTarget().diffSec;
    }
    if (sim.mode === 'idle') {
      return Math.max(0, sim.idleThresholdSec);
    }
    return Math.max(0, sim.countdownSec);
  }

  function buildOsCommand(os, winShell, action, totalSeconds, forced) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const mins = secs === 0 ? 0 : Math.max(1, Math.round(secs / 60));
    const winDelayCmd = (secs > 0)
      ? (secs <= 99999
          ? `timeout /t ${secs} /nobreak && `
          : `powershell -NoProfile -Command "Start-Sleep -Seconds ${secs}" && `)
      : '';
    const psDelay = secs > 0 ? `Start-Sleep -Seconds ${secs}; ` : '';
    const unixDelay = secs > 0 ? `sleep ${secs} && ` : '';

    if (os === 'windows') {
      const fFlag = forced ? ' /f' : '';
      if (winShell === 'powershell') {
        const title = 'Windows PowerShell';
        const prompt = 'PS>';
        if (action === 'shutdown') {
          return {
            title,
            prompt,
            cmd: `Start-Process shutdown.exe -ArgumentList "/s${fFlag} /t ${secs}" -NoNewWindow`,
            cancel: 'shutdown /a',
            cancelCopyable: true,
            backgroundSafe: true
          };
        }
        if (action === 'restart') {
          return {
            title,
            prompt,
            cmd: `Start-Process shutdown.exe -ArgumentList "/r${fFlag} /t ${secs}" -NoNewWindow`,
            cancel: 'shutdown /a',
            cancelCopyable: true,
            backgroundSafe: true
          };
        }
        if (action === 'sleep') {
          return {
            title,
            prompt,
            cmd: `${psDelay}Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Application]::SetSuspendState('Suspend', ${forced ? '$true' : '$false'}, $false)`,
            cancel: 'Ctrl + C',
            cancelCopyable: false,
            backgroundSafe: false
          };
        }
        if (action === 'hibernate') {
          return {
            title,
            prompt,
            cmd: `${psDelay}Start-Process shutdown.exe -ArgumentList "/h" -NoNewWindow`,
            cancel: 'Ctrl + C',
            cancelCopyable: false,
            backgroundSafe: false
          };
        }
        if (action === 'lock') {
          return {
            title,
            prompt,
            cmd: `${psDelay}rundll32.exe user32.dll,LockWorkStation`,
            cancel: 'Ctrl + C',
            cancelCopyable: false,
            backgroundSafe: false
          };
        }
        if (action === 'sign_out') {
          return {
            title,
            prompt,
            cmd: `${psDelay}shutdown.exe /l`,
            cancel: 'Ctrl + C',
            cancelCopyable: false,
            backgroundSafe: false
          };
        }
        return {
          title,
          prompt,
          cmd: `${psDelay}(Add-Type '[DllImport("user32.dll")]public static extern int SendMessage(int hWnd,int hMsg,int wParam,int lParam);' -Name a -PassThru)::SendMessage(-1,0x0112,0xF170,2)`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }

      // Windows CMD
      const title = 'Command Prompt (cmd.exe)';
      const prompt = 'C:\\>';
      if (action === 'shutdown') {
        return {
          title,
          prompt,
          cmd: `shutdown /s${fFlag} /t ${secs}`,
          cancel: 'shutdown /a',
          cancelCopyable: true,
          backgroundSafe: true
        };
      }
      if (action === 'restart') {
        return {
          title,
          prompt,
          cmd: `shutdown /r${fFlag} /t ${secs}`,
          cancel: 'shutdown /a',
          cancelCopyable: true,
          backgroundSafe: true
        };
      }
      if (action === 'sleep') {
        const sleepPs = `powershell -NoProfile -Command "Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.Application]::SetSuspendState('Suspend', ${forced ? '$true' : '$false'}, $false)"`;
        return {
          title,
          prompt,
          cmd: `${winDelayCmd}${sleepPs}`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      if (action === 'hibernate') {
        return {
          title,
          prompt,
          cmd: `${winDelayCmd}shutdown /h`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      if (action === 'lock') {
        return {
          title,
          prompt,
          cmd: `${winDelayCmd}rundll32.exe user32.dll,LockWorkStation`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      if (action === 'sign_out') {
        return {
          title,
          prompt,
          cmd: `${winDelayCmd}shutdown /l`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      return {
        title,
        prompt,
        cmd: `${winDelayCmd}powershell -NoProfile -Command "(Add-Type '[DllImport(\\"user32.dll\\")]public static extern int SendMessage(int hWnd,int hMsg,int wParam,int lParam);' -Name a -PassThru)::SendMessage(-1,0x0112,0xF170,2)"`,
        cancel: 'Ctrl + C',
        cancelCopyable: false,
        backgroundSafe: false
      };
    }

    if (os === 'macos') {
      const title = 'Terminal (macOS — zsh / bash)';
      const prompt = '$';
      if (action === 'shutdown') {
        return {
          title,
          prompt,
          cmd: secs === 0 ? 'sudo shutdown -h now' : `sudo shutdown -h +${mins}`,
          cancel: 'sudo killall shutdown',
          cancelCopyable: true,
          backgroundSafe: false
        };
      }
      if (action === 'restart') {
        return {
          title,
          prompt,
          cmd: secs === 0 ? 'sudo shutdown -r now' : `sudo shutdown -r +${mins}`,
          cancel: 'sudo killall shutdown',
          cancelCopyable: true,
          backgroundSafe: false
        };
      }
      if (action === 'sleep' || action === 'hibernate') {
        return {
          title,
          prompt,
          cmd: `${unixDelay}pmset sleepnow`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      if (action === 'lock') {
        return {
          title,
          prompt,
          cmd: `${unixDelay}osascript -e 'tell application "System Events" to keystroke "q" using {control down, command down}'`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      if (action === 'sign_out') {
        return {
          title,
          prompt,
          cmd: `${unixDelay}osascript -e 'tell application "System Events" to log out'`,
          cancel: 'Ctrl + C',
          cancelCopyable: false,
          backgroundSafe: false
        };
      }
      return {
        title,
        prompt,
        cmd: `${unixDelay}pmset displaysleepnow`,
        cancel: 'Ctrl + C',
        cancelCopyable: false,
        backgroundSafe: false
      };
    }

    // Linux
    const title = 'Terminal (Linux — bash / systemd)';
    const prompt = '$';
    if (action === 'shutdown') {
      return {
        title,
        prompt,
        cmd: secs === 0 ? 'sudo shutdown -h now' : `sudo shutdown -h +${mins}`,
        cancel: 'sudo shutdown -c',
        cancelCopyable: true,
        backgroundSafe: true
      };
    }
    if (action === 'restart') {
      return {
        title,
        prompt,
        cmd: secs === 0 ? 'sudo shutdown -r now' : `sudo shutdown -r +${mins}`,
        cancel: 'sudo shutdown -c',
        cancelCopyable: true,
        backgroundSafe: true
      };
    }
    if (action === 'sleep') {
      return {
        title,
        prompt,
        cmd: `${unixDelay}systemctl suspend`,
        cancel: 'Ctrl + C',
        cancelCopyable: false,
        backgroundSafe: false
      };
    }
    if (action === 'hibernate') {
      return {
        title,
        prompt,
        cmd: `${unixDelay}systemctl hibernate`,
        cancel: 'Ctrl + C',
        cancelCopyable: false,
        backgroundSafe: false
      };
    }
    if (action === 'lock') {
      return {
        title,
        prompt,
        cmd: `${unixDelay}loginctl lock-session`,
        cancel: 'Ctrl + C',
        cancelCopyable: false,
        backgroundSafe: false
      };
    }
    if (action === 'sign_out') {
      return {
        title,
        prompt,
        cmd: `${unixDelay}loginctl terminate-session $XDG_SESSION_ID`,
        cancel: 'Ctrl + C',
        cancelCopyable: false,
        backgroundSafe: false
      };
    }
    return {
      title,
      prompt,
      cmd: `${unixDelay}xset dpms force off`,
      cancel: 'Ctrl + C',
      cancelCopyable: false,
      backgroundSafe: false
    };
  }

  function updateCommandGenerator() {
    const secs = getConfiguredSimSeconds();
    const mins = secs === 0 ? 0 : Math.max(1, Math.round(secs / 60));
    const actLabel = getActionLabel(sim.action);
    const spec = buildOsCommand(cmdOs, cmdWinShell, sim.action, secs, sim.settings.forcedShutdown);
    const isAr = currentLang === 'ar';

    if (cmdSyncSummary) {
      if (isAr) {
        cmdSyncSummary.textContent = mins === 0
          ? `${actLabel} • فوري (0 د)`
          : `${actLabel} • ${mins} دقيقة (${secs} ث)`;
      } else {
        cmdSyncSummary.textContent = mins === 0
          ? `${actLabel} • Immediate`
          : `${actLabel} • ${mins} min (${secs}s)`;
      }
    }

    if (winShellPillsWrap) {
      winShellPillsWrap.style.display = (cmdOs === 'windows') ? 'inline-flex' : 'none';
    }
    if (unixShellBadge) {
      unixShellBadge.style.display = (cmdOs !== 'windows') ? 'inline-flex' : 'none';
    }
    if (unixShellName) {
      unixShellName.textContent = (cmdOs === 'macos')
        ? (isAr ? 'Terminal (نظام Mac)' : 'Terminal (macOS)')
        : (isAr ? 'Terminal (نظام Linux)' : 'Terminal (Linux)');
    }

    if (cmdModeTag) {
      if (isAr) {
        cmdModeTag.textContent = spec.backgroundSafe
          ? 'يعمل في الخلفية تلقائياً'
          : 'أبقِ نافذة Terminal مفتوحة أثناء العد';
      } else {
        cmdModeTag.textContent = spec.backgroundSafe
          ? 'Runs silently in background'
          : 'Keep terminal open during countdown';
      }
    }

    if (terminalWindowTitle) terminalWindowTitle.textContent = spec.title;
    if (cmdPrompt) cmdPrompt.textContent = spec.prompt;
    if (cmdOutput) cmdOutput.textContent = spec.cmd;
    if (cmdCancelCode) cmdCancelCode.textContent = spec.cancel;
    if (copyCancelCmdBtn) {
      copyCancelCmdBtn.style.display = spec.cancelCopyable ? 'inline-block' : 'none';
      if (!copyCancelCmdBtn.dataset.copied) {
        copyCancelCmdBtn.textContent = translations[currentLang]['hero.copyCmd'];
      }
    }
    if (copySimCmdText && !copySimCmdBtn?.classList.contains('copied')) {
      copySimCmdText.textContent = translations[currentLang]['sim.copyActivate'];
    }

    if (cmdHowToTip) {
      if (cmdOs === 'windows') {
        cmdHowToTip.textContent = (cmdWinShell === 'cmd')
          ? (isAr ? 'افتح CMD (أو Win + R ثم اكتب cmd) والصق الأمر واضغط Enter.' : 'Open Command Prompt (Win + R → cmd), paste the command and press Enter.')
          : (isAr ? 'افتح Windows PowerShell والصق الأمر واضغط Enter (بدون الحاجة لصلاحيات المدير).' : 'Open Windows PowerShell, paste the command and press Enter (no admin needed).');
      } else if (cmdOs === 'macos') {
        cmdHowToTip.textContent = isAr
          ? 'افتح Terminal عبر Spotlight (Cmd + Space) والصق الأمر، ثم أدخل كلمة مرور Mac عند الطلب.'
          : 'Open Terminal (Cmd + Space → Terminal), paste and press Enter (enter Mac password if prompted).';
      } else {
        cmdHowToTip.textContent = isAr
          ? 'افتح Terminal (Ctrl + Alt + T) والصق الأمر واضغط Enter لتنفيذه مباشرة.'
          : 'Open Terminal (Ctrl + Alt + T), paste the command and press Enter.';
      }
    }
  }

  function setCommandOs(os) {
    cmdOs = os;
    cmdOsTabs.forEach(tab => {
      const sel = tab.getAttribute('data-cmd-os') === os;
      tab.classList.toggle('active', sel);
      tab.setAttribute('aria-selected', String(sel));
    });
    if (cmdCopyFeedback) cmdCopyFeedback.style.display = 'none';
    updateCommandGenerator();
  }

  function setCommandWinShell(shell) {
    cmdWinShell = shell;
    winShellBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-win-shell') === shell);
    });
    if (cmdCopyFeedback) cmdCopyFeedback.style.display = 'none';
    updateCommandGenerator();
  }

  cmdOsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      setCommandOs(tab.getAttribute('data-cmd-os') || 'windows');
    });
  });

  winShellBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setCommandWinShell(btn.getAttribute('data-win-shell') || 'cmd');
    });
  });

  if (copySimCmdBtn) {
    copySimCmdBtn.addEventListener('click', () => {
      const secs = getConfiguredSimSeconds();
      const mins = secs === 0 ? 0 : Math.max(1, Math.round(secs / 60));
      const spec = buildOsCommand(cmdOs, cmdWinShell, sim.action, secs, sim.settings.forcedShutdown);
      const actLabel = getActionLabel(sim.action);
      const isAr = currentLang === 'ar';
      const shellLabel = (cmdOs === 'windows')
        ? (cmdWinShell === 'powershell' ? 'PowerShell' : 'CMD')
        : (cmdOs === 'macos' ? 'Terminal (Mac)' : 'Terminal (Linux)');

      copyToClipboard(spec.cmd).then(() => {
        copySimCmdBtn.classList.add('copied');
        if (copySimCmdText) {
          copySimCmdText.textContent = translations[currentLang]['sim.copiedActivate'];
        }
        clearTimeout(copySimCmdResetTimer);
        copySimCmdResetTimer = setTimeout(() => {
          copySimCmdBtn.classList.remove('copied');
          if (copySimCmdText) {
            copySimCmdText.textContent = translations[currentLang]['sim.copyActivate'];
          }
        }, 2500);

        // Activate simulator countdown in the chosen action & duration
        if (secs > 0) {
          clearInterval(sim.intervalId);
          sim.status = 'idle';
          startSimEngine();
        }

        if (cmdCopyFeedback) {
          if (isAr) {
            const durText = mins === 0 ? 'فوراً' : `لمدة ${mins} دقيقة`;
            cmdCopyFeedback.innerHTML = `✅ تم نسخ كود <b>${actLabel}</b> (${durText}) وتفعيل وضع التجربة! الصق الكود الآن في <b>${shellLabel}</b> واضغط Enter لتنفيذه على جهازك.`;
          } else {
            const durText = mins === 0 ? 'immediately' : `for ${mins} min`;
            cmdCopyFeedback.innerHTML = `✅ Copied <b>${actLabel}</b> command (${durText}) & activated simulator! Paste it into <b>${shellLabel}</b> and press Enter.`;
          }
          cmdCopyFeedback.style.display = 'block';
        }
      });
    });
  }

  if (copyCancelCmdBtn) {
    copyCancelCmdBtn.addEventListener('click', () => {
      const secs = getConfiguredSimSeconds();
      const spec = buildOsCommand(cmdOs, cmdWinShell, sim.action, secs, sim.settings.forcedShutdown);
      if (!spec.cancelCopyable) return;
      copyToClipboard(spec.cancel).then(() => {
        copyCancelCmdBtn.dataset.copied = '1';
        copyCancelCmdBtn.textContent = currentLang === 'ar' ? 'تم النسخ!' : 'Copied!';
        clearTimeout(copyCancelResetTimer);
        copyCancelResetTimer = setTimeout(() => {
          delete copyCancelCmdBtn.dataset.copied;
          copyCancelCmdBtn.textContent = translations[currentLang]['hero.copyCmd'];
        }, 2000);
      });
    });
  }

  if (ua.includes('mac os') || ua.includes('macintosh')) {
    cmdOs = 'macos';
  } else if (ua.includes('linux') && !ua.includes('android')) {
    cmdOs = 'linux';
  } else {
    cmdOs = 'windows';
  }
  setCommandOs(cmdOs);
  setCommandWinShell(cmdWinShell);

  // =========================================================================
  // 5. Copy SHA-256 Checksums
  // =========================================================================
  document.querySelectorAll('.btn-copy-hash').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetEl = document.getElementById(btn.getAttribute('data-target'));
      if (!targetEl) return;
      copyToClipboard(targetEl.textContent.trim()).then(() => {
        btn.textContent = currentLang === 'ar' ? 'تم النسخ!' : 'Copied!';
        btn.style.background = '#22c55e';
        btn.style.color = '#ffffff';
        setTimeout(() => {
          btn.textContent = translations[currentLang]['hero.copyCmd'];
          btn.style.background = '';
          btn.style.color = '';
        }, 1800);
      });
    });
  });

  // =========================================================================
  // 6. FAQ Accordion
  // =========================================================================
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });

  // =========================================================================
  // 7. Screenshots Lightbox with Next / Prev & Keyboard Navigation
  // =========================================================================
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let currentShotIndex = 0;

  function showLightboxShot(idx) {
    if (!galleryItems.length || !lightboxModal || !lightboxImg) return;
    currentShotIndex = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentShotIndex];
    const img = item.querySelector('img');
    const cap = item.querySelector('.gallery-caption');
    if (img) lightboxImg.src = img.src;
    if (lightboxCaption && cap) lightboxCaption.textContent = cap.textContent;
    lightboxModal.classList.add('active');
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => showLightboxShot(idx));
  });

  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxShot(currentShotIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxShot(currentShotIndex + 1));
  if (lightboxClose) lightboxClose.addEventListener('click', () => lightboxModal.classList.remove('active'));
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.remove('active');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (lightboxModal && lightboxModal.classList.contains('active')) {
      if (e.key === 'Escape') lightboxModal.classList.remove('active');
      if (e.key === 'ArrowRight') showLightboxShot(currentShotIndex + 1);
      if (e.key === 'ArrowLeft') showLightboxShot(currentShotIndex - 1);
    } else if (e.key === 'Escape' && osStatusModal && osStatusModal.style.display === 'flex') {
      osStatusModal.style.display = 'none';
    }
  });

  // =========================================================================
  // 8. Initialize Everything
  // =========================================================================
  applyPageTheme(currentTheme);
  setSimAppTheme(sim.settings.appTheme);
  applyPageLanguage(currentLang);
});
