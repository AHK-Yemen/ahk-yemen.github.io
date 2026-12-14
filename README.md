# AHK Personal Portfolio

موقع شخصي ثابت لعبدالناصر حسين حميد الخراشي، الإصدار 1.7. HTML وCSS وJavaScript فقط.

## V1.7

- Digital Products showcase: AHK AI Command Center, AHK LaunchBench, and AHK Personal Portfolio.
- Subscription Manager merged into Command Center as an internal module, not a separate product card.
- Digital Services showcase with five interest areas and detail dialogs: websites and apps, administrative automation, AI solutions, dashboards and reports, and business management tools.
- Smart inquiry banner from product or service dialogs to the Contact section, with clear selection.
- SEO updates: canonical URL, absolute Open Graph image, locale tags, refined meta description, and Person/WebSite JSON-LD.
- Responsive Arabic/English support with light and dark themes.
- Remaining non-blocking note: optional product preview images are not included yet; empty image slots are not shown.

## V1.6

- Professional credentials and certificates inside the Education section.
- Six featured cards and a dialog listing all permitted credentials.
- Filters by type, field and year, with counts calculated from the data.
- Text-only cards. No original documents, images, personal data or certificate numbers.
- Public Coursera verification links after review.

## V1.5

- Knowledge Hub and bilingual articles.
- Unified English personal branding.
- Responsive header and footer improvements.
- Professional and educational content refinement.
- Arabic and English language support.

## المعاينة

افتح `index.html` في المتصفح، أو شغّل خادماً محلياً من جذر المشروع.

التنقل السريع داخل الصفحة عبر أزرار الأقسام في الشريط العلوي بجانب الشعار، بما فيها زر TECHLINE إلى قسم TECHLINE YEMEN وزر المعرفة إلى قسم المقالات.

## التعديل

- النصوص والمسارات والمشاريع والمقالات والروابط: `js/content.js`
- لإضافة مقال: انسخ عنصراً من `articles` واملأ `title` و`summary` و`sections` (أو `body`) بالعربية والإنجليزية.
- المؤهلات والشهادات: `credentials` في `js/content.js` (`featured` للبطاقات المميزة، و`count` للبطاقات المجمّعة). الخبرات التدريبية السابقة غير الموثقة: `education`.
- المنتجات الرقمية: `products` في `js/content.js` (`statusKey` و`features` و`planned` و`modules`). الخدمات: `services.items` مع تنويه موحّد في `services.notice`.
- الاسم بجوار الشعار في الشريط العلوي والتذييل: `profile.signature`.
- الصورة والشعارات الأصلية تبقى في `assets/images/` دون تعديل. الموقع يستخدم النسخ الأخف في `assets/images/opt/`.
- معرض نماذج Excel مُخفى مؤقتاً (`galleryEnabled: false` في `js/content.js`). البنية جاهزة للتفعيل لاحقاً دون رفع المعاينات قبل الاعتماد.
- البريد والهاتف وواتساب حقول اختيارية في `profile`. تبقى مخفية ما دامت فارغة.

## المنظومة

AHK Personal AI Ecosystem يضم ثلاثة مسارات مستقلة:

1. TECHLINE YEMEN — تجارة إلكترونية قيد التأسيس.
2. AHK Digital Services — خدمات رقمية قيد التجهيز، مع معرض نماذج Excel التجريبية.
3. AHK Digital Products — منتجات برمجية شخصية قيد التطوير والتحسين.

AHK Digital Marketing Center مبادرة تشغيلية داخلية تدعم المسارات الثلاثة، وليست مساراً تجارياً رابعاً.

## غير مضاف عمداً

لا يوجد بريد أو هاتف أو عنوان. لا روابط تشغيل لمشروع بلا رابط. منتجات TECHLINE غير معروضة للبيع. نماذج Excel بيانات اصطناعية وليست أعمال عملاء أو جهة العمل.
