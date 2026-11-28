<div align="center">

  <img src="assets/logo.png" alt="Tawqeet Logo" width="220" />

  # تَوقيت | Tawqeet
  ### الأداة الأذكى والأخف لجدولة إيقاف تشغيل الحاسوب وإدارة أوضاع الطاقة لـ Windows و macOS و Linux
  **Smart, ultra-lightweight power scheduler & sleep timer for Windows 11/10, Windows 7/8 (32/64-bit), macOS Universal & Linux**

  [![Windows 11 & 10](https://img.shields.io/badge/Windows-10%20%7C%2011%20(64--bit)-0078D4?logo=windows&logoColor=white)](https://twqt.pages.dev)
  [![Windows 7 & 8](https://img.shields.io/badge/Windows-7%20%7C%208%20%7C%208.1%20(32%2F64--bit)-0284c7?logo=windows&logoColor=white)](https://twqt.pages.dev/downloads/Tawqeet_Win7_8_Setup.exe)
  [![macOS Universal](https://img.shields.io/badge/macOS-Universal%20(.dmg)-334155?logo=apple&logoColor=white)](https://twqt.pages.dev/downloads/Tawqeet_macOS.dmg)
  [![Linux AppImage & DEB](https://img.shields.io/badge/Linux-AppImage%20%2F%20.deb-10b981?logo=linux&logoColor=white)](https://github.com/7mode-vpn/tawqeet-releases/releases/tag/v1.0.0)
  [![License: Freeware](https://img.shields.io/badge/License-Freeware%20%7C%20Proprietary-E81123)](LICENSE.md)
  [![Version](https://img.shields.io/badge/Version-1.0.0-success)](https://twqt.pages.dev)
  [![Built with Rust & C++17](https://img.shields.io/badge/Core-Rust%20%2B%20C%2B%2B17%20Win32-orange?logo=rust&logoColor=white)](https://twqt.pages.dev)
  [![VirusTotal](https://img.shields.io/badge/VirusTotal-Clean%20(0%2F70)-brightgreen)](https://twqt.pages.dev#security)
  [![Language](https://img.shields.io/badge/Language-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9%20%7C%20English-blue)](#-المميزات-الرئيسية)

  <br />

  [🌐 **الموقع الرسمي والتجربة التفاعلية**](https://twqt.pages.dev) •
  [🪟 **تحميل Windows 10/11 (Setup)**](downloads/Tawqeet_Setup.exe) •
  [💠 **نسخة Windows 7 & 8 (32/64-bit)**](downloads/Tawqeet_Win7_8_Setup.exe) •
  [🍎 **نسخة macOS (.dmg)**](downloads/Tawqeet_macOS.dmg) •
  [🐧 **نسخة Linux (AppImage / .deb)**](https://github.com/7mode-vpn/tawqeet-releases/releases/tag/v1.0.0) •
  [📜 **سجل التغييرات**](CHANGELOG.md)

</div>

---

## 📖 حول المشروع (About Tawqeet)

**تَوقيت (Tawqeet)** هو تطبيق سطح مكتب متقدم، صُمم خصيصاً ليمنح المستخدمين تحكماً مطلقاً في جدولة إيقاف وتشغيل وإدارة طاقة الحاسوب بدقة بالغة وبأقل استهلاك للموارد (متوفر الآن رسمياً لأنظمة **Windows 10/11** و **Windows 7/8 (32/64-bit)** و **macOS Universal** و **Linux**).

تم بناء نواة البرنامج بلغة **Rust** مع تقنية **Tauri 2**، مما يجعله فائق الخفة والسرعة (استهلاك الذاكرة العشوائية أقل من 20 ميغابايت) مع تكامل عميق ومباشر مع خدمات النظام الأصلية (`Windows Task Scheduler 2.0` و Win32 APIs).

> [!NOTE]
> **ترخيص البرنامج:** هذا البرنامج مجاني بالكامل للاستخدام الشخصي والتجاري (Freeware)، وهو برنامج **مغلق المصدر (Closed Source)**. يتم توزيعه بصيغة ملفات تنفيذية رسمية جاهزة فقط. تفضل بزيارة [اتفاقية الترخيص](LICENSE.md) للمزيد من التفاصيل.

---

## 📥 روابط التحميل المباشرة (Direct Downloads)

### نظام Windows 10 & 11 (متاح الآن):
| الملف | الوصف | الحجم | نوع الاستخدام | الرابط |
| :--- | :--- | :---: | :---: | :---: |
| 💿 **`Tawqeet_Setup.exe`** | مثبت ويندوز الرسمي السريع مع دعم التحديثات وإضافته لقائمة ابدأ | 2.7 MB | الاستخدام الموصى به | [**تحميل مباشر**](downloads/Tawqeet_Setup.exe) |
| 🚀 **`Tawqeet_Portable.exe`** | نسخة محمولة تعمل فوراً بنقرة واحدة بدون الحاجة لتثبيت | 6.1 MB | فلاش ميموري / تشغيل سريع | [**تحميل مباشر**](downloads/Tawqeet_Portable.exe) |
| 📦 **`Tawqeet_Setup.msi`** | حزمة تثبيت Windows Installer القياسية (MSI) للشركات | 3.6 MB | بيئات العمل والإدارة الشبكية | [**تحميل مباشر**](downloads/Tawqeet_Setup.msi) |

### إصدار Windows 7 & 8 / 8.1 المستقل — دعم 32-بت و 64-بت (متاح الآن):
> نسخة أصلية مستقلة بالكامل بلغة **C++17 (Win32 + GDI+)** بدون الحاجة لـ WebView2 أو .NET Framework أو حزم VC++، مصممة خصيصاً للعمل على Windows 7 RTM/SP1 و Windows 8 / 8.1.

| الملف | الوصف | الحجم | المعمارية | الرابط المباشر / GitHub |
| :--- | :--- | :---: | :---: | :---: |
| 💠 **`Tawqeet_Win7_8_Setup.exe`** | المثبت الموحد الذكي (يكتشف 32/64-بت تلقائياً) | 737 KB | x86 & x64 (32/64-bit) | [**موقع**](downloads/Tawqeet_Win7_8_Setup.exe) • [**GitHub Release**](https://github.com/7mode-vpn/tawqeet-releases/releases/download/v1.0.0/Tawqeet_Win7_8_Setup.exe) |
| 🚀 **`Tawqeet_Win7_8_Portable_x64.exe`** | نسخة محمولة مستقلة 64-بت بدون تثبيت | 859 KB | x64 (64-bit) | [**موقع**](downloads/Tawqeet_Win7_8_Portable_x64.exe) • [**GitHub Release**](https://github.com/7mode-vpn/tawqeet-releases/releases/download/v1.0.0/Tawqeet_Win7_8_Portable_x64.exe) |
| 🚀 **`Tawqeet_Win7_8_Portable_x86.exe`** | نسخة محمولة مستقلة 32-بت بدون تثبيت | 772 KB | x86 (32-bit IA32) | [**موقع**](downloads/Tawqeet_Win7_8_Portable_x86.exe) • [**GitHub Release**](https://github.com/7mode-vpn/tawqeet-releases/releases/download/v1.0.0/Tawqeet_Win7_8_Portable_x86.exe) |

### أنظمة macOS و Linux (متاح للتحميل المباشر الآن):
| الملف | الوصف | الحجم | المنصة | الرابط المباشر |
| :--- | :--- | :---: | :---: | :---: |
| 🍎 **`Tawqeet_macOS.dmg`** | حزمة macOS Universal (Apple Silicon M1–M4 + Intel) | 6.5 MB | macOS 10.13+ | [**موقع**](downloads/Tawqeet_macOS.dmg) • [**GitHub Release**](https://github.com/7mode-vpn/tawqeet-releases/releases/download/v1.0.0/Tawqeet_macOS.dmg) |
| 🐧 **`Tawqeet_Linux.AppImage`** | حزمة لينكس الشاملة المستقلة (Ubuntu, Fedora, Arch...) | 79.3 MB | Linux x64 | [**GitHub Release**](https://github.com/7mode-vpn/tawqeet-releases/releases/download/v1.0.0/Tawqeet_Linux.AppImage) |
| 📦 **`Tawqeet_amd64.deb`** | حزمة التثبيت المباشر لأنظمة Ubuntu و Debian | 4.3 MB | Debian / Ubuntu x64 | [**موقع**](downloads/Tawqeet_amd64.deb) • [**GitHub Release**](https://github.com/7mode-vpn/tawqeet-releases/releases/download/v1.0.0/Tawqeet_amd64.deb) |

### 🔒 التحقق من سلامة وأصالة الملفات (SHA-256 Checksums)

يمكنك التأكد من سلامة الملفات المحملة وعدم التلاعب بها عبر مطابقة بصمة SHA-256 (موجودة أيضاً في [`downloads/checksums.sha256`](downloads/checksums.sha256)):

```text
02dd9c6aba2da72ca51c7d804304b878cbc75db721e79f3f901477072a41baab  Tawqeet_Setup.exe
c0961f82ff4a6b089e08017769afd947c7d658cac37611f4eaf2fc5ee5053422  Tawqeet_Portable.exe
0921690288f0f72c3a2cced40970a541be7b0925a5d14dfb8c1103dee6a94ac0  Tawqeet_Setup.msi
ad8a9df027ef16b2f0e5fb70badcb77fd6de127232864c5bbd7a9c157633f0f5  Tawqeet_Win7_8_Setup.exe
4f08d6b1f4ec8476f0cded4414dda8e9d6efed20d0c2fddfc3d7a85d3297220a  Tawqeet_Win7_8_Portable_x64.exe
7c3ed174944e6152d64b0c4a3b55b1770292eca7811bec5bda97c0414d3f318e  Tawqeet_Win7_8_Portable_x86.exe
c5e7ea2e76112e86d817b5391525ab5534cc620b0c0c6a7b7470008745d733f1  Tawqeet_macOS.dmg
63340f3f3f0582dc9a85274a96eb8fe2f349c471c27fb24a90576cff0c0f197b  Tawqeet_Linux.AppImage
03967d185e28da1cd6ec401e52c3088aed12a8487dcbe338e6385d49518d3b9c  Tawqeet_amd64.deb
```

---

## 🌟 أبرز المميزات والإمكانيات

### 1. 🕒 نمطان متطوران للجدولة
* **الساعة المحددة (Clock Mode):** اكتب الوقت الذي ترغب بإيقاف الجهاز عنده مباشرة (مثلاً: `01:30 AM`). يتعرف البرنامج بذكاء على موعد التنفيذ وما إذا كان اليوم أو في اليوم التالي دون أدنى تشتيت.
* **العد التنازلي التفاعلي (Countdown Mode):** اضبط الساعات والدقائق والثواني بنقرة، أو اختر إحدى الفترات السريعة الجاهزة (`10`, `20`, `30`, `40`, `50`, `60` دقيقة) بنقرة زر واحدة.

### 2. ⚡ عمليات الطاقة الشاملة (7 أوضاع)
* 🛑 **إيقاف التشغيل (Shut Down)**
* 🔄 **إعادة التشغيل (Restart)**
* 🌙 **وضع السكون (Sleep)**
* ❄️ **وضع الإسبات (Hibernate)**
* 🔒 **قفل الشاشة الفوري (Lock)**
* 🚪 **تسجيل الخروج (Sign Out)**
* 🖥️ **إطفاء الشاشة وتوفير الطاقة (Turn Off Display)**

### 3. 🔊 تخفيض مستوى الصوت تدريجياً (ميزة فريدة للنوم المريح)
هل تستمع إلى بودكاست أو تلاوة قرآنية أو مقاطع صوتية قبل النوم؟ 
يتيح لك برنامج **تَوقيت** تفعيل خاصية الخفض التدريجي للصوت، حيث يقوم بخفض مستوى صوت النظام تلقائياً كل عدد محدد من الدقائق بنسبة مئوية مدروسة حتى يصل للحد الأدنى، مما يمنحك نوماً هادئاً دون انقطاع مفاجئ للصوت.

### 4. 🛡️ الجدولة حتى عند إغلاق التطبيق (نظام أمان مزدوج)
* **شريط المهام (System Tray):** يعمل البرنامج في الخلفية بهدوء شديد في منطقة الإشعارات بجوار ساعة الويندوز.
* **تكامل مجدول مهام ويندوز (Windows Task Scheduler 2.0):** يتم تسجيل موعد الإيقاف كـ Task رسمية في نظام ويندوز، مما يضمن تنفيذ المهمة بدقة حتى في حال تم إغلاق البرنامج نهائياً!

### 5. ☕ منع سكون الحاسوب التلقائي أثناء عمل المؤقت
باستخدام استدعاءات `SetThreadExecutionState` الأصيلة من Windows API، يضمن البرنامج بقاء الجهاز نشطاً حتى انتهاء الجدولة المحددة، ثم يعيد ضبط إعدادات توفير الطاقة فور إتمام المهمة.

### 6. 🧪 وضع المحاكاة الآمن (Dry-Run Mode)
ميزة موجهة للاختبار والتجربة؛ تمكنك من تشغيل المؤقت وتجربة الجدولة كاملة برؤية الإشعارات وسماع التنبيهات دون أن يقوم البرنامج بإطفاء الجهاز فعلياً.

### 7. 🎨 تصميم مطابق لهوية Windows 11 Fluent Design
* شريط أحمر رفيع أنيق في الأعلى يعكس هوية البرنامج.
* دعم الوضعين **الداكن (Dark)** و**الفاتح (Light)** ومزامنة مظهر النظام تلقائياً.
* خطوط مدمجة كلياً بالبرنامج (**Almarai** للعربية، و**Inter** للإنجليزية) تعمل دون حاجة للاتصال بالإنترنت.
* دعم كامل وثنائي للغتين العربية والإنجليزية.

---

## 📸 لقطات من داخل البرنامج (Screenshots)

<div align="center">
  <img src="assets/screenshots/screenshot-1.png" alt="الواجهة الرئيسية - الوضع الداكن" width="48%" />
  <img src="assets/screenshots/screenshot-2.png" alt="الواجهة الرئيسية - الوضع الفاتح" width="48%" />
</div>

<br />

<div align="center">
  <img src="assets/screenshots/screenshot-3.png" alt="إعدادات الصوت وخفض الصوت التدريجي" width="48%" />
  <img src="assets/screenshots/screenshot-4.png" alt="إدارة المهام والجدولة" width="48%" />
</div>

---

## 💻 متطلبات التشغيل (System Requirements)

### إصدار Windows 10 & 11 (الأساسي):
- **نظام التشغيل:** Microsoft Windows 10 (إصدار 1903 فما فوق) أو Windows 11 (جميع الإصدارات).
- **المعمارية:** أنظمة 64-بت (x64 / AMD64) وARM64 عبر المحاكي.
- **مكونات النظام الإضافية:** مكتبة Microsoft Edge WebView2 (مدمجة مسبقاً وتلقائياً في جميع أجهزة Windows 10 و11 الحديثة).
- **الذاكرة العشوائية:** 20 ميغابايت فقط أثناء العمل.
- **المساحة التخزينية:** أقل من 10 ميغابايت.

### إصدار Windows 7 & 8 / 8.1 المستقل:
- **نظام التشغيل:** Microsoft Windows 7 (RTM / SP1) أو Windows 8 أو Windows 8.1.
- **المعمارية:** دعم كامل لأنظمة **32-بت (x86 / IA32)** و **64-بت (x64)**.
- **المتطلبات الإضافية:** **لا يتطلب** WebView2 أو .NET Framework أو Visual C++ Redistributable — يعمل مباشرةً فوراً من ملف واحد.
- **المساحة التخزينية:** أقل من 2 ميغابايت.

### إصدار macOS (Universal):
- **نظام التشغيل:** macOS 10.13 (High Sierra) أو أحدث بما في ذلك macOS Sequoia / Sonoma.
- **المعمارية:** ملف `.dmg` موحد (**Apple Silicon M1–M4** + **Intel x86_64**).
- **التكامل الأصلي:** أوامر `pmset` و `caffeinate` و `LaunchAgents` وشريط القوائم العلوي.

### إصدار Linux (.AppImage & .deb):
- **الأنظمة المدعومة:** Ubuntu 20.04+/22.04+/24.04، Debian، Fedora، Arch Linux، Linux Mint (X11 & Wayland).
- **حزمة DEB (`4.3 MB`):** التثبيت عبر `sudo apt install ./Tawqeet_amd64.deb` (تعتمد على `libwebkit2gtk-4.1`).
- **حزمة AppImage (`79.3 MB`):** ملف مستقل تماماً يعمل مباشرةً عبر `chmod +x Tawqeet_Linux.AppImage && ./Tawqeet_Linux.AppImage`.

---

## ❓ الأسئلة الشائعة (FAQ)

<details>
<summary><b>1. هل البرنامج مجاني حقاً؟</b></summary>
نعم، برنامج تَوقيت مجاني تماماً 100% ولا يحتوي على أي إعلانات، أو برمجيات تتبع، أو نوافذ منبثقة، أو قيود على المميزات.
</details>

<details>
<summary><b>2. هل البرنامج مفتوح المصدر؟</b></summary>
لا، برنامج تَوقيت هو برنامج مجاني ولكن <b>مغلق المصدر (Closed-Source Freeware)</b> ومحمي بحقوق الملكية الفكرية، ويتم توزيعه فقط كملفات تنفيذية جاهزة للتشغيل والتثبيت على نظام Windows.
</details>

<details>
<summary><b>3. هل سيتم إيقاف تشغيل حاسوبي إذا قمت بإغلاق نافذة البرنامج؟</b></summary>
نعم! إذا كان خيار التكامل مع مجدول المهام (Windows Task Scheduler) مفعلاً، فإن نظام ويندوز نفسه هو من سيتولى تنفيذ أمر الإيقاف حتى لو قمت بإنهاء تشغيل تطبيق تَوقيت.
</details>

<details>
<summary><b>4. ما الفرق بين نسخة المثبت (Setup) والنسخة المحمولة (Portable)؟</b></summary>
- <b>نسخة المثبت (Setup):</b> تثبت البرنامج في مساره الصحيح بنظام ويندوز مع إضافة اختصارات على سطح المكتب وقائمة ابدأ، وإمكانية التشغيل التلقائي مع فتح الجهاز.
- <b>النسخة المحمولة (Portable):</b> ملف واحد خفيف يعمل مباشرة دون تثبيت، ويمكنك وضعه على وحدة تخزين خارجية (USB Flash Drive) وتشغيله على أي حاسوب فوراً.
</details>

---

## ⚖️ اتفاقية الترخيص وحقوق الملكية

حقوق النشر © 2026 محفوظة للمطور **محمد أحمد (Mohammed Ahmed - 7mode-vpn)**.  
جميع الحقوق محفوظة. يُحظر فك تجميع البرنامج أو إجراء الهندسة العكسية لأي من ملفاته.

للاطلاع على الشروط الكاملة، يرجى قراءة ملف [LICENSE.md](LICENSE.md).

---

<div align="center">
  <sub>صُنِع بحب وشغف لتقديم أفضل تجربة لجدولة الطاقة على نظام ويندوز.</sub><br />
  <b><a href="https://twqt.pages.dev">تَوقيت | Tawqeet Official Website</a></b>
</div>

