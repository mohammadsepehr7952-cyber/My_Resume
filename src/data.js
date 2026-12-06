// Edit contact links here. Leave a value empty to hide that icon.
export const links = {
  github: 'https://github.com/mohammadsepehr7952-cyber',
  linkedin: 'https://www.linkedin.com/in/mohammad-sepehr-ramzani-300097434',
  kaggle: 'https://www.kaggle.com/mohammdsepehr',
  instagram: 'https://www.instagram.com/barbod_7952',
  telegram: 'https://t.me/mohmmadsephr',
  whatsapp: 'https://wa.me/989115047952',
  email: 'mailto:mohammadsepehr.7952@gmail.com'
};

export const contactLabels = { whatsapp: '+98 911 504 7952', telegram: '@mohmmadsephr', email: 'mohammadsepehr.7952@gmail.com' };

export const skills = ['Python', 'HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress', 'FastAPI', 'scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'Streamlit', 'Matplotlib', 'Seaborn', 'Power BI', 'Data Science', 'Random Forest', 'Git & GitHub'];

export const projects = [
  { id: 'wine', type: 'ml', shots: 4, demo: '',
    tags: ['Python', 'scikit-learn', 'LightGBM', 'SMOTE', 'Optuna', 'Streamlit'],
    fa: { title: 'تشخیص کیفیت شراب قرمز', text: 'طبقه‌بندی کیفیت شراب بر پایه ۱۱ ویژگی شیمیایی. مقایسه ۹ مدل با تنظیم هایپرپارامتر، مدیریت نامتوازنی کلاس‌ها با SMOTE، مدل‌های Ensemble و Optuna، با اپ تعاملی Streamlit. بهترین مدل: LightGBM با F1 برابر ۰.۷۳.' },
    en: { title: 'Wine Quality (Red)', text: 'Wine quality classifier on 11 physicochemical features. Compares 9 tuned models, handles class imbalance with SMOTE, adds Ensemble models and Optuna, with an interactive Streamlit app. Best model: LightGBM (F1 = 0.73).' } },
  { id: 'breast', type: 'ml', shots: 5, demo: '',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'CatBoost', 'Streamlit', 'Matplotlib', 'Seaborn', 'Power BI', 'Data Science', 'Random Forest', 'Git & GitHub'],
    fa: { title: 'تشخیص سرطان سینه', text: 'طبقه‌بندی تومور خوش‌خیم و بدخیم بر پایه ۳۰ ویژگی. مقایسه ۸ مدل با GridSearchCV و ارزیابی با AUC و ماتریس درهم‌ریختگی. بهترین مدل: Logistic Regression با AUC برابر ۰.۹۹. پروژه آموزشی است و جایگزین تشخیص پزشکی نیست.' },
    en: { title: 'Breast Cancer Classification', text: 'Classifies tumors as benign or malignant from 30 features. Compares 8 models with GridSearchCV, evaluated by AUC and confusion matrix. Best: Logistic Regression (AUC = 0.99). Educational project, not a medical diagnosis tool.' } },
  { id: 'heart', type: 'ml', shots: 5, demo: '',
    tags: ['Python', 'scikit-learn', 'LightGBM', 'Streamlit'],
    fa: { title: 'پیش‌بینی بیماری قلبی', text: 'پیش‌بینی بیماری قلبی از ۱۰ ویژگی بالینی. مقایسه ۸ مدل با GridSearchCV و ارزیابی با AUC. بهترین مدل: Logistic Regression با AUC برابر ۰.۹۰.' },
    en: { title: 'Heart Disease Prediction', text: 'Predicts heart disease from 10 clinical features. Compares 8 models with GridSearchCV, evaluated by AUC. Best: Logistic Regression (AUC = 0.90).' } },
  { id: 'tamrino', type: 'web', shots: 6, demo: 'https://tamrino44.ir',
    tags: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'PostgreSQL', 'PWA', 'Cloudflare Workers'],
    fa: { title: 'Tamrino، ثبت و پیگیری تمرین بدنسازی', text: 'اپلیکیشن وب برای برنامه تمرینی: ثبت‌نام و ورود، قالب‌های هفتگی، تایمر تمرین، کالری، پروفایل با عکس و وزن بدن و تاریخچه تمرین‌ها. بک‌اند با Supabase (احراز هویت، PostgreSQL با Row Level Security و ذخیره‌سازی) از پشت یک پروکسی Cloudflare Worker؛ قابل نصب به‌صورت PWA. دیتابیس روی پلن رایگانه و ممکنه پاسخ‌ها ۲ تا ۳ ثانیه طول بکشه.' },
    en: { title: 'Tamrino, workout tracker', text: 'Web app for training plans: sign-up and login, weekly templates, a workout timer, calories, a profile with photo and body weight, and workout history. Backend on Supabase (auth, PostgreSQL with row-level security, storage) behind a Cloudflare Worker proxy; installable as a PWA. The database is on a free plan, so responses can take 2 to 3 seconds.' } },
  { id: 'bafika', type: 'web', shots: 6, demo: 'https://bafika77.ir',
    tags: ['HTML', 'CSS', 'JavaScript', 'FastAPI', 'Grok API'],
    fa: { title: 'bafika، فروشگاه آنلاین دست‌بافت', text: 'فروشگاه آنلاین فارسی و ریسپانسیو با دسته‌بندی محصولات، گالری تصویر، سبد خرید و اسلایدر. دستیار هوشمند با FastAPI و Grok اطلاعات محصولات را از منبع جداگانه می‌خواند.' },
    en: { title: 'bafika, handmade knitwear store', text: 'Persian, responsive online store with categories, image galleries, a cart and a slider. An AI shopping assistant built with FastAPI and Grok reads product data from a separate source.' } },
  { id: 'payannameh', type: 'web', shots: 11, demo: 'https://payannamehplus.ir',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    fa: { title: 'پایان‌نامه پلاس', text: 'وب‌سایت دو زبانه برای یک مجموعه خدمات علمی و پژوهشی، با پنل مدیریت PHP، حالت تاریک و روشن، تغییر زبان فارسی/انگلیسی و طراحی ریسپانسیو. روی هاست و دامنه واقعی منتشر شده.' },
    en: { title: 'Payannameh Plus', text: 'Bilingual website for an academic and research services business, with a PHP admin panel, dark/light mode, Persian/English switching and a responsive layout. Deployed on real hosting with its own domain.' } }
];

export const certs = [
  { id: 8, en: 'Python Programming', fa: 'برنامه‌نویسی پایتون', issuer: { fa: 'مرکز آموزش‌های بین‌المللی IHIM IRAN', en: 'IHIM Iran' }, hours: { fa: '۴۰ ساعت', en: '40 hours' } },
  { id: 5, en: 'Intro to Machine Learning', fa: 'مقدمه‌ای بر یادگیری ماشین', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-15' },
  { id: 6, en: 'Python', fa: 'پایتون', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-16' },
  { id: 4, en: 'Intro to Programming', fa: 'مقدمه‌ای بر برنامه‌نویسی', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-16' },
  { id: 7, en: 'Intermediate Machine Learning', fa: 'یادگیری ماشین سطح متوسط', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-17' },
  { id: 3, en: 'Pandas', fa: 'پانداس', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-20' },
  { id: 2, en: 'Data Visualization', fa: 'مصورسازی داده', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-20' },
  { id: 1, en: 'Feature Engineering', fa: 'مهندسی ویژگی', issuer: { fa: 'Kaggle Learn', en: 'Kaggle Learn' }, date: '2026-09-20' }
];

export const rotation = [['wine', 'rot-1'], ['bafika', 'rot-2'], ['breast', 'rot-3'], ['payannameh', 'rot-4'], ['heart', 'rot-5'], ['bafika', 'rot-6'], ['wine', 'rot-7'], ['payannameh', 'rot-8']];

export const t = {
  fa: { name: 'محمد سپهر رمضانی', role: 'برنامه‌نویس پایتون و وب، علاقه‌مند به یادگیری ماشین',
    intro: 'دانش‌آموز سال دوازدهم رشته کامپیوتر و نرم‌افزار. سایت طراحی می‌کنم، با پایتون و FastAPI بک‌اند می‌نویسم و مدل‌های یادگیری ماشین می‌سازم.',
    nav: { about: 'درباره من', projects: 'پروژه‌ها', certs: 'مدارک', contact: 'تماس' }, certsT: 'مدارک', issuer: 'Kaggle Learn', photos: 'تصویر', close: 'بستن', emailLbl: 'ایمیل', hint: 'روی هر کارت کلیک کنید تا جزئیاتش را ببینید', allImages: 'مشاهده همه تصاویر', prev: 'قبلی', next: 'بعدی', cta: 'مشاهده پروژه‌ها', cta2: 'تماس با من',
    aboutT: 'درباره من', skillsT: 'مهارت‌ها', eduT: 'تحصیلات', edu: 'سال دوازدهم، رشته کامپیوتر و نرم‌افزار',
    projectsT: 'پروژه‌ها', all: 'همه', ml: 'یادگیری ماشین', web: 'طراحی وب', live: 'مشاهده سایت',
    contactT: 'تماس با من', contactText: 'برای همکاری یا سؤال، از هر راهی که راحت‌ترید پیام بدهید.', lang: 'English', theme: 'تغییر پوسته' },
  en: { name: 'Mohammad Sepehr Ramzani', role: 'Python & web developer, machine learning enthusiast',
    intro: 'Grade 12 student in Computer & Software. I design websites, write backends with Python and FastAPI, and build machine learning models.',
    nav: { about: 'About', projects: 'Projects', certs: 'Certificates', contact: 'Contact' }, certsT: 'Certificates', issuer: 'Kaggle Learn', photos: 'images', close: 'Close', emailLbl: 'Email', hint: 'Click a card to see its details', allImages: 'View all images', prev: 'Previous', next: 'Next', cta: 'View projects', cta2: 'Contact me',
    aboutT: 'About me', skillsT: 'Skills', eduT: 'Education', edu: 'Grade 12, Computer & Software',
    projectsT: 'Projects', all: 'All', ml: 'Machine learning', web: 'Web design', live: 'Visit site',
    contactT: 'Contact', contactText: 'For work or questions, message me on whichever channel suits you.', lang: 'فارسی', theme: 'Toggle theme' }
};

// Hero image. When you have a background-removed PNG, put it in public/img, set file to its name and cutout to true.
export const portrait = { file: 'me-cutout.webp', cutout: true };
