/* =====================================================================
   YASH COOKIES — script.js
   ---------------------------------------------------------------------
   HOW THIS FILE IS ORGANISED (top to bottom)

   PART A — THINGS YOU WILL EDIT
     1. SITE settings ........ email, phone, address, social links, images
     2. LANGUAGES ............ the list of supported languages
     3. UI_TEXT .............. every piece of website text, in all 4 languages
     4. PRODUCTS ............. your cookies (names, prices, descriptions...)
     5. TESTIMONIALS ......... sample reviews

   PART B — THE ENGINE (you normally never need to touch this)
     6. Translation engine ... translate(), localize(), fallback + warnings
     7. Cookie illustrations . generated artwork used until you add photos
     8. State, storage and helpers
     9. Rendering ............ product cards, filters, cart, modals
    10. Cart logic
    11. Forms
    12. Navigation, animations and events
    13. Start-up

   Every text lives in a 4-language "row":  L(English, Malay, Chinese, Tamil)
   ===================================================================== */

(function () {
  'use strict';

  /* ===================================================================
     PART A-1 — SITE SETTINGS  (edit these placeholders)
     =================================================================== */
  const SITE = {
    email: 'yashnexperts24@gmail.com',          // TODO: your real business email
    phone: '+60 12-345 9876',                    // TODO: phone number as shown on the page
    phoneLink: '+60123456789',                   // TODO: same number, digits only (used for tap-to-call)
    address: '123 Jalan Contoh, 50000 Kuala Lumpur, Malaysia',   // TODO: your business location
    social: {                                    // TODO: replace with your real pages (delete a line to hide that icon)
      instagram: 'https://www.instagram.com/yashcookies',
      facebook: 'https://www.facebook.com/yashcookies',
      tiktok: 'https://www.tiktok.com/@yashcookies',
      whatsapp: 'https://wa.me/60123456789'
    },
    currency: { symbol: 'RM', locale: 'en-MY' }   // Malaysian Ringgit
  };

  /* Big pictures. Leave '' to use the built-in cookie illustrations,
     or put a path such as 'images/hero.jpg' to use your own photo. */
  const IMAGES = {
    hero: '',    // hero section picture
    about: '',   // about section picture
    offer: ''    // special-offer banner picture
  };

  /* ===================================================================
     PART A-2 — LANGUAGES
     To add a language later: add a line here, then add that language
     code to every L(...) row below (the console will list what is missing).
     =================================================================== */
  const DEFAULT_LANGUAGE = 'en';
  const LANGUAGES = [
    { code: 'en', name: 'English',        short: 'EN',    htmlLang: 'en' },
    { code: 'ms', name: 'Bahasa Melayu',  short: 'BM',    htmlLang: 'ms' },
    { code: 'zh', name: '中文',            short: '中文',   htmlLang: 'zh-Hans' },
    { code: 'ta', name: 'தமிழ்',           short: 'தமிழ்', htmlLang: 'ta' }
  ];

  /* L(English, Malay, Chinese, Tamil) builds one translated "row". */
  const L = (en, ms, zh, ta) => ({ en, ms, zh, ta });

  /* ===================================================================
     PART A-3 — UI TEXT  (every sentence on the site)
     Format:  'stable.key': L('English', 'Malay', 'Chinese', 'Tamil'),
     {name}, {count} ... are placeholders that the code fills in.
     =================================================================== */
  const UI_TEXT = {
    /* ---- Page / SEO ---- */
    'meta.title': L('Yash Cookies | Premium Freshly Baked Cookies', 'Yash Cookies | Kuki Premium Baru Dibakar', 'Yash Cookies | 现烤优质曲奇', 'Yash Cookies | புதிதாக சுடப்பட்ட பிரீமியம் குக்கீஸ்'),
    'meta.description': L(
      'Yash Cookies bakes handmade premium cookies with quality ingredients. Browse our flavours, add your favourites to the cart and sweeten your day.',
      'Yash Cookies membakar kuki premium buatan tangan dengan bahan berkualiti. Terokai perisa kami, tambah kegemaran anda ke troli dan manisi hari anda.',
      'Yash Cookies 以优质食材手工烘焙曲奇。浏览我们的口味，把心仪的饼干加入购物车，让您的一天更甜蜜。',
      'Yash Cookies தரமான பொருட்களால் கையால் செய்யப்பட்ட பிரீமியம் குக்கீஸை சுடுகிறது. எங்கள் சுவைகளைப் பாருங்கள், பிடித்தவற்றை கார்ட்டில் சேர்த்து உங்கள் நாளை இனிமையாக்குங்கள்.'),
    'skip': L('Skip to main content', 'Langkau ke kandungan utama', '跳到主要内容', 'முதன்மை உள்ளடக்கத்திற்குச் செல்'),

    /* ---- Navigation ---- */
    'brand.home': L('Yash Cookies, go to top', 'Yash Cookies, ke atas halaman', 'Yash Cookies，回到页首', 'Yash Cookies, மேலே செல்'),
    'nav.main': L('Main navigation', 'Navigasi utama', '主导航', 'முதன்மை வழிசெலுத்தல்'),
    'nav.home': L('Home', 'Utama', '首页', 'முகப்பு'),
    'nav.about': L('About Us', 'Tentang Kami', '关于我们', 'எங்களைப் பற்றி'),
    'nav.products': L('Products', 'Produk', '产品', 'தயாரிப்புகள்'),
    'nav.why': L('Why Choose Us', 'Kenapa Pilih Kami', '为何选择我们', 'ஏன் நாங்கள்'),
    'nav.testimonials': L('Testimonials', 'Testimoni', '客户评价', 'மதிப்புரைகள்'),
    'nav.contact': L('Contact', 'Hubungi', '联系我们', 'தொடர்புக்கு'),
    'nav.orderNow': L('Order Now', 'Tempah Sekarang', '立即订购', 'இப்போதே ஆர்டர் செய்'),
    'nav.language': L('Choose language', 'Pilih bahasa', '选择语言', 'மொழியைத் தேர்ந்தெடுக்கவும்'),
    'nav.openCart': L('Open shopping cart', 'Buka troli beli-belah', '打开购物车', 'ஷாப்பிங் கார்ட்டைத் திற'),
    'nav.menu': L('Open menu', 'Buka menu', '打开菜单', 'மெனுவைத் திற'),
    'nav.menuClose': L('Close menu', 'Tutup menu', '关闭菜单', 'மெனுவை மூடு'),

    /* ---- Hero ---- */
    'hero.eyebrow': L('Handmade in small batches', 'Dibuat dengan tangan dalam kelompok kecil', '小批量手工制作', 'சிறு தொகுப்புகளில் கையால் செய்யப்பட்டது'),
    'hero.title': L('Freshly Baked Happiness in Every Bite', 'Kebahagiaan Baru Dibakar dalam Setiap Gigitan', '每一口都是现烤的幸福', 'ஒவ்வொரு கடியிலும் புதிதாக சுடப்பட்ட மகிழ்ச்சி'),
    'hero.text': L(
      'Yash Cookies bakes premium, handcrafted cookies with quality ingredients and a generous helping of love. Taste the difference of cookies made fresh, made with care.',
      'Yash Cookies membakar kuki premium buatan tangan dengan bahan berkualiti dan penuh kasih sayang. Rasai bezanya kuki yang dibuat segar dan penuh penjagaan.',
      'Yash Cookies 以优质食材和满满的爱心，手工烘焙高品质曲奇。尝一尝新鲜现做、用心制作的不同滋味。',
      'Yash Cookies தரமான பொருட்களுடனும் நிறைந்த அன்புடனும் கையால் செய்யப்பட்ட பிரீமியம் குக்கீஸை சுடுகிறது. புதிதாக, அக்கறையுடன் செய்யப்பட்ட குக்கீஸின் வித்தியாசமான சுவையை அனுபவியுங்கள்.'),
    'hero.cta1': L('Shop Our Cookies', 'Beli Kuki Kami', '选购我们的曲奇', 'எங்கள் குக்கீஸை வாங்குங்கள்'),
    'hero.cta2': L('Discover Our Story', 'Kenali Kisah Kami', '了解我们的故事', 'எங்கள் கதையை அறியுங்கள்'),
    'hero.chip1': L('Baked fresh', 'Dibakar segar', '新鲜现烤', 'புதிதாக சுடப்பட்டது'),
    'hero.chip2': L('Premium ingredients', 'Bahan premium', '优质食材', 'பிரீமியம் பொருட்கள்'),
    'hero.chip3': L('Gift-ready packaging', 'Pembungkusan sedia hadiah', '精美礼品包装', 'பரிசுக்குத் தயாரான பேக்கிங்'),
    'hero.imageAlt': L('An assortment of freshly baked Yash Cookies illustrated together', 'Pelbagai kuki Yash Cookies yang baru dibakar dalam ilustrasi', '一组新鲜出炉的 Yash Cookies 曲奇插图', 'புதிதாக சுடப்பட்ட Yash Cookies குக்கீஸ் தொகுப்பின் விளக்கப்படம்'),

    /* ---- About ---- */
    'about.eyebrow': L('Our story', 'Kisah kami', '我们的故事', 'எங்கள் கதை'),
    'about.title': L('A Little Cookie, A Lot of Love', 'Sedikit Kuki, Banyak Kasih Sayang', '小小曲奇，满满爱意', 'சிறிய குக்கீ, நிறைய அன்பு'),
    'about.p1': L(
      'Yash Cookies started with a simple belief: a cookie should taste like home. Every batch is mixed, shaped and baked by hand, so each cookie arrives soft in the centre, golden at the edges and full of flavour.',
      'Yash Cookies bermula dengan kepercayaan mudah: sebiji kuki harus terasa seperti di rumah. Setiap kelompok dicampur, dibentuk dan dibakar dengan tangan, supaya setiap kuki lembut di tengah, keemasan di tepi dan penuh perisa.',
      'Yash Cookies 源于一个简单的信念：曲奇应该有家的味道。每一批都由手工搅拌、塑形和烘烤，让每块曲奇中间松软、边缘金黄、风味十足。',
      'ஒரு குக்கீ வீட்டின் சுவையைத் தர வேண்டும் என்ற எளிய நம்பிக்கையுடன் Yash Cookies தொடங்கியது. ஒவ்வொரு தொகுப்பும் கையால் கலக்கப்பட்டு, வடிவமைக்கப்பட்டு, சுடப்படுகிறது; அதனால் ஒவ்வொரு குக்கீயும் நடுவில் மென்மையாகவும், ஓரங்களில் பொன்னிறமாகவும், சுவை நிறைந்ததாகவும் இருக்கும்.'),
    'about.p2': L(
      'We choose quality ingredients, bake in small batches for freshness, and pack every box with care. Your happiness is the final ingredient in everything we make.',
      'Kami memilih bahan berkualiti, membakar dalam kelompok kecil demi kesegaran, dan membungkus setiap kotak dengan teliti. Kebahagiaan anda ialah bahan terakhir dalam setiap yang kami hasilkan.',
      '我们精选优质食材，小批量烘焙以保持新鲜，并用心包装每一盒。您的快乐，是我们每款产品的最后一味食材。',
      'தரமான பொருட்களைத் தேர்ந்தெடுத்து, புத்துணர்ச்சிக்காக சிறு தொகுப்புகளில் சுட்டு, ஒவ்வொரு பெட்டியையும் அக்கறையுடன் பேக் செய்கிறோம். நாங்கள் செய்யும் அனைத்திலும் உங்கள் மகிழ்ச்சியே இறுதிப் பொருள்.'),
    'about.point1': L('Baked with passion', 'Dibakar dengan semangat', '用热情烘焙', 'ஆர்வத்துடன் சுடப்பட்டது'),
    'about.point2': L('Quality ingredients', 'Bahan berkualiti', '优质食材', 'தரமான பொருட்கள்'),
    'about.point3': L('Fresh, full flavour', 'Segar, penuh perisa', '新鲜浓郁的风味', 'புதிய, நிறைந்த சுவை'),
    'about.point4': L('Your satisfaction first', 'Kepuasan anda keutamaan kami', '顾客满意至上', 'உங்கள் திருப்தியே முதன்மை'),
    'about.imageAlt': L('Illustration of handmade Yash Cookies', 'Ilustrasi kuki buatan tangan Yash Cookies', 'Yash Cookies 手工曲奇插图', 'Yash Cookies கையால் செய்த குக்கீஸின் விளக்கப்படம்'),

    /* ---- Products section ---- */
    'products.eyebrow': L('Our collection', 'Koleksi kami', '我们的系列', 'எங்கள் தொகுப்பு'),
    'products.title': L('Our Signature Cookies', 'Kuki Istimewa Kami', '我们的招牌曲奇', 'எங்கள் சிறப்பு குக்கீஸ்'),
    'products.subtitle': L(
      'Handcrafted flavours, baked fresh. Pick your favourites and add them to your cart.',
      'Perisa buatan tangan, dibakar segar. Pilih kegemaran anda dan tambah ke troli.',
      '手工调制的口味，现烤现售。挑选您的最爱，加入购物车吧。',
      'கையால் செய்யப்பட்ட சுவைகள், புதிதாக சுடப்பட்டவை. உங்களுக்குப் பிடித்தவற்றைத் தேர்ந்து கார்ட்டில் சேருங்கள்.'),
    'products.filterLabel': L('Filter cookies by category', 'Tapis kuki mengikut kategori', '按类别筛选曲奇', 'வகையின்படி குக்கீஸை வடிகட்டு'),
    'products.sortLabel': L('Sort by', 'Isih mengikut', '排序方式', 'வரிசைப்படுத்து'),
    'products.count': L('Showing {count} of {total} cookies', 'Memaparkan {count} daripada {total} kuki', '显示 {total} 款中的 {count} 款曲奇', '{total} குக்கீஸில் {count} காட்டப்படுகிறது'),
    'products.empty': L('No cookies match this filter yet.', 'Tiada kuki yang sepadan dengan penapis ini lagi.', '暂时没有符合此筛选条件的曲奇。', 'இந்த வடிகட்டிக்கு பொருந்தும் குக்கீஸ் இன்னும் இல்லை.'),
    'filter.all': L('All Cookies', 'Semua Kuki', '全部曲奇', 'அனைத்து குக்கீஸ்'),
    'category.chocolate': L('Chocolate', 'Coklat', '巧克力', 'சாக்லேட்'),
    'category.classic': L('Classic', 'Klasik', '经典', 'கிளாசிக்'),
    'category.premium': L('Premium', 'Premium', '精选', 'பிரீமியம்'),
    'category.special': L('Special Flavours', 'Perisa Istimewa', '特色口味', 'சிறப்பு சுவைகள்'),
    'sort.popularity': L('Popularity', 'Kepopularan', '人气', 'பிரபலம்'),
    'sort.priceLow': L('Price: Low to High', 'Harga: Rendah ke Tinggi', '价格：从低到高', 'விலை: குறைவு முதல் அதிகம்'),
    'sort.priceHigh': L('Price: High to Low', 'Harga: Tinggi ke Rendah', '价格：从高到低', 'விலை: அதிகம் முதல் குறைவு'),

    /* ---- Product card / quick view ---- */
    'product.badge.bestseller': L('Bestseller', 'Terlaris', '热销', 'அதிகம் விற்பனை'),
    'product.badge.new': L('New', 'Baharu', '新品', 'புதியது'),
    'product.perBox': L('per box', 'sekotak', '每盒', 'ஒரு பெட்டி'),
    'product.add': L('Add to Cart', 'Tambah ke Troli', '加入购物车', 'கார்ட்டில் சேர்'),
    'product.quickView': L('Quick View', 'Pandangan Pantas', '快速查看', 'விரைவுப் பார்வை'),
    'product.qty': L('Quantity', 'Kuantiti', '数量', 'அளவு'),
    'product.qtyMinus': L('Decrease quantity', 'Kurangkan kuantiti', '减少数量', 'அளவைக் குறை'),
    'product.qtyPlus': L('Increase quantity', 'Tambah kuantiti', '增加数量', 'அளவை அதிகரி'),
    'product.about': L('About this cookie', 'Tentang kuki ini', '关于这款曲奇', 'இந்த குக்கீ பற்றி'),
    'product.allergen': L(
      'Contains wheat (gluten), eggs and dairy. May contain traces of nuts, peanuts and soy. Please contact us if you have allergies.',
      'Mengandungi gandum (gluten), telur dan susu. Mungkin mengandungi kesan kekacang, kacang tanah dan soya. Sila hubungi kami jika anda mempunyai alahan.',
      '含有小麦（麸质）、鸡蛋和乳制品。可能含有坚果、花生和大豆的微量成分。如有过敏，请联系我们。',
      'கோதுமை (குளூட்டன்), முட்டை, பால் ஆகியவை உள்ளன. கொட்டைகள், நிலக்கடலை, சோயா ஆகியவற்றின் தடயங்கள் இருக்கலாம். ஒவ்வாமை இருந்தால் எங்களைத் தொடர்பு கொள்ளுங்கள்.'),
    'modal.close': L('Close', 'Tutup', '关闭', 'மூடு'),

    /* ---- Why choose us ---- */
    'why.eyebrow': L('The Yash difference', 'Perbezaan Yash', 'Yash 的与众不同', 'Yash வித்தியாசம்'),
    'why.title': L('Why Choose Us', 'Kenapa Pilih Kami', '为何选择我们', 'ஏன் எங்களைத் தேர்வு செய்ய வேண்டும்'),
    'why.subtitle': L("Six reasons we think you'll love our cookies.", 'Enam sebab kami percaya anda akan suka kuki kami.', '我们相信您会爱上我们曲奇的六个理由。', 'எங்கள் குக்கீஸை நீங்கள் விரும்புவதற்கான ஆறு காரணங்கள்.'),
    'f1.title': L('Freshly Baked', 'Baru Dibakar', '新鲜现烤', 'புதிதாக சுடப்பட்டது'),
    'f1.text': L('Baked in small batches so every cookie reaches you fresh.', 'Dibakar dalam kelompok kecil supaya setiap kuki tiba dalam keadaan segar.', '小批量烘焙，确保每块曲奇都新鲜送到您手中。', 'சிறு தொகுப்புகளில் சுடப்படுவதால் ஒவ்வொரு குக்கீயும் புதிதாக உங்களை வந்தடையும்.'),
    'f2.title': L('Premium Ingredients', 'Bahan Premium', '优质食材', 'பிரீமியம் பொருட்கள்'),
    'f2.text': L('Real butter, quality chocolate and carefully chosen ingredients.', 'Mentega tulen, coklat berkualiti dan bahan yang dipilih dengan teliti.', '真正的黄油、优质巧克力和精心挑选的食材。', 'உண்மையான வெண்ணெய், தரமான சாக்லேட் மற்றும் கவனமாகத் தேர்ந்தெடுத்த பொருட்கள்.'),
    'f3.title': L('Delicious Flavours', 'Perisa Lazat', '美味口味', 'சுவையான சுவைகள்'),
    'f3.text': L('From classic favourites to creative flavours like matcha and red velvet.', 'Daripada kegemaran klasik hingga perisa kreatif seperti matcha dan red velvet.', '从经典口味到抹茶、红丝绒等创意口味，应有尽有。', 'கிளாசிக் விருப்பங்கள் முதல் மச்சா, ரெட் வெல்வெட் போன்ற புதுமையான சுவைகள் வரை.'),
    'f4.title': L('Made with Love', 'Dibuat dengan Kasih Sayang', '用爱制作', 'அன்புடன் செய்யப்பட்டது'),
    'f4.text': L('Every cookie is shaped by hand with care and a little joy.', 'Setiap kuki dibentuk dengan tangan, penuh perhatian dan sedikit keceriaan.', '每块曲奇都由手工用心塑形，带着一份小小的喜悦。', 'ஒவ்வொரு குக்கீயும் அக்கறையுடனும் சிறிது மகிழ்ச்சியுடனும் கையால் வடிவமைக்கப்படுகிறது.'),
    'f5.title': L('Quality You Can Trust', 'Kualiti yang Boleh Dipercayai', '值得信赖的品质', 'நம்பகமான தரம்'),
    'f5.text': L('Consistent recipes and careful checks, batch after batch.', 'Resipi yang konsisten dan pemeriksaan teliti, kelompok demi kelompok.', '配方稳定、层层把关，每一批都如一。', 'நிலையான செய்முறைகளும் கவனமான சோதனைகளும், ஒவ்வொரு தொகுப்பிலும்.'),
    'f6.title': L('Carefully Packed', 'Dibungkus dengan Teliti', '精心包装', 'கவனமாக பேக் செய்யப்பட்டது'),
    'f6.text': L('Sturdy, gift-ready boxes that keep your cookies safe and beautiful.', 'Kotak kukuh sedia hadiah yang memastikan kuki anda selamat dan cantik.', '坚固美观的礼品盒，让曲奇完好又漂亮。', 'உங்கள் குக்கீஸை பாதுகாப்பாகவும் அழகாகவும் வைக்கும் உறுதியான, பரிசுக்குத் தயாரான பெட்டிகள்.'),

    /* ---- Testimonials (the reviews themselves are in TESTIMONIALS below) ---- */
    'testi.eyebrow': L('Kind words', 'Kata-kata manis', '暖心评价', 'இனிய வார்த்தைகள்'),
    'testi.title': L('What Our Customers Say', 'Kata Pelanggan Kami', '顾客怎么说', 'எங்கள் வாடிக்கையாளர்கள் சொல்வது'),
    'testi.sampleNotice': L(
      'These are sample testimonials for design purposes only. Replace them with real customer reviews before launch.',
      'Ini ialah testimoni contoh untuk tujuan reka bentuk sahaja. Gantikan dengan ulasan pelanggan sebenar sebelum dilancarkan.',
      '以下为仅供设计展示的示例评价，上线前请替换为真实的顾客评价。',
      'இவை வடிவமைப்பு நோக்கத்திற்கான மாதிரி மதிப்புரைகள் மட்டுமே. வெளியிடுவதற்கு முன் உண்மையான வாடிக்கையாளர் மதிப்புரைகளால் மாற்றவும்.'),
    'testi.sample': L('Sample', 'Contoh', '示例', 'மாதிரி'),
    'testi.region': L('Customer reviews', 'Ulasan pelanggan', '顾客评价', 'வாடிக்கையாளர் மதிப்புரைகள்'),
    'testi.prev': L('Previous review', 'Ulasan sebelumnya', '上一条评价', 'முந்தைய மதிப்புரை'),
    'testi.next': L('Next review', 'Ulasan seterusnya', '下一条评价', 'அடுத்த மதிப்புரை'),
    'testi.goTo': L('Go to review {n}', 'Pergi ke ulasan {n}', '前往第 {n} 条评价', 'மதிப்புரை {n} க்குச் செல்'),
    'testi.rating': L('{n} out of 5 stars', '{n} daripada 5 bintang', '{n} 星（满分 5 星）', '5 நட்சத்திரங்களில் {n}'),

    /* ---- Special offer ---- */
    'offer.eyebrow': L('Special offer', 'Tawaran istimewa', '特别推荐', 'சிறப்புச் சலுகை'),
    'offer.title': L('Sweeten Your Day!', 'Manisi Hari Anda!', '让您的一天更甜蜜！', 'உங்கள் நாளை இனிமையாக்குங்கள்!'),
    'offer.text': L(
      'Discover your favourite cookies and enjoy a little happiness in every bite.',
      'Temui kuki kegemaran anda dan nikmati sedikit kebahagiaan dalam setiap gigitan.',
      '发现您最爱的曲奇，在每一口中享受小小的幸福。',
      'உங்களுக்குப் பிடித்த குக்கீஸைக் கண்டுபிடித்து ஒவ்வொரு கடியிலும் சிறிய மகிழ்ச்சியை அனுபவியுங்கள்.'),
    'offer.cta': L('Shop Now', 'Beli Sekarang', '立即选购', 'இப்போதே வாங்குங்கள்'),

    /* ---- Contact ---- */
    'contact.eyebrow': L('Get in touch', 'Hubungi kami', '联系我们', 'தொடர்பு கொள்ளுங்கள்'),
    'contact.title': L("Let's Talk Cookies", 'Mari Bicara Tentang Kuki', '聊聊曲奇吧', 'குக்கீஸ் பற்றிப் பேசுவோம்'),
    'contact.subtitle': L('Questions, custom orders or gifting ideas? Send us a message.', 'Soalan, tempahan khas atau idea hadiah? Hantarkan mesej kepada kami.', '有疑问、定制订单或送礼想法？请给我们留言。', 'கேள்விகள், தனிப்பயன் ஆர்டர்கள் அல்லது பரிசு யோசனைகள்? எங்களுக்கு செய்தி அனுப்புங்கள்.'),
    'info.email': L('Email', 'E-mel', '电子邮箱', 'மின்னஞ்சல்'),
    'info.phone': L('Phone', 'Telefon', '电话', 'தொலைபேசி'),
    'info.location': L('Location', 'Lokasi', '地址', 'இடம்'),
    'info.follow': L('Follow us', 'Ikuti kami', '关注我们', 'எங்களைப் பின்தொடருங்கள்'),
    'form.name': L('Full name', 'Nama penuh', '姓名', 'முழு பெயர்'),
    'form.email': L('Email address', 'Alamat e-mel', '电子邮箱', 'மின்னஞ்சல் முகவரி'),
    'form.phone': L('Phone number (optional)', 'Nombor telefon (pilihan)', '电话号码（选填）', 'தொலைபேசி எண் (விருப்பம்)'),
    'form.message': L('Message', 'Mesej', '留言', 'செய்தி'),
    'form.namePh': L('Your name', 'Nama anda', '您的姓名', 'உங்கள் பெயர்'),
    'form.emailPh': L('you@example.com', 'anda@contoh.com', 'you@example.com', 'you@example.com'),
    'form.phonePh': L('+60 12-345 6789', '+60 12-345 6789', '+60 12-345 6789', '+60 12-345 6789'),
    'form.messagePh': L("Tell us what you'd like to order or ask…", 'Beritahu kami apa yang anda ingin tempah atau tanya…', '告诉我们您想订购或咨询的内容……', 'நீங்கள் ஆர்டர் செய்ய அல்லது கேட்க விரும்புவதைச் சொல்லுங்கள்…'),
    'form.submit': L('Send Message', 'Hantar Mesej', '发送留言', 'செய்தியை அனுப்பு'),
    'form.err.nameRequired': L('Please enter your name.', 'Sila masukkan nama anda.', '请输入您的姓名。', 'உங்கள் பெயரை உள்ளிடவும்.'),
    'form.err.emailRequired': L('Please enter your email address.', 'Sila masukkan alamat e-mel anda.', '请输入您的电子邮箱。', 'உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்.'),
    'form.err.emailInvalid': L('Please enter a valid email address.', 'Sila masukkan alamat e-mel yang sah.', '请输入有效的电子邮箱。', 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.'),
    'form.err.phoneInvalid': L('Please enter a valid phone number.', 'Sila masukkan nombor telefon yang sah.', '请输入有效的电话号码。', 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்.'),
    'form.err.messageRequired': L('Please write a message.', 'Sila tulis mesej.', '请填写留言。', 'ஒரு செய்தியை எழுதவும்.'),
    'form.err.messageShort': L('Your message should be at least 10 characters.', 'Mesej anda mesti sekurang-kurangnya 10 aksara.', '留言至少需要 10 个字符。', 'உங்கள் செய்தி குறைந்தது 10 எழுத்துகள் இருக்க வேண்டும்.'),
    'form.err.summary': L('Please fix the highlighted fields and try again.', 'Sila betulkan medan yang diserlahkan dan cuba lagi.', '请修正标出的字段后重试。', 'குறிக்கப்பட்ட புலங்களைச் சரிசெய்து மீண்டும் முயற்சிக்கவும்.'),
    'form.success': L(
      'Thank you! Your message is ready. This website has no server connected yet, so please press the button below to send it from your email app.',
      'Terima kasih! Mesej anda sudah siap. Laman web ini belum disambungkan ke pelayan, jadi sila tekan butang di bawah untuk menghantarnya melalui aplikasi e-mel anda.',
      '谢谢！您的留言已准备好。本网站尚未连接服务器，请点击下方按钮，通过您的邮件应用发送。',
      'நன்றி! உங்கள் செய்தி தயாராக உள்ளது. இந்த இணையதளம் இன்னும் சேவையகத்துடன் இணைக்கப்படவில்லை; எனவே கீழுள்ள பொத்தானை அழுத்தி உங்கள் மின்னஞ்சல் செயலியிலிருந்து அனுப்பவும்.'),
    'form.openMail': L('Open in my email app', 'Buka dalam aplikasi e-mel saya', '在我的邮件应用中打开', 'என் மின்னஞ்சல் செயலியில் திற'),
    'form.mailSubject': L('Message from the Yash Cookies website', 'Mesej daripada laman web Yash Cookies', '来自 Yash Cookies 网站的留言', 'Yash Cookies இணையதளத்திலிருந்து செய்தி'),

    /* ---- Footer ---- */
    'footer.about': L('Premium handmade cookies, baked fresh with quality ingredients and a lot of love.', 'Kuki premium buatan tangan, dibakar segar dengan bahan berkualiti dan penuh kasih sayang.', '以优质食材和满满爱心现烤的手工优质曲奇。', 'தரமான பொருட்களுடனும் நிறைந்த அன்புடனும் புதிதாக சுடப்படும் பிரீமியம் கையால் செய்த குக்கீஸ்.'),
    'footer.links': L('Quick Links', 'Pautan Pantas', '快速链接', 'விரைவு இணைப்புகள்'),
    'footer.contact': L('Contact', 'Hubungi Kami', '联系方式', 'தொடர்பு'),
    'footer.social': L('Social media', 'Media sosial', '社交媒体', 'சமூக ஊடகங்கள்'),
    'footer.newsletter': L('Newsletter', 'Surat Berita', '订阅通讯', 'செய்திமடல்'),
    'footer.newsletterText': L('Be the first to hear about new flavours and seasonal treats.', 'Jadilah yang pertama tahu tentang perisa baharu dan hidangan bermusim.', '第一时间获知新口味和季节限定美味。', 'புதிய சுவைகள், பருவகால இனிப்புகள் பற்றி முதலில் அறிந்துகொள்ளுங்கள்.'),
    'footer.emailPh': L('Your email address', 'Alamat e-mel anda', '您的电子邮箱', 'உங்கள் மின்னஞ்சல் முகவரி'),
    'footer.subscribe': L('Subscribe', 'Langgan', '订阅', 'சந்தா'),
    'footer.subscribeOk': L(
      'Thanks! (Demo: your email is saved only in this browser for now.)',
      'Terima kasih! (Demo: e-mel anda hanya disimpan dalam pelayar ini buat masa ini.)',
      '谢谢！（演示：您的邮箱目前仅保存在此浏览器中。）',
      'நன்றி! (டெமோ: உங்கள் மின்னஞ்சல் இப்போதைக்கு இந்த உலாவியில் மட்டுமே சேமிக்கப்படும்.)'),
    'footer.copy': L('© {year} Yash Cookies. All rights reserved.', '© {year} Yash Cookies. Hak cipta terpelihara.', '© {year} Yash Cookies。保留所有权利。', '© {year} Yash Cookies. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'),
    'footer.privacy': L('Privacy Policy', 'Dasar Privasi', '隐私政策', 'தனியுரிமைக் கொள்கை'),
    'footer.terms': L('Terms & Conditions', 'Terma & Syarat', '条款与条件', 'விதிமுறைகள் & நிபந்தனைகள்'),
    'legal.privacy.body': L(
      'We only collect the information you choose to give us, such as your name, email address and message, and we use it solely to reply to you and to process your orders. We do not sell your personal data. You can ask us to delete your information at any time.',
      'Kami hanya mengumpul maklumat yang anda pilih untuk berikan, seperti nama, alamat e-mel dan mesej anda, dan menggunakannya semata-mata untuk membalas anda serta memproses tempahan anda. Kami tidak menjual data peribadi anda. Anda boleh meminta kami memadam maklumat anda pada bila-bila masa.',
      '我们仅收集您主动提供的信息，例如姓名、电子邮箱和留言，并且仅用于回复您和处理订单。我们不会出售您的个人数据。您可以随时要求我们删除您的信息。',
      'உங்கள் பெயர், மின்னஞ்சல் முகவரி, செய்தி போன்ற நீங்களாகவே வழங்கும் தகவல்களை மட்டுமே நாங்கள் சேகரிக்கிறோம்; அவற்றை உங்களுக்குப் பதிலளிக்கவும் ஆர்டர்களைச் செயல்படுத்தவும் மட்டுமே பயன்படுத்துகிறோம். உங்கள் தனிப்பட்ட தரவை நாங்கள் விற்பதில்லை. உங்கள் தகவலை நீக்கும்படி எப்போது வேண்டுமானாலும் கேட்கலாம்.'),
    'legal.terms.body': L(
      'Prices are shown in Malaysian Ringgit (RM) and may change without notice. Orders are confirmed only after payment and our confirmation. Because our cookies are made fresh, please contact us as soon as possible if there is a problem with your order.',
      'Harga dipaparkan dalam Ringgit Malaysia (RM) dan boleh berubah tanpa notis. Tempahan hanya disahkan selepas pembayaran dan pengesahan daripada kami. Memandangkan kuki kami dibuat segar, sila hubungi kami secepat mungkin jika terdapat masalah dengan tempahan anda.',
      '价格以马来西亚令吉（RM）显示，可能随时调整，恕不另行通知。订单需在付款并获得我们确认后才算成立。由于曲奇为新鲜现做，如订单有任何问题，请尽快联系我们。',
      'விலைகள் மலேசிய ரிங்கிட்டில் (RM) காட்டப்படுகின்றன; அறிவிப்பின்றி மாறக்கூடும். பணம் செலுத்தி எங்கள் உறுதிப்படுத்தலுக்குப் பிறகே ஆர்டர்கள் உறுதியாகும். எங்கள் குக்கீஸ் புதிதாகச் செய்யப்படுவதால், உங்கள் ஆர்டரில் சிக்கல் இருந்தால் விரைவில் எங்களைத் தொடர்பு கொள்ளவும்.'),
    'legal.note': L(
      'This is a simple placeholder text, not legal advice. Please replace it with your own policy before launch.',
      'Ini hanyalah teks ruang letak yang ringkas, bukan nasihat undang-undang. Sila gantikan dengan dasar anda sendiri sebelum dilancarkan.',
      '这只是简单的占位文本，不构成法律意见。上线前请替换为您自己的正式政策。',
      'இது ஒரு எளிய இடஒதுக்கீட்டு உரை மட்டுமே, சட்ட ஆலோசனை அல்ல. வெளியிடுவதற்கு முன் உங்கள் சொந்தக் கொள்கையால் மாற்றவும்.'),

    /* ---- Cart ---- */
    'cart.title': L('Your Cart', 'Troli Anda', '您的购物车', 'உங்கள் கார்ட்'),
    'cart.close': L('Close cart', 'Tutup troli', '关闭购物车', 'கார்ட்டை மூடு'),
    'cart.emptyTitle': L('Your cart is empty', 'Troli anda kosong', '购物车是空的', 'உங்கள் கார்ட் காலியாக உள்ளது'),
    'cart.emptyText': L('Add some freshly baked cookies to get started.', 'Tambah beberapa kuki yang baru dibakar untuk bermula.', '添加一些新鲜出炉的曲奇开始吧。', 'தொடங்க புதிதாக சுடப்பட்ட குக்கீஸைச் சேருங்கள்.'),
    'cart.continue': L('Continue Shopping', 'Teruskan Membeli-belah', '继续选购', 'ஷாப்பிங்கைத் தொடரவும்'),
    'cart.subtotal': L('Subtotal', 'Subjumlah', '小计', 'உப மொத்தம்'),
    'cart.total': L('Total', 'Jumlah', '合计', 'மொத்தம்'),
    'cart.checkout': L('Checkout', 'Pembayaran', '去结算', 'செக்அவுட்'),
    'cart.demoNote': L(
      'Checkout is a frontend demo until a payment gateway and order backend are connected.',
      'Pembayaran ialah demo bahagian hadapan sehingga gerbang pembayaran dan bahagian belakang tempahan disambungkan.',
      '在接入支付网关和订单后台之前，结算功能仅为前端演示。',
      'கட்டண நுழைவாயிலும் ஆர்டர் பின்தளமும் இணைக்கப்படும் வரை செக்அவுட் ஒரு முன்தள டெமோ மட்டுமே.'),
    'cart.currencyNote': L('All prices are in Malaysian Ringgit (RM).', 'Semua harga dalam Ringgit Malaysia (RM).', '所有价格均以马来西亚令吉（RM）计算。', 'அனைத்து விலைகளும் மலேசிய ரிங்கிட்டில் (RM).'),
    'cart.removeLabel': L('Remove {name} from cart', 'Buang {name} daripada troli', '从购物车中移除{name}', '{name} ஐ கார்ட்டிலிருந்து நீக்கு'),
    'cart.itemsOne': L('{count} item', '{count} item', '{count} 件商品', '{count} பொருள்'),
    'cart.itemsMany': L('{count} items', '{count} item', '{count} 件商品', '{count} பொருட்கள்'),

    /* ---- Checkout demo ---- */
    'checkout.title': L('Checkout (Demo)', 'Pembayaran (Demo)', '结算（演示）', 'செக்அவுட் (டெமோ)'),
    'checkout.body': L(
      'This is a frontend demonstration. No payment has been taken and no order has been placed.',
      'Ini ialah demonstrasi bahagian hadapan. Tiada bayaran diambil dan tiada tempahan dibuat.',
      '这只是前端演示。没有收取任何付款，也没有生成订单。',
      'இது ஒரு முன்தள செயல்விளக்கம் மட்டுமே. எந்தக் கட்டணமும் வசூலிக்கப்படவில்லை, எந்த ஆர்டரும் செய்யப்படவில்லை.'),
    'checkout.summary': L('Order summary', 'Ringkasan tempahan', '订单摘要', 'ஆர்டர் சுருக்கம்'),
    'checkout.next': L(
      'To take real orders, connect a payment gateway and an order backend.',
      'Untuk menerima tempahan sebenar, sambungkan gerbang pembayaran dan bahagian belakang tempahan.',
      '如需接收真实订单，请接入支付网关和订单后台。',
      'உண்மையான ஆர்டர்களைப் பெற, கட்டண நுழைவாயில் மற்றும் ஆர்டர் பின்தளத்தை இணைக்கவும்.'),
    'checkout.clear': L('Clear cart', 'Kosongkan troli', '清空购物车', 'கார்ட்டை காலி செய்'),
    'checkout.close': L('Close', 'Tutup', '关闭', 'மூடு'),

    /* ---- Pop-up notifications ---- */
    'toast.added': L('{qty} × {name} added to cart', '{qty} × {name} ditambah ke troli', '已将 {qty} × {name} 加入购物车', '{qty} × {name} கார்ட்டில் சேர்க்கப்பட்டது'),
    'toast.removed': L('{name} removed from cart', '{name} dibuang daripada troli', '已从购物车移除{name}', '{name} கார்ட்டிலிருந்து நீக்கப்பட்டது'),
    'toast.cleared': L('Cart cleared', 'Troli dikosongkan', '购物车已清空', 'கார்ட் காலி செய்யப்பட்டது'),
    'toast.viewCart': L('View cart', 'Lihat troli', '查看购物车', 'கார்ட்டைப் பார்'),
    'toast.language': L('Language changed to {language}', 'Bahasa ditukar kepada {language}', '语言已切换为 {language}', 'மொழி {language} ஆக மாற்றப்பட்டது')
  };

  /* ===================================================================
     PART A-4 — PRODUCTS  (edit / add cookies here)
     ---------------------------------------------------------------
     id ............ unique, lowercase, no spaces (e.g. 'lemon-crinkle')
     price ......... number in RM  (12.9  means  RM 12.90)
     categories .... any of: 'chocolate', 'classic', 'premium', 'special'
     badge ......... 'bestseller', 'new' or null
     popularity .... higher number = shown earlier when sorting by popularity
     image ......... '' = built-in illustration, or 'images/your-photo.jpg'
     name / description / details ... L(English, Malay, Chinese, Tamil)
     art ........... only used for the built-in illustration (you can ignore
                     it when you add a real photo; the "art" block is still required,
                     just copy one from another product)
     =================================================================== */
  const PRODUCTS = [
    {
      id: 'classic-choc-chip', price: 12.90, categories: ['classic', 'chocolate'], badge: 'bestseller', popularity: 98, image: 'images/chocolate_chip_cookie.jpg',
      name: L('Classic Chocolate Chip Cookies', 'Kuki Cip Coklat Klasik', '经典巧克力豆曲奇', 'கிளாசிக் சாக்லேட் சிப் குக்கீஸ்'),
      description: L('Golden, chewy cookies loaded with rich chocolate chips.', 'Kuki keemasan yang kenyal dan penuh cip coklat yang kaya.', '金黄软糯，满满的浓郁巧克力豆。', 'பொன்னிறமான, மெதுவான குக்கீஸ்; செறிவான சாக்லேட் சிப்ஸ் நிறைந்தவை.'),
      details: L('Our signature recipe: brown sugar caramel notes, soft centres and generous pockets of melted chocolate.', 'Resipi istimewa kami: nota karamel gula perang, bahagian tengah lembut dan lopak coklat cair yang murah hati.', '我们的招牌配方：红糖焦糖香、松软的中心，以及满满融化的巧克力。', 'எங்கள் சிறப்புச் செய்முறை: பிரவுன் சர்க்கரையின் கேரமல் சுவை, மென்மையான நடுப்பகுதி, உருகிய சாக்லேட் நிறைந்தது.'),
      art: { dough: '#D9A066', layers: ['chips'], chip: '#4A2C20', tint: '#F6E3C8' }
    },
    {
      id: 'double-chocolate', price: 15.90, categories: ['chocolate', 'premium'], badge: 'bestseller', popularity: 95, image: 'images/double_chocolate_chip.webp',
      name: L('Double Chocolate Cookies', 'Kuki Coklat Berganda', '双重巧克力曲奇', 'டபுள் சாக்லேட் குக்கீஸ்'),
      description: L('Deep cocoa dough studded with chocolate chunks.', 'Doh koko yang pekat bertatah ketulan coklat.', '浓郁可可面团，嵌满巧克力块。', 'அடர் கோகோ மாவில் சாக்லேட் துண்டுகள் பதிக்கப்பட்டவை.'),
      details: L('For serious chocolate lovers: fudgy, intense and rich from the first bite to the last.', 'Untuk peminat coklat tegar: lembut seperti fudge, pekat dan kaya dari gigitan pertama hingga terakhir.', '献给真正的巧克力爱好者：软糯浓郁，从第一口到最后一口都醇厚。', 'சாக்லேட் பிரியர்களுக்கு: ஃபட்ஜ் போன்ற மென்மையும் செறிவும், முதல் கடியிலிருந்து கடைசி வரை.'),
      art: { dough: '#5B3426', layers: ['chips', 'chips2'], chip: '#F2E0BF', chip2: '#2F1B13', tint: '#EBD3C2' }
    },
    {
      id: 'red-velvet', price: 18.90, categories: ['special', 'premium'], badge: null, popularity: 90, image: '',
      name: L('Red Velvet Cookies', 'Kuki Red Velvet', '红丝绒曲奇', 'ரெட் வெல்வெட் குக்கீஸ்'),
      description: L('Velvety crimson cookies with creamy white chocolate.', 'Kuki merah baldu yang lembut dengan coklat putih berkrim.', '绵柔绯红的曲奇，搭配奶香白巧克力。', 'க்ரீமியான வெள்ளை சாக்லேட்டுடன் வெல்வெட் போன்ற சிவப்பு குக்கீஸ்.'),
      details: L('A soft, cocoa-kissed cookie with a gentle tang and sweet white chocolate pieces.', 'Kuki lembut berhias koko dengan sedikit kemasaman dan kepingan coklat putih yang manis.', '松软带淡淡可可香，微微酸香，点缀香甜的白巧克力块。', 'மென்மையான, கோகோ மணமுள்ள குக்கீ; லேசான புளிப்பும் இனிப்பான வெள்ளை சாக்லேட் துண்டுகளும்.'),
      art: { dough: '#B03A48', layers: ['chips'], chip: '#FFF3DD', tint: '#F7DADA' }
    },
    {
      id: 'butter', price: 12.90, categories: ['classic'], badge: null, popularity: 80, image: '',
      name: L('Butter Cookies', 'Kuki Mentega', '奶油曲奇', 'பட்டர் குக்கீஸ்'),
      description: L('Melt-in-the-mouth shortbread-style cookies with real butter.', 'Kuki gaya shortbread yang cair di mulut dengan mentega tulen.', '入口即化的酥饼风曲奇，用真正的黄油制成。', 'உண்மையான வெண்ணெயால் செய்த, வாயில் கரையும் ஷார்ட்பிரெட் பாணி குக்கீஸ்.'),
      details: L('Delicate, crumbly and fragrant, a timeless favourite for tea time and gifting.', 'Halus, rapuh dan wangi, kegemaran sepanjang zaman untuk minum petang dan hadiah.', '细腻酥松、香气扑鼻，是下午茶和送礼的永恒之选。', 'மென்மையான, உதிரும், நறுமணமான; தேநீர் நேரத்திற்கும் பரிசளிக்கவும் என்றும் பிடித்த குக்கீ.'),
      art: { dough: '#E9C98C', layers: ['fork', 'sugar'], tint: '#FBEBC8' }
    },
    {
      id: 'oatmeal-raisin', price: 13.90, categories: ['classic'], badge: null, popularity: 70, image: '',
      name: L('Oatmeal Raisin Cookies', 'Kuki Oat Kismis', '燕麦葡萄干曲奇', 'ஓட்மீல் உலர்திராட்சை குக்கீஸ்'),
      description: L('Hearty oats and plump raisins with a touch of cinnamon.', 'Oat yang berkhasiat dan kismis montok dengan sedikit kayu manis.', '香浓燕麦与饱满葡萄干，带一丝肉桂香。', 'இலவங்கப்பட்டை மணத்துடன் ஓட்ஸ், குண்டான உலர்திராட்சை.'),
      details: L('Chewy, wholesome and naturally sweet from juicy raisins. Comfort in cookie form.', 'Kenyal, berkhasiat dan manis semula jadi daripada kismis yang berjus. Keselesaan dalam bentuk kuki.', '软韧健康，葡萄干带来天然甜味，是曲奇形态的温暖慰藉。', 'மெதுவான, சத்தான, சாறு நிறைந்த உலர்திராட்சையால் இயற்கை இனிப்பு. குக்கீ வடிவில் ஆறுதல்.'),
      art: { dough: '#C99A5E', layers: ['oats', 'raisins'], raisin: '#5B2A3E', tint: '#F1E0C2' }
    },
    {
      id: 'peanut-butter', price: 15.90, categories: ['classic', 'special'], badge: null, popularity: 78, image: '',
      name: L('Peanut Butter Cookies', 'Kuki Mentega Kacang', '花生酱曲奇', 'பீனட் பட்டர் குக்கீஸ்'),
      description: L('Rich, nutty and tender with a classic fork-pressed top.', 'Kaya, beraroma kacang dan lembut dengan permukaan klasik bercorak garpu.', '香浓花生味、口感松软，经典叉纹表面。', 'செறிவான, நிலக்கடலை சுவையுடன் மென்மையானது; கிளாசிக் ஃபோர்க் கோடுகளுடன்.'),
      details: L('Made for peanut lovers: creamy, salty-sweet and irresistibly soft. Contains peanuts.', 'Dibuat untuk pencinta kacang tanah: berkrim, masin-manis dan lembut yang sukar ditolak. Mengandungi kacang tanah.', '为花生爱好者而做：绵滑、咸甜交织、柔软得让人无法抗拒。含花生。', 'நிலக்கடலைப் பிரியர்களுக்கு: க்ரீமியான, உப்பு-இனிப்பு சுவை, தவிர்க்க முடியாத மென்மை. நிலக்கடலை உள்ளது.'),
      art: { dough: '#D39A52', layers: ['fork', 'peanuts'], peanut: '#E8BC7E', tint: '#F3DFC0' }
    },
    {
      id: 'almond-crunch', price: 22.90, categories: ['premium'], badge: 'new', popularity: 85, image: '',
      name: L('Almond Crunch Cookies', 'Kuki Badam Rangup', '杏仁脆曲奇', 'பாதாம் க்ரஞ்ச் குக்கீஸ்'),
      description: L('Buttery cookies topped with toasted almond slices.', 'Kuki berlemak mentega bertabur hirisan badam panggang.', '奶香曲奇，铺满烤杏仁片。', 'வறுத்த பாதாம் துண்டுகள் தூவிய வெண்ணெய் குக்கீஸ்.'),
      details: L('Crisp, nutty and aromatic, a premium bake with a satisfying crunch. Contains almonds.', 'Rangup, beraroma kacang dan wangi, bakeri premium dengan kerangupan yang memuaskan. Mengandungi badam.', '酥脆、坚果香浓，口感满足的精选烘焙。含杏仁。', 'மொறுமொறுப்பான, நட்ஸ் மணமுள்ள பிரீமியம் பேக்; திருப்தியான க்ரஞ்ச். பாதாம் உள்ளது.'),
      art: { dough: '#D8A66A', layers: ['almonds'], almond: '#F5E0B8', tint: '#F4E6CC' }
    },
    {
      id: 'matcha', price: 22.90, categories: ['special', 'premium'], badge: 'new', popularity: 88, image: '',
      name: L('Matcha Cookies', 'Kuki Matcha', '抹茶曲奇', 'மச்சா குக்கீஸ்'),
      description: L('Earthy Japanese-style green tea with sweet white chocolate.', 'Teh hijau gaya Jepun yang harum dengan coklat putih yang manis.', '日式绿茶的清香，搭配香甜白巧克力。', 'இனிப்பான வெள்ளை சாக்லேட்டுடன் ஜப்பானிய பாணி கிரீன் டீ சுவை.'),
      details: L('A modern favourite: gently bitter matcha balanced with creamy white chocolate.', 'Kegemaran moden: matcha yang sedikit pahit diimbangi coklat putih berkrim.', '现代人气之选：微苦的抹茶与奶香白巧克力相得益彰。', 'நவீன விருப்பம்: லேசான கசப்புள்ள மச்சா, க்ரீமியான வெள்ளை சாக்லேட்டுடன் சமநிலை.'),
      art: { dough: '#9CB36E', layers: ['flecks', 'chips'], chip: '#FFF4DC', fleck: '#6E8B45', tint: '#E4EBCB' }
    }
  ];

  /* Filter buttons. Each id (except 'all') needs a UI_TEXT key  category.<id>  */
  const CATEGORIES = ['all', 'chocolate', 'classic', 'premium', 'special'];

  /* ===================================================================
     PART A-5 — TESTIMONIALS  (SAMPLES — replace with real reviews!)
     =================================================================== */
  const TESTIMONIALS = [
    { id: 't1', name: 'Aisha R.', rating: 5,
      text: L('Soft in the middle and crisp at the edges — the chocolate chip cookies disappeared in one evening!', 'Lembut di tengah dan rangup di tepi — kuki cip coklatnya habis dalam satu malam!', '中间松软、边缘酥脆——巧克力豆曲奇一个晚上就被吃光了！', 'நடுவில் மென்மையாகவும் ஓரங்களில் மொறுமொறுப்பாகவும் — சாக்லேட் சிப் குக்கீஸ் ஒரே மாலையில் காலியாகிவிட்டன!') },
    { id: 't2', name: 'Daniel T.', rating: 5,
      text: L('I ordered a box as a gift and the packaging was beautiful. The matcha cookies were a lovely surprise.', 'Saya tempah sekotak sebagai hadiah dan pembungkusannya cantik. Kuki matcha satu kejutan yang menyenangkan.', '我订了一盒当礼物，包装非常漂亮。抹茶曲奇真是个惊喜。', 'பரிசாக ஒரு பெட்டி ஆர்டர் செய்தேன், பேக்கிங் அழகாக இருந்தது. மச்சா குக்கீஸ் இனிய ஆச்சரியம்.') },
    { id: 't3', name: 'Mei Ling C.', rating: 5,
      text: L('Rich, buttery and not too sweet. The double chocolate cookies are my new favourite.', 'Kaya, berlemak dan tidak terlalu manis. Kuki coklat berganda ialah kegemaran baharu saya.', '浓郁、奶香十足又不过甜。双重巧克力曲奇成了我的新宠。', 'செறிவான, வெண்ணெய் மணம், அதிக இனிப்பில்லை. டபுள் சாக்லேட் குக்கீஸ் என் புதிய விருப்பம்.') },
    { id: 't4', name: 'Priya S.', rating: 4,
      text: L('Perfect with evening tea. The butter cookies melt in your mouth and taste homemade.', 'Sesuai dinikmati bersama teh petang. Kuki mentega cair di mulut dan terasa seperti buatan rumah.', '配傍晚的茶刚刚好。奶油曲奇入口即化，有家的味道。', 'மாலை தேநீருடன் சரியான இணை. வெண்ணெய் குக்கீஸ் வாயில் கரையும், வீட்டில் செய்தது போல் சுவை.') },
    { id: 't5', name: 'Hafiz A.', rating: 5,
      text: L("The almond crunch cookies have a wonderful texture. I'll definitely order again for the next family gathering.", 'Kuki badam rangup mempunyai tekstur yang menakjubkan. Saya pasti akan tempah lagi untuk perjumpaan keluarga akan datang.', '杏仁脆曲奇口感绝佳。下次家庭聚会我一定会再订。', 'பாதாம் க்ரஞ்ச் குக்கீஸின் அமைப்பு அருமை. அடுத்த குடும்பக் கூடலுக்கு கண்டிப்பாக மீண்டும் ஆர்டர் செய்வேன்.') }
  ];

  /* ===================================================================
     PART B — THE ENGINE  (no need to edit below this line)
     =================================================================== */

  /* ---------- 6. TRANSLATION ENGINE ---------- */
  const MAX_QTY = 99;
  const STORAGE = { lang: 'yashcookies.lang.v1', cart: 'yashcookies.cart.v1', newsletter: 'yashcookies.newsletter.v1' };
  const warned = new Set();

  function warnOnce(message) {
    if (warned.has(message)) return;
    warned.add(message);
    console.warn('[Yash Cookies] ' + message);
  }
  const isBlank = (v) => v === undefined || v === null || String(v).trim() === '';

  /* Picks the right language from a multilingual row, with English fallback. */
  function localize(field, language, label) {
    language = language || state.lang;
    if (field === undefined || field === null) return '';
    if (typeof field === 'string') return field;
    let text = field[language];
    if (isBlank(text)) {
      if (language !== DEFAULT_LANGUAGE) warnOnce('Missing "' + language + '" translation for ' + (label || 'a text') + ' — showing English instead.');
      text = field[DEFAULT_LANGUAGE];
    }
    return isBlank(text) ? '' : String(text);
  }

  function interpolate(text, params) {
    return text.replace(/\{(\w+)\}/g, (match, key) => (params[key] === undefined || params[key] === null ? '' : String(params[key])));
  }

  /* translate('nav.home')  ->  "Home" / "Utama" / "首页" / "முகப்பு"  (never returns undefined) */
  function translate(key, language, params) {
    const row = UI_TEXT[key];
    if (!row) { warnOnce('Unknown translation key "' + key + '" — add it to UI_TEXT.'); return ''; }
    const text = localize(row, language || state.lang, 'key "' + key + '"');
    return interpolate(text, Object.assign({ year: new Date().getFullYear() }, params || {}));
  }

  const esc = (value) => String(value === undefined || value === null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const tx = (key, params) => esc(translate(key, state.lang, params));   // translate + HTML-escape

  /* Developer check: lists any missing translations in the browser console (F12). */
  function auditTranslations() {
    const codes = LANGUAGES.map((l) => l.code);
    const missing = [];
    Object.keys(UI_TEXT).forEach((key) => codes.forEach((c) => { if (isBlank(UI_TEXT[key][c])) missing.push('UI_TEXT "' + key + '" → ' + c); }));
    PRODUCTS.forEach((p) => ['name', 'description', 'details'].forEach((f) => codes.forEach((c) => {
      if (!p[f] || isBlank(p[f][c])) missing.push('PRODUCTS "' + p.id + '".' + f + ' → ' + c);
    })));
    TESTIMONIALS.forEach((t) => codes.forEach((c) => { if (isBlank(t.text[c])) missing.push('TESTIMONIALS "' + t.id + '" → ' + c); }));
    CATEGORIES.filter((c) => c !== 'all').forEach((c) => { if (!UI_TEXT['category.' + c]) missing.push('Missing UI_TEXT key "category.' + c + '"'); });
    document.querySelectorAll('[data-i18n],[data-i18n-placeholder],[data-i18n-aria-label],[data-i18n-alt]').forEach((el) => {
      ['i18n', 'i18nPlaceholder', 'i18nAriaLabel', 'i18nAlt'].forEach((d) => { if (el.dataset[d] && !UI_TEXT[el.dataset[d]]) missing.push('index.html uses unknown key "' + el.dataset[d] + '"'); });
    });
    if (missing.length) console.warn('[Yash Cookies] Translation check — English will be used where text is missing:\n• ' + missing.join('\n• '));
  }

  /* ---------- 7. COOKIE ILLUSTRATIONS (used until you add real photos) ---------- */
  function seededRandom(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  function hashString(str) { let h = 7; for (let i = 0; i < str.length; i++) h = (Math.imul(h, 31) + str.charCodeAt(i)) >>> 0; return h; }
  function mixColor(hex, target, amount) {
    const parse = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const a = parse(hex), b = parse(target);
    return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, '0')).join('');
  }
  const lighten = (hex, amt) => mixColor(hex, '#ffffff', amt);
  const darken = (hex, amt) => mixColor(hex, '#000000', amt);

  function blobPath(cx, cy, r, wobble, rand, points) {
    const pts = [];
    for (let i = 0; i < points; i++) {
      const a = (i / points) * Math.PI * 2, rr = r * (1 + (rand() - 0.5) * wobble);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const f = (n) => n.toFixed(1);
    const start = mid(pts[points - 1], pts[0]);
    let d = 'M' + f(start[0]) + ' ' + f(start[1]);
    for (let i = 0; i < points; i++) {
      const p = pts[i], m = mid(p, pts[(i + 1) % points]);
      d += ' Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f(m[0]) + ' ' + f(m[1]);
    }
    return d + 'Z';
  }
  function scatter(rand, count, maxR, minDist, C, M) {
    const pts = []; let tries = 0;
    while (pts.length < count && tries < count * 60) {
      tries++;
      const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * maxR, x = C + Math.cos(a) * r, y = M + Math.sin(a) * r;
      if (pts.every((p) => Math.hypot(p[0] - x, p[1] - y) >= minDist)) pts.push([x, y]);
    }
    return pts;
  }

  const COOKIE_LAYERS = {
    chips: (art, rand, C, M, R) => scatter(rand, 12, R * 0.72, 34, C, M).map(([x, y]) => {
      const s = 11 + rand() * 7;
      return '<path d="' + blobPath(x, y, s, 0.5, rand, 7) + '" fill="' + art.chip + '"/><ellipse cx="' + (x - s * 0.25) + '" cy="' + (y - s * 0.3) + '" rx="' + s * 0.3 + '" ry="' + s * 0.18 + '" fill="#fff" opacity=".25"/>';
    }).join(''),
    chips2: (art, rand, C, M, R) => scatter(rand, 8, R * 0.7, 30, C, M).map(([x, y]) => {
      const s = 9 + rand() * 6;
      return '<path d="' + blobPath(x, y, s, 0.5, rand, 7) + '" fill="' + art.chip2 + '"/>';
    }).join(''),
    oats: (art, rand, C, M, R) => scatter(rand, 30, R * 0.78, 20, C, M).map(([x, y]) =>
      '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="8" ry="3.4" transform="rotate(' + Math.round(rand() * 180) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="#EBD7A4" opacity=".85"/>').join(''),
    raisins: (art, rand, C, M, R) => scatter(rand, 8, R * 0.7, 36, C, M).map(([x, y]) =>
      '<path d="' + blobPath(x, y, 10 + rand() * 4, 0.5, rand, 7) + '" fill="' + art.raisin + '"/>').join(''),
    fork: (art, rand, C, M, R) => {
      let s = ''; const lim = R * 0.74, col = darken(art.dough, 0.3);
      [45, -45].forEach((rot) => {
        for (let i = -3; i <= 3; i++) {
          const off = i * 26, h = Math.sqrt(Math.max(0, lim * lim - off * off));
          s += '<line x1="' + (C + off) + '" y1="' + (M - h) + '" x2="' + (C + off) + '" y2="' + (M + h) + '" transform="rotate(' + rot + ' ' + C + ' ' + M + ')" stroke="' + col + '" stroke-opacity=".32" stroke-width="6" stroke-linecap="round"/>';
        }
      });
      return s;
    },
    almonds: (art, rand, C, M, R) => scatter(rand, 9, R * 0.66, 42, C, M).map(([x, y]) => {
      const sc = 0.85 + rand() * 0.45;
      return '<path d="M0 -20C15 -8 15 12 0 22C-15 12 -15 -8 0 -20Z" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + Math.round(rand() * 360) + ') scale(' + sc.toFixed(2) + ')" fill="' + art.almond + '" stroke="' + darken(art.almond, 0.25) + '" stroke-opacity=".5" stroke-width="2"/>';
    }).join(''),
    sugar: (art, rand, C, M, R) => scatter(rand, 40, R * 0.8, 14, C, M).map(([x, y]) =>
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (1.8 + rand() * 1.8).toFixed(1) + '" fill="#fff" opacity=".8"/>').join(''),
    flecks: (art, rand, C, M, R) => scatter(rand, 34, R * 0.8, 14, C, M).map(([x, y]) =>
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (2 + rand() * 2.5).toFixed(1) + '" fill="' + art.fleck + '" opacity=".75"/>').join(''),
    peanuts: (art, rand, C, M, R) => scatter(rand, 8, R * 0.66, 38, C, M).map(([x, y]) =>
      '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="13" ry="8" transform="rotate(' + Math.round(rand() * 180) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + art.peanut + '" stroke="' + darken(art.peanut, 0.3) + '" stroke-opacity=".5" stroke-width="2"/>').join('')
  };

  /* One cookie drawn at (cx, cy) with the given radius and rotation. */
  function cookieGroup(art, seed, uid, cx, cy, radius, rotate) {
    const rand = seededRandom(seed), C = 200, M = 190, R = 140;
    const body = blobPath(C, M, R, 0.07, rand, 18);
    const edge = darken(art.dough, 0.25);
    const layers = art.layers.map((name) => (COOKIE_LAYERS[name] ? COOKIE_LAYERS[name](art, rand, C, M, R) : '')).join('');
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + (rotate || 0) + ') scale(' + (radius / R).toFixed(3) + ') translate(' + -C + ' ' + -M + ')">' +
      '<defs><radialGradient id="g' + uid + '" cx=".35" cy=".3" r=".95"><stop offset="0" stop-color="' + lighten(art.dough, 0.3) + '"/><stop offset=".55" stop-color="' + art.dough + '"/><stop offset="1" stop-color="' + edge + '"/></radialGradient></defs>' +
      '<path d="' + body + '" fill="url(#g' + uid + ')"/>' +
      '<path d="' + body + '" fill="none" stroke="' + edge + '" stroke-opacity=".45" stroke-width="3"/>' +
      layers +
      '<path d="M' + (C - R * 0.62) + ' ' + (M - R * 0.45) + ' Q' + (C - R * 0.2) + ' ' + (M - R * 0.85) + ' ' + (C + R * 0.25) + ' ' + (M - R * 0.75) + '" stroke="#fff" stroke-opacity=".28" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '</g>';
  }
  const svgWrap = (w, h, inner) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' + inner + '</svg>';
  const toDataUri = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

  /* Groups of cookies used for the big pictures. */
  const SCENES = {
    hero: { w: 600, h: 560, crumbs: [[60, 300, 5], [545, 290, 6], [250, 520, 4], [470, 520, 5], [300, 40, 4]], items: [
      { id: 'double-chocolate', cx: 165, cy: 200, r: 105, rot: -12 }, { id: 'red-velvet', cx: 440, cy: 185, r: 100, rot: 12 },
      { id: 'matcha', cx: 88, cy: 410, r: 78, rot: -18 }, { id: 'butter', cx: 512, cy: 410, r: 80, rot: 20 },
      { id: 'classic-choc-chip', cx: 300, cy: 335, r: 150, rot: 6 }] },
    about: { w: 560, h: 480, crumbs: [[40, 140, 5], [520, 330, 5], [300, 450, 4]], items: [
      { id: 'oatmeal-raisin', cx: 200, cy: 270, r: 150, rot: -8 }, { id: 'almond-crunch', cx: 392, cy: 190, r: 112, rot: 14 },
      { id: 'matcha', cx: 408, cy: 370, r: 88, rot: -10 }] },
    offer: { w: 520, h: 440, crumbs: [[40, 360, 5], [480, 90, 5]], items: [
      { id: 'peanut-butter', cx: 150, cy: 250, r: 115, rot: -10 }, { id: 'red-velvet', cx: 335, cy: 190, r: 125, rot: 10 },
      { id: 'classic-choc-chip', cx: 385, cy: 335, r: 95, rot: -6 }] }
  };

  function buildScene(name) {
    const s = SCENES[name]; if (!s) return '';
    let inner = s.crumbs.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#B8753A" opacity=".55"/>').join('');
    s.items.forEach((it, i) => {
      const p = findProduct(it.id); if (!p) return;
      inner += '<ellipse cx="' + it.cx + '" cy="' + (it.cy + it.r * 0.86) + '" rx="' + it.r * 0.92 + '" ry="' + it.r * 0.14 + '" fill="#4A2C20" opacity=".16"/>' +
        cookieGroup(p.art, hashString(it.id) + i, name + i, it.cx, it.cy, it.r, it.rot);
    });
    return svgWrap(s.w, s.h, inner);
  }
  function buildSingleCookie(id) {
    const p = findProduct(id); if (!p) return '';
    return svgWrap(400, 400, '<ellipse cx="200" cy="336" rx="130" ry="20" fill="#4A2C20" opacity=".16"/>' + cookieGroup(p.art, hashString(id), 'c' + hashString(id), 200, 190, 140, 0));
  }
  const artCache = {};
  /* spec is  "scene:hero"  or  "cookie:matcha"  */
  function artUri(spec) {
    if (!artCache[spec]) { const parts = spec.split(':'); artCache[spec] = toDataUri(parts[0] === 'scene' ? buildScene(parts[1]) : buildSingleCookie(parts[1])); }
    return artCache[spec];
  }
  function artSource(spec) {
    const parts = spec.split(':');
    if (parts[0] === 'scene' && IMAGES[parts[1]]) return IMAGES[parts[1]];
    if (parts[0] === 'cookie') { const p = findProduct(parts[1]); if (p && p.image) return p.image; }
    return artUri(spec);
  }
  const productImage = (p) => p.image || artUri('cookie:' + p.id);

  /* ---------- 8. STATE, STORAGE AND HELPERS ---------- */
  const state = {
    lang: DEFAULT_LANGUAGE,
    filter: 'all',
    sort: 'popularity',
    cart: [],            // [{ id, qty }]  prices always come from PRODUCTS
    cardQty: {},         // quantity chosen on each product card
    modal: null,         // { type: 'quick'|'legal'|'checkout', ... }
    lastMessage: null    // last valid contact form, used for the email button
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const prefersReducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clampQty = (n) => Math.min(MAX_QTY, Math.max(1, parseInt(n, 10) || 1));

  const store = {
    get(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* private mode: ignore */ } }
  };

  const moneyFormat = new Intl.NumberFormat(SITE.currency.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const formatPrice = (amount) => SITE.currency.symbol + '\u00A0' + moneyFormat.format(amount);   // "RM 12.90"
  const cents = (price) => Math.round(price * 100);

  /* ---------- 9. RENDERING ---------- */
  const el = {};   // cached elements (filled in init)

  /* 9a. Static text in index.html */
  function translateStaticDom() {
    $$('[data-i18n]').forEach((node) => { node.textContent = translate(node.dataset.i18n); });
    const attrs = { 'data-i18n-placeholder': 'placeholder', 'data-i18n-aria-label': 'aria-label', 'data-i18n-alt': 'alt', 'data-i18n-title': 'title' };
    Object.keys(attrs).forEach((dataAttr) => {
      $$('[' + dataAttr + ']').forEach((node) => node.setAttribute(attrs[dataAttr], translate(node.getAttribute(dataAttr))));
    });
  }

  function updateMetaTags() {
    document.title = translate('meta.title');
    const setMeta = (selector, value) => { const m = $(selector); if (m) m.setAttribute('content', value); };
    setMeta('meta[name="description"]', translate('meta.description'));
    setMeta('meta[property="og:title"]', translate('meta.title'));
    setMeta('meta[property="og:description"]', translate('meta.description'));
  }

  /* 9b. Language menu */
  function renderLanguageMenu() {
    const current = LANGUAGES.find((l) => l.code === state.lang) || LANGUAGES[0];
    el.langCurrent.textContent = current.short;
    el.langList.innerHTML = LANGUAGES.map((l) =>
      '<li role="none"><button type="button" role="menuitemradio" aria-checked="' + (l.code === state.lang) + '" data-action="set-lang" data-lang="' + l.code + '" lang="' + l.htmlLang + '">' +
      '<span>' + esc(l.name) + '</span><svg class="icon icon--sm" aria-hidden="true"><use href="#i-check"/></svg></button></li>').join('');
  }
  function openLangMenu() { el.langMenu.classList.add('is-open'); el.langBtn.setAttribute('aria-expanded', 'true'); }
  function closeLangMenu(returnFocus) {
    if (!el.langMenu.classList.contains('is-open')) return;
    el.langMenu.classList.remove('is-open'); el.langBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) el.langBtn.focus();
  }

  /* 9c. Filters, sorting, product cards */
  function renderFilters() {
    el.filterBar.innerHTML = CATEGORIES.map((c) => {
      const label = c === 'all' ? tx('filter.all') : tx('category.' + c);
      return '<button type="button" class="filter-btn" data-action="filter" data-filter="' + c + '" aria-pressed="' + (state.filter === c) + '">' + label + '</button>';
    }).join('');
  }
  function updateFilterState() {
    $$('.filter-btn', el.filterBar).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === state.filter)));
  }

  function getVisibleProducts() {
    const list = PRODUCTS.map((p, index) => ({ p, index })).filter(({ p }) => state.filter === 'all' || p.categories.indexOf(state.filter) !== -1);
    const sorters = {
      popularity: (a, b) => b.p.popularity - a.p.popularity,
      priceLow: (a, b) => cents(a.p.price) - cents(b.p.price),
      priceHigh: (a, b) => cents(b.p.price) - cents(a.p.price)
    };
    const sorter = sorters[state.sort] || sorters.popularity;
    return list.sort((a, b) => sorter(a, b) || a.index - b.index).map(({ p }) => p);
  }

  const qtyStepperHTML = (p, name) =>
    '<div class="qty" role="group" aria-label="' + tx('product.qty') + '">' +
    '<button type="button" class="qty__btn" data-action="card-dec" data-id="' + p.id + '" aria-label="' + esc(translate('product.qtyMinus') + ': ' + name) + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-minus"/></svg></button>' +
    '<input class="qty__input" type="number" inputmode="numeric" min="1" max="' + MAX_QTY + '" value="' + (state.cardQty[p.id] || 1) + '" data-card-qty="' + p.id + '" aria-label="' + esc(translate('product.qty') + ': ' + name) + '">' +
    '<button type="button" class="qty__btn" data-action="card-inc" data-id="' + p.id + '" aria-label="' + esc(translate('product.qtyPlus') + ': ' + name) + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-plus"/></svg></button></div>';

  const chipsHTML = (p) => '<div class="chips">' + p.categories.map((c) => '<span class="chip">' + tx('category.' + c) + '</span>').join('') + '</div>';

  function productCardHTML(p, index, mode) {
    const name = localize(p.name, state.lang, 'product "' + p.id + '" name');
    const desc = localize(p.description, state.lang, 'product "' + p.id + '" description');
    const motion = mode === 'first' ? 'reveal' : mode === 'enter' ? 'card-enter' : '';
    const badge = p.badge ? '<span class="badge badge--' + esc(p.badge) + '">' + tx('product.badge.' + p.badge) + '</span>' : '';
    return '<article class="product-card ' + motion + '" style="--i:' + index + '" data-id="' + p.id + '">' +
      '<div class="product-media" style="--tint:' + esc(p.art.tint) + '" data-action="quick-view" data-id="' + p.id + '">' + badge +
      '<img src="' + esc(productImage(p)) + '" alt="' + esc(name) + '" width="400" height="400" loading="lazy" decoding="async" data-product-img="' + p.id + '"></div>' +
      '<div class="product-body">' + chipsHTML(p) +
      '<h3 class="product-name">' + esc(name) + '</h3>' +
      '<p class="product-desc">' + esc(desc) + '</p>' +
      '<div class="product-buy"><p class="price"><span class="price__value">' + formatPrice(p.price) + '</span><span class="price__unit">' + tx('product.perBox') + '</span></p>' + qtyStepperHTML(p, name) + '</div>' +
      '<div class="product-actions">' +
      '<button type="button" class="btn btn--primary btn--block" data-action="add" data-id="' + p.id + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-bag"/></svg><span>' + tx('product.add') + '</span><span class="sr-only"> — ' + esc(name) + '</span></button>' +
      '<button type="button" class="btn btn--ghost" data-action="quick-view" data-id="' + p.id + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-eye"/></svg><span>' + tx('product.quickView') + '</span><span class="sr-only"> — ' + esc(name) + '</span></button>' +
      '</div></div></article>';
  }

  /* mode: 'first' = scroll-reveal, 'enter' = quick fade-in (filter/sort), 'silent' = no animation (language change) */
  function renderProducts(mode) {
    const list = getVisibleProducts();
    el.productGrid.innerHTML = list.length
      ? list.map((p, i) => productCardHTML(p, i, mode)).join('')
      : '<p class="empty">' + tx('products.empty') + '</p>';
    el.resultCount.textContent = translate('products.count', state.lang, { count: list.length, total: PRODUCTS.length });
    if (mode === 'first') observeReveals(el.productGrid);
  }

  /* 9d. Testimonials carousel */
  function renderTestimonials() {
    const previousScroll = el.testiTrack.scrollLeft;
    el.testiTrack.innerHTML = TESTIMONIALS.map((t) => {
      let stars = '';
      for (let i = 1; i <= 5; i++) stars += '<svg class="icon ' + (i <= t.rating ? '' : 'star--off') + '" aria-hidden="true"><use href="#i-star"/></svg>';
      return '<figure class="testi-card">' +
        '<div class="stars" role="img" aria-label="' + tx('testi.rating', { n: t.rating }) + '">' + stars + '</div>' +
        '<blockquote><p>“' + esc(localize(t.text, state.lang, 'testimonial "' + t.id + '"')) + '”</p></blockquote>' +
        '<figcaption class="testi-person"><span class="avatar" aria-hidden="true">' + esc(t.name.charAt(0)) + '</span>' +
        '<div><strong>' + esc(t.name) + '</strong><span class="sample-tag">' + tx('testi.sample') + '</span></div></figcaption></figure>';
    }).join('');
    el.testiTrack.scrollLeft = previousScroll;
    el.testiPrev.setAttribute('aria-label', translate('testi.prev'));
    el.testiNext.setAttribute('aria-label', translate('testi.next'));
    updateCarouselUI();
  }
  function carouselMetrics() {
    const card = $('.testi-card', el.testiTrack);
    if (!card) return { step: 1, pages: 1 };
    const gap = parseFloat(getComputedStyle(el.testiTrack).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const visible = Math.max(1, Math.round((el.testiTrack.clientWidth + gap) / step));
    return { step: step, pages: Math.max(1, TESTIMONIALS.length - visible + 1) };
  }
  function updateCarouselUI() {
    const m = carouselMetrics();
    const index = Math.min(m.pages - 1, Math.max(0, Math.round(el.testiTrack.scrollLeft / m.step)));
    if (el.testiDots.children.length !== m.pages) {
      let dots = '';
      for (let i = 0; i < m.pages; i++) dots += '<button type="button" class="dot" data-action="testi-go" data-index="' + i + '"></button>';
      el.testiDots.innerHTML = dots;
    }
    $$('.dot', el.testiDots).forEach((d, i) => {
      d.setAttribute('aria-label', translate('testi.goTo', state.lang, { n: i + 1 }));
      if (i === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    el.testiPrev.disabled = index <= 0;
    el.testiNext.disabled = index >= m.pages - 1;
  }
  function scrollCarousel(toIndex, relative) {
    const m = carouselMetrics();
    const current = Math.round(el.testiTrack.scrollLeft / m.step);
    const target = relative ? current + toIndex : toIndex;
    el.testiTrack.scrollTo({ left: Math.max(0, target) * m.step, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /* 9e. Cart drawer */
  function cartLines() {
    return state.cart.map((line) => ({ line, product: findProduct(line.id) })).filter((x) => x.product);
  }
  function cartTotals() {
    const lines = cartLines();
    return { count: lines.reduce((n, x) => n + x.line.qty, 0), subtotal: lines.reduce((sum, x) => sum + cents(x.product.price) * x.line.qty, 0) / 100 };
  }

  function renderCart() {
    const active = document.activeElement;
    const focusKey = active && el.cartItems.contains(active) && active.dataset.action ? '[data-action="' + active.dataset.action + '"][data-id="' + active.dataset.id + '"]' : null;

    const lines = cartLines();
    const totals = cartTotals();

    /* badge + labels */
    el.cartCount.textContent = totals.count;
    el.cartCount.classList.toggle('has-items', totals.count > 0);
    el.cartBtn.setAttribute('aria-label', translate('nav.openCart') + ' (' + totals.count + ')');
    el.cartCountLabel.textContent = totals.count === 0 ? '' : translate(totals.count === 1 ? 'cart.itemsOne' : 'cart.itemsMany', state.lang, { count: totals.count });

    if (lines.length === 0) {
      el.cartItems.innerHTML = '<div class="cart-empty"><span class="cart-empty__icon"><svg class="icon" aria-hidden="true"><use href="#i-bag"/></svg></span>' +
        '<h3>' + tx('cart.emptyTitle') + '</h3><p>' + tx('cart.emptyText') + '</p>' +
        '<a class="btn btn--primary" href="#products" data-action="close-layer">' + tx('cart.continue') + '</a></div>';
      el.cartFooter.hidden = true;
      return;
    }

    el.cartItems.innerHTML = '<ul class="cart-list">' + lines.map(({ line, product }) => {
      const name = localize(product.name, state.lang, 'product "' + product.id + '" name');
      return '<li class="cart-item"><img src="' + esc(productImage(product)) + '" alt="" width="72" height="72">' +
        '<div><p class="cart-item__name">' + esc(name) + '</p><p class="cart-item__price">' + formatPrice(product.price) + ' ' + tx('product.perBox') + '</p>' +
        '<div class="qty qty--sm" role="group" aria-label="' + esc(translate('product.qty') + ': ' + name) + '">' +
        '<button type="button" class="qty__btn" data-action="cart-dec" data-id="' + product.id + '" aria-label="' + esc(translate('product.qtyMinus') + ': ' + name) + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-minus"/></svg></button>' +
        '<span class="qty__value" aria-live="polite">' + line.qty + '</span>' +
        '<button type="button" class="qty__btn" data-action="cart-inc" data-id="' + product.id + '" aria-label="' + esc(translate('product.qtyPlus') + ': ' + name) + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-plus"/></svg></button></div></div>' +
        '<div class="cart-item__side"><p class="cart-item__total">' + formatPrice(cents(product.price) * line.qty / 100) + '</p>' +
        '<button type="button" class="cart-item__remove" data-action="cart-remove" data-id="' + product.id + '" aria-label="' + tx('cart.removeLabel', { name: name }) + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-trash"/></svg></button></div></li>';
    }).join('') + '</ul>';

    el.cartFooter.hidden = false;
    el.cartFooter.innerHTML =
      '<div class="totals"><div><span>' + tx('cart.subtotal') + '</span><span>' + formatPrice(totals.subtotal) + '</span></div>' +
      '<div class="totals__grand"><span>' + tx('cart.total') + '</span><span>' + formatPrice(totals.subtotal) + '</span></div></div>' +
      '<button type="button" class="btn btn--primary" data-action="checkout">' + tx('cart.checkout') + '</button>' +
      '<button type="button" class="btn btn--ghost" data-action="close-layer">' + tx('cart.continue') + '</button>' +
      '<p class="drawer__note">' + tx('cart.currencyNote') + '<br>' + tx('cart.demoNote') + '</p>';

    if (focusKey) { const again = $(focusKey, el.cartItems); if (again) again.focus(); else el.cartDrawer.querySelector('[data-close-first]').focus(); }
  }

  /* 9f. Modal content */
  function quickViewHTML(id) {
    const p = findProduct(id); if (!p) return '';
    const name = localize(p.name, state.lang, 'product "' + id + '" name');
    return '<div class="qv"><div class="qv__media" style="--tint:' + esc(p.art.tint) + '"><img src="' + esc(productImage(p)) + '" alt="' + esc(name) + '" width="400" height="400" data-product-img="' + id + '"></div>' +
      '<div class="qv__info">' + chipsHTML(p) + '<h2 id="modalTitle">' + esc(name) + '</h2>' +
      '<p class="price"><span class="price__value">' + formatPrice(p.price) + '</span><span class="price__unit">' + tx('product.perBox') + '</span></p>' +
      '<p>' + esc(localize(p.description, state.lang, 'product "' + id + '" description')) + '</p>' +
      '<h3>' + tx('product.about') + '</h3><p>' + esc(localize(p.details, state.lang, 'product "' + id + '" details')) + '</p>' +
      '<p class="qv__note">' + tx('product.allergen') + '</p>' +
      '<div class="qv__buy">' + qtyStepperHTML(p, name) +
      '<button type="button" class="btn btn--primary btn--block" data-action="add" data-id="' + id + '"><svg class="icon icon--sm" aria-hidden="true"><use href="#i-bag"/></svg><span>' + tx('product.add') + '</span></button></div></div></div>';
  }
  function legalHTML(kind) {
    const titleKey = kind === 'privacy' ? 'footer.privacy' : 'footer.terms';
    return '<div class="prose"><h2 id="modalTitle">' + tx(titleKey) + '</h2><p>' + tx('legal.' + kind + '.body') + '</p><p class="qv__note">' + tx('legal.note') + '</p></div>';
  }
  function checkoutHTML() {
    const lines = cartLines(), totals = cartTotals();
    const rows = lines.map(({ line, product }) => '<li><span>' + line.qty + ' × ' + esc(localize(product.name, state.lang, 'product "' + product.id + '" name')) + '</span><span>' + formatPrice(cents(product.price) * line.qty / 100) + '</span></li>').join('');
    return '<div class="prose"><h2 id="modalTitle">' + tx('checkout.title') + '</h2><p>' + tx('checkout.body') + '</p>' +
      '<h3>' + tx('checkout.summary') + '</h3><ul class="order-list">' + rows + '<li class="order-list__total"><span>' + tx('cart.total') + '</span><span>' + formatPrice(totals.subtotal) + '</span></li></ul>' +
      '<p>' + tx('checkout.next') + '</p>' +
      '<div class="modal-actions"><button type="button" class="btn btn--ghost" data-action="clear-cart">' + tx('checkout.clear') + '</button>' +
      '<button type="button" class="btn btn--primary" data-action="close-layer">' + tx('checkout.close') + '</button></div></div>';
  }
  function renderModal() {
    const m = state.modal; if (!m) return;
    el.modalBody.innerHTML = m.type === 'quick' ? quickViewHTML(m.id) : m.type === 'legal' ? legalHTML(m.kind) : checkoutHTML();
  }

  /* 9g. Toasts (pop-up messages) */
  function toast(message, action) {
    while (el.toasts.children.length >= 3) el.toasts.firstElementChild.remove();
    const node = document.createElement('div');
    node.className = 'toast';
    node.innerHTML = '<span>' + esc(message) + '</span>' + (action ? '<button type="button" class="toast__action" data-action="' + action.action + '">' + esc(action.label) + '</button>' : '');
    el.toasts.appendChild(node);
    requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add('is-in')));
    setTimeout(() => { node.classList.remove('is-in'); setTimeout(() => node.remove(), 450); }, 4000);
  }

  /* ---------- Layers: cart drawer + modal share open/close/focus logic ---------- */
  let activeLayer = null, lastFocused = null;

  function openLayer(layer) {
    if (activeLayer && activeLayer !== layer) closeLayer(activeLayer, false);
    if (!lastFocused) lastFocused = document.activeElement;
    layer.classList.add('is-open'); layer.setAttribute('aria-hidden', 'false');
    el.overlay.classList.add('is-visible'); document.body.classList.add('no-scroll');
    activeLayer = layer;
    const target = layer.querySelector('[data-close-first]');
    requestAnimationFrame(() => { if (target) target.focus(); });
  }
  function closeLayer(layer, restoreFocus) {
    if (!layer) return;
    layer.classList.remove('is-open'); layer.setAttribute('aria-hidden', 'true');
    if (activeLayer === layer) { activeLayer = null; el.overlay.classList.remove('is-visible'); document.body.classList.remove('no-scroll'); }
    if (restoreFocus !== false && lastFocused) {
      if (document.contains(lastFocused) && lastFocused.focus) lastFocused.focus();
      lastFocused = null;
    }
    if (layer === el.modal) state.modal = null;
  }
  function openModal(config) { state.modal = config; renderModal(); openLayer(el.modal); el.modal.querySelector('.modal__card').scrollTop = 0; }
  function openCart() { renderCart(); openLayer(el.cartDrawer); }

  /* ---------- 10. CART LOGIC ---------- */
  function loadCart() {
    try {
      const raw = JSON.parse(store.get(STORAGE.cart) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter((i) => i && findProduct(i.id) && Number(i.qty) > 0).map((i) => ({ id: i.id, qty: clampQty(i.qty) }));
    } catch (e) { return []; }
  }
  const saveCart = () => store.set(STORAGE.cart, JSON.stringify(state.cart));

  function bumpBadge() {
    el.cartCount.classList.remove('bump'); void el.cartCount.offsetWidth; el.cartCount.classList.add('bump');
  }
  function addToCart(id, qty, button) {
    const product = findProduct(id); if (!product) return;
    qty = clampQty(qty);
    const line = state.cart.find((i) => i.id === id);
    if (line) line.qty = Math.min(MAX_QTY, line.qty + qty); else state.cart.push({ id: id, qty: qty });
    saveCart(); renderCart(); bumpBadge();
    if (button) { button.classList.remove('is-added'); void button.offsetWidth; button.classList.add('is-added'); }
    toast(translate('toast.added', state.lang, { qty: qty, name: localize(product.name, state.lang, 'product "' + id + '" name') }), { label: translate('toast.viewCart'), action: 'open-cart' });
  }
  function changeCartQty(id, delta) {
    const line = state.cart.find((i) => i.id === id); if (!line) return;
    const next = line.qty + delta;
    if (next < 1) return removeFromCart(id);
    line.qty = Math.min(MAX_QTY, next);
    saveCart(); renderCart();
  }
  function removeFromCart(id) {
    const product = findProduct(id);
    state.cart = state.cart.filter((i) => i.id !== id);
    saveCart(); renderCart();
    if (product) toast(translate('toast.removed', state.lang, { name: localize(product.name, state.lang, 'product "' + id + '" name') }));
  }
  function clearCart() { state.cart = []; saveCart(); renderCart(); toast(translate('toast.cleared')); }

  function setCardQty(id, value) {
    const qty = clampQty(value);
    state.cardQty[id] = qty;
    $$('[data-card-qty="' + id + '"]').forEach((input) => { input.value = qty; });
  }

  /* ---------- 11. FORMS ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^\+?[0-9\s\-()]{8,20}$/;
  const validators = {
    name: (v) => (v.trim().length < 2 ? 'form.err.nameRequired' : ''),
    email: (v) => (!v.trim() ? 'form.err.emailRequired' : EMAIL_RE.test(v.trim()) ? '' : 'form.err.emailInvalid'),
    phone: (v) => (!v.trim() ? '' : PHONE_RE.test(v.trim()) && v.replace(/\D/g, '').length >= 8 ? '' : 'form.err.phoneInvalid'),
    message: (v) => (!v.trim() ? 'form.err.messageRequired' : v.trim().length < 10 ? 'form.err.messageShort' : '')
  };

  function setFieldError(input, errorKey) {
    const message = $('#' + input.id + 'Error'), wrapper = input.closest('.field');
    if (errorKey) {
      input.setAttribute('aria-invalid', 'true'); wrapper.classList.add('has-error');
      message.dataset.i18n = errorKey; message.textContent = translate(errorKey); message.hidden = false;
    } else {
      input.removeAttribute('aria-invalid'); wrapper.classList.remove('has-error');
      delete message.dataset.i18n; message.textContent = ''; message.hidden = true;
    }
  }
  function showFormStatus(kind, key) {
    el.formStatus.hidden = false;
    el.formStatus.classList.toggle('is-error', kind === 'error');
    el.formStatusText.dataset.i18n = key; el.formStatusText.textContent = translate(key);
    el.mailLink.hidden = kind === 'error';
  }
  function updateMailLink() {
    const m = state.lastMessage; if (!m) return;
    const body = ['Name: ' + m.name, 'Email: ' + m.email, m.phone ? 'Phone: ' + m.phone : '', '', m.message].filter((l, i) => l !== '' || i === 3).join('\n');
    el.mailLink.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(translate('form.mailSubject')) + '&body=' + encodeURIComponent(body);
  }
  function handleContactSubmit(event) {
    event.preventDefault();
    const inputs = $$('input, textarea', el.contactForm);
    let firstInvalid = null;
    inputs.forEach((input) => {
      const key = validators[input.name] ? validators[input.name](input.value) : '';
      setFieldError(input, key);
      if (key && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) { showFormStatus('error', 'form.err.summary'); firstInvalid.focus(); return; }
    const data = {}; inputs.forEach((i) => { data[i.name] = i.value.trim(); });
    state.lastMessage = data;
    updateMailLink();
    showFormStatus('success', 'form.success');
    el.contactForm.reset();
  }
  function handleFieldLive(input) {
    if (!validators[input.name]) return;
    const hasError = input.getAttribute('aria-invalid') === 'true';
    if (hasError) setFieldError(input, validators[input.name](input.value));   // re-check while fixing
  }
  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const input = el.newsletterEmail, value = input.value.trim();
    const ok = EMAIL_RE.test(value);
    el.newsletterMsg.className = 'newsletter__msg ' + (ok ? 'is-ok' : 'is-error');
    const key = ok ? 'footer.subscribeOk' : 'form.err.emailInvalid';
    el.newsletterMsg.dataset.i18n = key; el.newsletterMsg.textContent = translate(key);
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok) { input.focus(); return; }
    let list = []; try { list = JSON.parse(store.get(STORAGE.newsletter) || '[]'); } catch (e) { list = []; }
    if (list.indexOf(value) === -1) list.push(value);
    store.set(STORAGE.newsletter, JSON.stringify(list));
    input.value = '';
  }

  /* ---------- 12. NAVIGATION, ANIMATIONS AND EVENTS ---------- */
  let revealObserver = null;
  function observeReveals(root) {
    $$('.reveal:not(.is-visible)', root || document).forEach((node) => {
      if (revealObserver) revealObserver.observe(node); else node.classList.add('is-visible');
    });
  }

  let menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    el.navLinks.classList.toggle('is-open', open); el.burger.classList.toggle('is-open', open);
    el.siteHeader.classList.toggle('menu-open', open);
    el.burger.setAttribute('aria-expanded', String(open));
    el.burger.setAttribute('aria-label', translate(open ? 'nav.menuClose' : 'nav.menu'));
  }

  const spySections = [];
  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    el.siteHeader.classList.toggle('is-scrolled', y > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    el.scrollProgress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';

    /* highlight the nav link of the section currently in view */
    const line = window.innerHeight * 0.35;
    let current = spySections[0] ? spySections[0].navId : 'home';
    spySections.forEach((s) => { if (s.node.getBoundingClientRect().top <= line) current = s.navId; });
    if (max > 0 && y >= max - 4) current = 'contact';
    $$('.nav-links a[data-nav]').forEach((a) => {
      const isActive = a.dataset.nav === current;
      a.classList.toggle('is-active', isActive);
      if (isActive) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return; scrollTicking = true;
    requestAnimationFrame(() => { updateScrollUI(); scrollTicking = false; });
  }

  function setLanguage(code, options) {
    options = options || {};
    if (!LANGUAGES.some((l) => l.code === code)) code = DEFAULT_LANGUAGE;
    state.lang = code; store.set(STORAGE.lang, code);
    const meta = LANGUAGES.find((l) => l.code === code);
    document.documentElement.lang = meta.htmlLang;
    translateStaticDom(); updateMetaTags();
    renderLanguageMenu(); renderFilters();
    renderProducts(options.first ? 'first' : 'silent');
    renderTestimonials(); renderCart(); renderModal(); updateMailLink();
    setMenu(menuOpen);
    if (options.announce) toast(translate('toast.language', code, { language: meta.name }));
  }

  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', root);
  }

  function handleClick(event) {
    const target = event.target;

    if (!target.closest('.lang')) closeLangMenu(false);
    if (menuOpen && !target.closest('.nav')) setMenu(false);
    if (target.closest('.nav-links a')) setMenu(false);
    if (target === el.modal) { closeLayer(el.modal); return; }

    const trigger = target.closest('[data-action]');
    if (!trigger) return;
    const action = trigger.dataset.action, id = trigger.dataset.id;

    switch (action) {
      case 'toggle-menu': setMenu(!menuOpen); break;
      case 'toggle-lang': el.langMenu.classList.contains('is-open') ? closeLangMenu(false) : openLangMenu(); break;
      case 'set-lang': closeLangMenu(true); if (trigger.dataset.lang !== state.lang) setLanguage(trigger.dataset.lang, { announce: true }); break;
      case 'filter': state.filter = trigger.dataset.filter; updateFilterState(); renderProducts('enter'); break;
      case 'card-inc': setCardQty(id, (state.cardQty[id] || 1) + 1); break;
      case 'card-dec': setCardQty(id, (state.cardQty[id] || 1) - 1); break;
      case 'add': addToCart(id, state.cardQty[id] || 1, trigger); setCardQty(id, 1); break;
      case 'quick-view': openModal({ type: 'quick', id: id }); break;
      case 'open-cart': openCart(); break;
      case 'close-layer': closeLayer(activeLayer); break;
      case 'cart-inc': changeCartQty(id, 1); break;
      case 'cart-dec': changeCartQty(id, -1); break;
      case 'cart-remove': removeFromCart(id); break;
      case 'clear-cart': clearCart(); closeLayer(activeLayer); break;
      case 'checkout': if (state.cart.length) { closeLayer(el.cartDrawer, false); openModal({ type: 'checkout' }); } break;
      case 'open-legal': openModal({ type: 'legal', kind: trigger.dataset.legal }); break;
      case 'testi-prev': scrollCarousel(-1, true); break;
      case 'testi-next': scrollCarousel(1, true); break;
      case 'testi-go': scrollCarousel(parseInt(trigger.dataset.index, 10) || 0, false); break;
      default: break;
    }
  }

  function handleKeydown(event) {
    if (event.key === 'Escape') {
      if (el.langMenu.classList.contains('is-open')) closeLangMenu(true);
      else if (menuOpen) { setMenu(false); el.burger.focus(); }
      else if (activeLayer) closeLayer(activeLayer);
      return;
    }
    if (event.key === 'Tab' && activeLayer) {          /* keep keyboard focus inside the open drawer/modal */
      const items = focusables(activeLayer); if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (!activeLayer.contains(document.activeElement)) { event.preventDefault(); first.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    if (el.langList.contains(document.activeElement) && ['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(event.key) !== -1) {   /* arrow keys in language menu */
      event.preventDefault();
      const items = $$('button', el.langList), i = items.indexOf(document.activeElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (i + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items[next].focus();
    }
    if (event.key === 'ArrowDown' && document.activeElement === el.langBtn) { event.preventDefault(); openLangMenu(); const b = $('button', el.langList); if (b) b.focus(); }
  }

  function bindEvents() {
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('change', (e) => {
      if (e.target === el.sortSelect) { state.sort = el.sortSelect.value; renderProducts('enter'); }
      else if (e.target.matches && e.target.matches('[data-card-qty]')) setCardQty(e.target.dataset.cardQty, e.target.value);
    });
    /* If a product photo fails to load, fall back to the built-in illustration. */
    document.addEventListener('error', (e) => {
      const img = e.target;
      if (img && img.tagName === 'IMG' && img.dataset.productImg) { const fallback = artUri('cookie:' + img.dataset.productImg); if (img.src !== fallback) img.src = fallback; }
      else if (img && img.tagName === 'IMG' && img.dataset.art) { const fallback = artUri(img.dataset.art); if (img.src !== fallback) img.src = fallback; }
    }, true);

    el.contactForm.addEventListener('submit', handleContactSubmit);
    el.contactForm.addEventListener('input', (e) => handleFieldLive(e.target));
    el.contactForm.addEventListener('focusout', (e) => { if (e.target.name && e.target.getAttribute('aria-invalid') === 'true') handleFieldLive(e.target); });
    el.newsletterForm.addEventListener('submit', handleNewsletterSubmit);

    window.addEventListener('scroll', onScroll, { passive: true });
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { if (window.innerWidth >= 1100 && menuOpen) setMenu(false); updateCarouselUI(); updateScrollUI(); }, 120);
    });
    let carouselTick = false;
    el.testiTrack.addEventListener('scroll', () => {
      if (carouselTick) return; carouselTick = true;
      requestAnimationFrame(() => { updateCarouselUI(); carouselTick = false; });
    }, { passive: true });

    /* keep several open tabs in sync (cart + language) */
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE.cart) { state.cart = loadCart(); renderCart(); }
      if (e.key === STORAGE.lang && e.newValue && e.newValue !== state.lang) setLanguage(e.newValue);
    });
  }

  /* Fills phone, email, address and social links from SITE settings. */
  function applySiteSettings() {
    $$('[data-site]').forEach((node) => {
      const key = node.dataset.site;
      if (key === 'email') { node.textContent = SITE.email; node.href = 'mailto:' + SITE.email; }
      else if (key === 'phone') { node.textContent = SITE.phone; node.href = 'tel:' + SITE.phoneLink; }
      else if (key === 'address') { node.textContent = SITE.address; }
    });
    $$('[data-social]').forEach((a) => {
      const url = SITE.social[a.dataset.social];
      if (url) a.href = url; else { const li = a.closest('li'); if (li) li.remove(); }
    });
    $$('img[data-art]').forEach((img) => { img.src = artSource(img.dataset.art); });
  }

  /* ---------- 13. START-UP ---------- */
  function init() {
    ['siteHeader', 'navLinks', 'burger', 'langMenu', 'langBtn', 'langList', 'langCurrent', 'cartBtn', 'cartCount', 'filterBar', 'sortSelect', 'resultCount',
      'productGrid', 'testiTrack', 'testiDots', 'testiPrev', 'testiNext', 'contactForm', 'formStatus', 'formStatusText', 'mailLink', 'newsletterForm',
      'newsletterEmail', 'newsletterMsg', 'cartDrawer', 'cartItems', 'cartFooter', 'cartCountLabel', 'overlay', 'modal', 'modalBody', 'toasts', 'scrollProgress'
    ].forEach((id) => { el[id] = document.getElementById(id); });

    $$('main section[id]').forEach((node) => {
      const navId = node.dataset.spyAs || node.id;
      if (navId === 'offers') return;
      spySections.push({ node: node, navId: navId });
    });

    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    }

    const savedLang = store.get(STORAGE.lang);
    state.lang = LANGUAGES.some((l) => l.code === savedLang) ? savedLang : DEFAULT_LANGUAGE;   // English unless the visitor chose otherwise
    state.cart = loadCart();

    applySiteSettings();
    bindEvents();
    setLanguage(state.lang, { first: true });
    observeReveals(document);
    updateScrollUI();
    auditTranslations();
  }

  /* Small helper for experimenting in the browser console (press F12):  YashCookies.setLanguage('zh') */
  window.YashCookies = { translate: translate, setLanguage: (code) => setLanguage(code), state: state, products: PRODUCTS };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
