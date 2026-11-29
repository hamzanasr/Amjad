# موقع المصممة أمجاد — Amjad Designer

موقع تعريفي بالعربية بتصميم ناعم مبني على فكرة **الخيط**: شعار أمجاد يُرسم نفسه كخيط، وخيط منقّط يمر عبر الصفحة ويُنسج أثناء التمرير.

- الخط: The Year of Handicrafts (`assets/fonts/`)، مع Cormorant Garamond للنصوص الإنجليزية.
- ملفات ثابتة: `index.html` و`styles.css` و`script.js` و`assets/`.

## التشغيل والنشر
انشره على أي استضافة ملفات ثابتة (GitHub Pages / Netlify / Hostinger).
ملاحظة: عند فتح `index.html` مباشرة من الجهاز قد لا يُحمَّل ملف woff2 بسبب قيود المتصفح، فيُستخدم ملف otf تلقائياً.

## إضافة صور الأعمال
1. ضع الصور في `assets/work/`.
2. في أعلى `script.js` أضف لأي عنصر داخل `WORKS`: `image: "assets/work/اسم-الصورة.jpg"`.
