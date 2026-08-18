# KHER Asset Plan

| الأصل | الاستخدام | المقاس/النسبة | الحالة | المسار/الرابط |
|---|---|---|---|---|
| الشعار الرسمي | Header وFooter وFavicon | lockup، نسخ فاتحة/داكنة | مستخرج من المرجع الرسمي دون تعديل | `/client/public/favicon.png` و`/manus-storage/kher-official-lockup_9d1a01e3.png` |
| Hero botanical | الغلاف الرئيسي | 16:9 | صورة مولدة، مرجع بصري عام | `/manus-storage/kher-hero-farm-light_3467d163.jpg` |
| Food editorial | قسم المكونات/المصدر | 4:3 | صورة مولدة، مرجع بصري عام | `/manus-storage/kher-food-editorial_16626696.jpg` |
| Food quality | بطاقة الجودة | 4:3 | صورة مولدة، مرجع بصري عام | `/manus-storage/kher-food-quality-editorial_afd3911c.jpg` |
| Saudi food table | قسم الحضور/المائدة | 3:2 | صورة مولدة، مرجع بصري عام | `/manus-storage/kher-saudifood-table_a00774d0.jpg` |
| Product packshot | صفحة المنتجات | 4:3 أو 1:1 | مطلوب من KHER، لا يوجد حاليًا | `official-assets/products/` مستقبلًا |
| Facility/process | الجودة أو المصدر | 16:9 أو 4:3 | مطلوب من KHER إن أريد نسبه للشركة | `official-assets/quality/` مستقبلًا |
| Team/corporate | من نحن | 3:2 | مطلوب من KHER | `official-assets/about/` مستقبلًا |
| News cover | الأخبار | 16:9 | مطلوب مع كل خبر | `official-assets/news/` مستقبلًا |

## قواعد الأداء
تُستخدم الصور المولدة عبر روابط التخزين المخصصة للمشروع، مع `alt` وصفي، و`object-fit: cover`، وعدم تحميل أصول غير مستخدمة. يمكن لاحقًا إضافة `srcset` ونسخ WebP/AVIF من مكتبة رسمية معتمدة. لا تنسب الصور الاتجاهية إلى KHER أو منشآتها.
