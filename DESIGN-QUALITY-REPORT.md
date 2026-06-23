# DESIGN-QUALITY-REPORT — سماش هاوس

## المهارات المُستدعاة وكيف
- **ui-ux-pro-max** (`search.py "smash burger gourmet bold modern" --design-system`): أعاد نمط Hero+Features+CTA و Glassmorphism بـ palette وردي/سماوي. **رُفض اللون** لأنه لا يناسب هوية برجر سماش جريئة؛ أُخذ منه: بنية Hero+CTA، قاعدة الـ glass للـ nav، تشيك-ليست ما قبل التسليم (لا emoji كأيقونات، تباين 4.5:1، focus-visible، reduced-motion، responsive 375/768/1024/1440).
- **high-end-visual-design**: طُبّق Editorial-Luxury/charcoal hybrid، macro-whitespace (py ~100px)، cubic-bezier مخصص (.16,1,.3,1)، nested CTA (button-in-button بأيقونة داخل دائرة)، grain overlay، scroll-entry reveals، منع الظلال/الحدود الرخيصة.
- **emil-design-eng**: ميكرو 150–400ms، ease-out للدخول، عنصر/عنصران متحركان لكل مشهد، الموشن يخدم الشهية لا يزعج، الهيرو يفتح مرة (reveal) ثم يهدأ في حلقة Ken-Burns بطيئة.
- **rtl-arabic-web-design**: dir=rtl، خصائص منطقية فقط، line-height جسم 1.85 وعناوين 1.32+، **بلا letter-spacing سالب على العربية**، أرقام/هاتف بخط لاتيني وdir=ltr، نسخ سعودية محايدة جندريًا، صفر em-dash، أسهم CTA معكوسة للـ RTL.
- **premium-web-motion / MOTION-IDEAS**: الموشن التوقيعي فوتوغرافي من الصورة الحقيقية (Ken Burns + clip-path reveal + بارالاكس مؤشر)، لا رسومات SVG كرتونية.

## مخرجات design-system المعتمدة
- **Palette** (مخصّص للهوية، solid colors عبر متغيّرات CSS):
  - الخلفية charcoal قريب من الأسود `#121110` / `#1b1917` / `#232020`
  - cream `#f4ede1` للنص والأسطح الفاتحة (قسم القصة)
  - ember/cheese-gold `#e8b53a` (accent رئيسي، CTA) + `#c8901f`
  - red punchy `#d93a2b` (ثانوي، يربط مع المنضدة الحمراء في الصور)
- **Typography**: El Messiri (display 600–700) + Tajawal (body 400/500/700) + Sora (أرقام/لاتيني). عناوين 600–700، جسم 400، Labels 500/700.

## قرارات UI/UX الأساسية
- **هيرو مفرد قوي** بدل شبكة فارغة، لأن المتوفر 3 صور حقيقية فقط (توجيه البريف). تصميم full-feeling: تايبوغرافي جريء + مساحة سخية + صورة واحدة مهيمنة.
- منيو 4 فئات بدون أسعار («حسب المنيو»). طبق توقيع feature بصورة الهيرو نفسها.
- قسم قصة بخلفية cream (تباين عالي وتنويع بصري)، صورة الواجهة بإطار مائل خفيف يستقيم عند الهوفر.
- معرض bento (صورة كبيرة + صورتان) بلايتبوكس. لا تمطيط لشبكة ضخمة فارغة.

## Hooked / Accessibility / Taste
- **Accessibility**: تباين ember/red على charcoal و ink على cream كلها ≥4.5:1؛ HTML سيمانتيك (header/nav/main/section/footer)، تدرّج h1→h3 بلا قفز؛ alt عربي + width/height + lazy لكل صورة (الهيرو fetchpriority=high)؛ aria-label لكل زر أيقونة؛ focus-visible 2.5px؛ skip-link؛ lightbox/menu بـ role=dialog + Esc + إعادة التركيز؛ دعم reduced-motion كامل.
- **اللمس**: FAB 50–54px، أهداف ≥44px، رد فعل ضغط scale(.97) بلا إزاحة layout، فاليديشن الفورم تحت الحقل مباشرة + حالة loading.
- **Performance**: حركة transform/opacity/clip-path/filter فقط؛ IntersectionObserver + rAF (لا scroll-thrash للموشن)؛ خطوط preconnect + display=swap؛ vanilla بلا مكتبات؛ أبعاد صور محدّدة (لا CLS).
- **Taste**: يبدو فاخرًا وعصريًا (streetwear-cafe)، مناسب سعوديًا، يقنع خلال 3 ثوانٍ، لا يشبه قالبًا مجانيًا.

## الموشن التوقيعي (فوتوغرافي)
Ken Burns على `hero.jpg` الحقيقية (scale 1.06→1.14 + pan، ~22s alternate) بعد clip-path reveal على التحميل، مع بارالاكس مؤشر ناعم ≤14px (معطّل لمس)، grain + توهّج دافئ يتنفّس. كله يستقر على الحالة النهائية عند prefers-reduced-motion.

## النسخ (مُدقّقة)
سعودية طبيعية، محايدة جندريًا (اطلب/شوف/تواصل)، بلا أسعار مخترعة، بلا em-dash، بلا وعود مبالغة.
