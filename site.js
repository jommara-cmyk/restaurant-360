/* ================= محتوى المطعم — عدّل هنا فقط =================
   السعر p بالدينار العراقي، null = يظهر "السعر عند الطلب"
   cut = صورة مقصوصة (img/cut/NAME.webp) تُستخدم بالبطاقات الكبيرة
   photo = صورة كاملة (img/photo/NAME.webp)                         */
window.SITE = {
  name: "مطعم 360",
  tag: 'طعم يستاهل <span>التجربة.</span>',
  sub: "ريزو، زنگر، برگر لحم وبيتزا — من مطبخ 360 لباب بيتك.",
  about: "مطعم وجبات سريعة عراقي، 13 فرع في بغداد والبصرة والناصرية والنجف والديوانية والعمارة.",
  phone: "6465",
  whatsapp: "",            // رقم واتساب دولي بدون + مثل 9647XXXXXXXXX
  currency: "د.ع",
  hours: null,             // مثال: {open:"11:00", close:"01:00"}
  hero: "double",
  feature: { id: "zn", line: 'قرمشة <span>ترضي مزاجك</span>' },
  marquee: ["ريزو", "زنگر", "ستربس", "برگر لحم", "فاهيتا", "بيتزا", "اتصل 6465"],
  social: [ // followers = رقم احتياطي يتحدث تلقائياً من /api/stats
    { k: "instagram", n: "انستغرام", h: "@360restaurant.baghdad", u: "https://www.instagram.com/360restaurant.baghdad/", followers: 54800, c: "linear-gradient(45deg,#F9A825,#E1306C 55%,#7B3FE4)", i: "ig" }
  ],
  cats: [["rizo", "ريزو", "Rizo"], ["chicken", "دجاج", "Chicken"], ["burger", "برگر", "Burgers"], ["pizza", "بيتزا", "Pizza"]],
  items: [
    { id: "rz", cat: "rizo", n: "ريزو عادي", d: "رز متبّل ودجاج مقرمش بنكهة الريزو الكلاسيكية.", photo: "rizo", cut: "rizo", p: null, top: 1 },
    { id: "rc", cat: "rizo", n: "ريزو بالجبن", d: "الريزو مع صوص جبن يضيف نكهة ثانية.", photo: "cheesy", cut: "cheesy", p: null, top: 1 },
    { id: "rm", cat: "rizo", n: "ريزو مكس", d: "نكهتين بوجبة وحدة.", photo: "rizomix", cut: "rizomix", p: null },
    { id: "zn", cat: "chicken", n: "زنگر", d: "دجاج مقرمش بقرمشة ترضي مزاجك.", photo: "zinger", cut: "zinger", p: null, top: 1 },
    { id: "sm", cat: "chicken", n: "وجبة ستربس", d: "قطع دجاج طرية مع بطاطا وصوصات.", photo: "strips", cut: "strips", p: null, top: 1 },
    { id: "fj", cat: "chicken", n: "فاهيتا دجاج", d: "دجاج متبّل بنكهة الفاهيتا على طريقة 360.", photo: "fajita", p: null },
    { id: "lb", cat: "burger", n: "برگر لحم لبناني", d: "برگر لحم بنكهة مميزة وتحضير يحچي عن الطعم.", photo: "lebanese", cut: "lebanese", p: null, top: 1 },
    { id: "db", cat: "burger", n: "دبل برگر لحم", d: "طبقتين من اللحم.", photo: "double", cut: "double", p: null },
    { id: "pv", cat: "pizza", n: "بيتزا خضار", d: "خضار طازجة ومكونات متناسقة بكل قطعة.", photo: "pizza", cut: "pizza", p: null }
  ],
  branches: {
    "بغداد": ["اليرموك - الأربع شوارع", "حي الحسين", "العامرية - شارع العمل الشعبي", "الدورة - الميكانيك", "الحرية - شارع 30"],
    "البصرة": ["الطويسة - شارع اللجنة الأولمبية", "الزبير"],
    "الناصرية": ["تاج مول - الطابق الأرضي", "تاج مول - الطابق الأول"],
    "النجف": ["حي الاشتراكي", "قرية الغدير"],
    "الديوانية": ["أم الخيل"],
    "العمارة": ["قطاع 28 (من جهة نعمة الريفي)"]
  }
};
