let currentLang = 'ar';
let currentTab = 'all';

const i18n = {
  ar: {
    dir: 'rtl',
    docTitle: 'منظم الكتيّب الذكي — Booklet Maker',
    appTitle: 'منظم الكتيّب الذكي (Booklet Maker)',
    appSubtitle: 'تنسيق عرضي A4، خط 16pt، ترتيب دفتر تلقائي، وطباعة على وجهين',
    langToggle: 'English',
    btnPrintFront: 'طباعة الجزء 1 (الأمام)',
    btnPrintBack: 'طباعة الجزء 2 (الخلف)',
    settingsTitle: 'إعدادات النص والكتيّب',
    lblBookText: 'النص المراد تحويله إلى كتيّب',
    placeholder: 'الصقي النص هنا...',
    lblFontSize: 'مقاس الخط (pt)',
    lblCharsPerPage: 'أحرف تقريبية لكل صفحة',
    lblFlipMode: 'اتجاه قلب الورق للجزء الثاني',
    optNormal: 'ترتيب قياسي (مناسب لأغلب الطابعات)',
    optReverse: 'عكس ترتيب الأوراق الخلفية',
    lblOrientation: 'اتجاه الورق',
    optLandscape: 'عرضي (Landscape)',
    optPortrait: 'طولي (Portrait)',
    btnUpdate: 'تحديث الكتيّب',
    btnClear: 'مسح النص',
    tabAll: 'كل الأوراق',
    tabFront: 'الجزء 1: الوجه الأمامي',
    tabBack: 'الجزء 2: الوجه الخلفي',
    statPages: 'إجمالي الصفحات (مضاعف 4)',
    statSheets: 'عدد الأوراق الفعلية',
    statFont: 'مقاس الخط',
    sheetLabel: 'ورقة رقم',
    frontSide: 'الوجه الأمامي (الجزء 1)',
    backSide: 'الوجه الخلفي (الجزء 2)',
    pageWord: 'صفحة',
    guide: '<strong>خطوات الطي والتدبيس:</strong> اطبعي «الجزء 1» ← أعيدي الأوراق إلى الدرج بعد قلبها ← اطبعي «الجزء 2» ← اطوي الأوراق من المنتصف ودبّسيها من الوسط.',
    sampleText: `مقدمة في الذكاء الاصطناعي التطبيقي
التركيز في المشاريع الصغيرة يكون على إخراج نتيجة قابلة للقياس وليس مجرد تجربة عابرة.

1. تحديد المشكلة
ابدئي بنص واضح أو ملف دراسي قصير، ثم حددي طول كل صفحة بحيث يبقى النص مريحًا للعين.

2. ترتيب الدفتر (Booklet Imposition)
إكمال عدد الصفحات إلى مضاعفات 4 يضمن عدم اختلال الترتيب بعد الطي والتدبيس.

3. الطباعة على وجهين
اطبعي الجزء الأول أولًا، ثم اقلبي الأوراق حسب اتجاه الطابعة واطبعي الجزء الثاني.`
  },
  en: {
    dir: 'ltr',
    docTitle: 'Booklet Maker — Smart Print Organizer',
    appTitle: 'Booklet Maker',
    appSubtitle: 'A4 Landscape layout, 16pt font, auto booklet imposition, and split front/back printing',
    langToggle: 'العربية',
    btnPrintFront: 'Print Part 1 (Front)',
    btnPrintBack: 'Print Part 2 (Back)',
    settingsTitle: 'Text & Booklet Settings',
    lblBookText: 'Text to convert into a booklet',
    placeholder: 'Paste your text here...',
    lblFontSize: 'Font size (pt)',
    lblCharsPerPage: 'Approx. characters per page',
    lblFlipMode: 'Paper flip order for Part 2',
    optNormal: 'Standard order (fits most printers)',
    optReverse: 'Reverse back-sheet order',
    lblOrientation: 'Paper orientation',
    optLandscape: 'Landscape',
    optPortrait: 'Portrait',
    btnUpdate: 'Update Booklet',
    btnClear: 'Clear Text',
    tabAll: 'All Sheets',
    tabFront: 'Part 1: Front Side',
    tabBack: 'Part 2: Back Side',
    statPages: 'Total pages (multiple of 4)',
    statSheets: 'Physical sheets',
    statFont: 'Font size',
    sheetLabel: 'Sheet',
    frontSide: 'Front Side (Part 1)',
    backSide: 'Back Side (Part 2)',
    pageWord: 'Page',
    guide: '<strong>Folding & Stapling Steps:</strong> Print "Part 1" → Flip the printed stack and place it back in the tray → Print "Part 2" → Fold in half and staple the center.',
    sampleText: `Introduction to Applied Booklet Layout
Small practical tools focus on solving a clear everyday problem with minimal waste.

1. Define the Text
Start with clean notes or a short guide, and adjust characters per page for comfortable reading at 16pt.

2. Booklet Imposition
Padding total pages to a multiple of 4 guarantees proper page order after folding and stapling.

3. Two-Pass Printing
Print Part 1 (Front) first, flip the sheets according to your printer feed, then print Part 2 (Back).`
  }
};

function applyOrientation() {
  const orientation = document.getElementById('orientation')?.value || 'landscape';
  document.body.classList.remove('paper-landscape', 'paper-portrait');
  document.body.classList.add(`paper-${orientation}`);

  let pageStyle = document.getElementById('dynamicPageStyle');
  if (!pageStyle) {
    pageStyle = document.createElement('style');
    pageStyle.id = 'dynamicPageStyle';
    document.head.appendChild(pageStyle);
  }
  pageStyle.textContent = `@media print { @page { size: A4 ${orientation}; margin: 0; } }`;
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = i18n[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.title = t.docTitle;

  document.getElementById('appTitle').textContent = t.appTitle;
  document.getElementById('appSubtitle').textContent = t.appSubtitle;
  document.getElementById('langToggle').textContent = t.langToggle;
  document.getElementById('btnPrintFront').textContent = t.btnPrintFront;
  document.getElementById('btnPrintBack').textContent = t.btnPrintBack;
  document.getElementById('settingsTitle').textContent = t.settingsTitle;
  document.getElementById('lblBookText').textContent = t.lblBookText;
  document.getElementById('bookText').placeholder = t.placeholder;
  document.getElementById('lblFontSize').textContent = t.lblFontSize;
  document.getElementById('lblCharsPerPage').textContent = t.lblCharsPerPage;
  document.getElementById('lblFlipMode').textContent = t.lblFlipMode;
  document.getElementById('optNormal').textContent = t.optNormal;
  document.getElementById('optReverse').textContent = t.optReverse;
  document.getElementById('lblOrientation').textContent = t.lblOrientation;
  document.getElementById('optLandscape').textContent = t.optLandscape;
  document.getElementById('optPortrait').textContent = t.optPortrait;
  document.getElementById('btnUpdate').textContent = t.btnUpdate;
  document.getElementById('btnClear').textContent = t.btnClear;
  document.getElementById('tab-all').textContent = t.tabAll;
  document.getElementById('tab-front').textContent = t.tabFront;
  document.getElementById('tab-back').textContent = t.tabBack;
  document.getElementById('guideBox').innerHTML = t.guide;

  const box = document.getElementById('bookText');
  if (!box.value.trim() || box.value === i18n.ar.sampleText || box.value === i18n.en.sampleText) {
    box.value = t.sampleText;
  }

  renderBooklet();
}

function toggleLanguage() {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}

function paginateText(text, charsPerPage) {
  const clean = text.replace(/\r\n/g, '\n').trim();
  if (!clean) return [''];

  const paragraphs = clean.split(/\n+/);
  const pages = [];
