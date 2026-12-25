// Setelah mengubah file ini, jalankan ./build.sh untuk memperbarui katalog.min.js

// ==========================================
// LOGIKA KATALOG PRODUK (SEARCH & FILTER)
// ==========================================

const products = [
  // ================= HAIR TREATMENT =================
  { name: "Cuci Blow Dry", desc: "Perawatan rambut yang meliputi pencucian dan pengeringan untuk menghasilkan rambut yang bersih dan rapi.", price: 55000, unit: "Sesi", cat: "Hair" },
  { name: "Cuci Blow Styling", desc: "Perawatan rambut yang mencakup pencucian, pengeringan, dan penataan menggunakan teknik styling untuk menciptakan tampilan rambut yang bersih, rapi, dan tertata.", price: 70000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Spa Loreal", desc: "Perawatan rambut menggunakan produk L'Oréal untuk membantu menutrisi dan menjaga kelembapan serta merawat kondisi rambut.", price: 150000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Spa Clover Honey", desc: "Perawatan rambut dengan varian Clover Honey yang dirancang untuk membantu menutrisi rambut dan mengurangi rambut rontok. Dilengkapi aroma madu yang manis, lembut, dan menenangkan.", price: 135000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Spa Choco Pudding", desc: "Perawatan rambut dengan varian Choco Pudding untuk membantu melembutkan dan memberi kilau pada rambut. Dilengkapi aroma cokelat yang manis dan creamy.", price: 135000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Color Protect", desc: "Perawatan rambut yang diwarnai untuk merawat dan melindungi warna rambut sehingga tampilan tetap terlihat indah.", price: 170000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Keratin", desc: "Perawatan rambut dengan keratin untuk memperkuat dan memperbaiki rambut rusak sehingga rambut terasa lebih halus dan mudah diatur.", price: 170000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Anti Aging Italy", desc: "Perawatan rambut dengan formula Anti Aging dari Italy yang membantu menutrisi rambut, menjaga kekuatan, dan mencegah rambut mengalami penuaan dini agar tetap sehat dan tidak mudah rapuh.", price: 170000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Luxe Collagen", desc: "Perawatan rambut dengan kandungan Collagen yang membantu menutrisi, menjaga kelembapan, dan elastisitas rambut sehingga rambut terasa lebih lembut, halus, dan tampak lebih sehat.", price: 170000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Strawberry Yoghurt", desc: "Perawatan rambut dengan varian Strawberry Yoghurt yang membantu menutrisi dan menjaga kelembapan rambut, sehingga rambut terasa lebih lembut, halus, dan tampak sehat berkilau. Dilengkapi aroma strawberry yoghurt yang manis dan menyegarkan.", price: 170000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Japanese Silk", desc: "Perawatan rambut premium asal Jepang yang diformulasikan khusus untuk rambut tebal dengan kondisi rusak, kusut, dan gimbal. Membantu melembutkan rambut, mengurangi kusut, serta membuat rambut lebih lemas, halus, dan mudah diatur.", price: 230000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Japanese Luxury", desc: "Perawatan rambut premium asal Jepang yang cocok untuk rambut tipis hingga normal dengan masalah lepek, rontok, dan bercabang. Membantu merawat rambut agar terasa lebih ringan, tampak lebih bervolume, dan terlihat lebih sehat.", price: 230000, unit: "Sesi", cat: "Hair" },
  { name: "Detox Scalp Treatment", desc: "Perawatan kulit kepala yang ditujukan untuk membantu membersihkan kulit kepala dari penumpukan kotoran, ketombe, dan residu produk, sehingga terasa lebih bersih dan segar.", price: 90000, unit: "Sesi", cat: "Hair" },
  { name: "Semir + Massage (Pria)", desc: "Perawatan pewarnaan rambut untuk mengubah warna rambut sesuai kebutuhan atau menutupi uban agar warna rambut tampak lebih merata. Dilengkapi pijatan untuk memberikan sensasi relaksasi.", price: 110000, unit: "Sesi", cat: "Hair" },
  { name: "Semir Akar + Styling (Wanita)", desc: "Perawatan pewarnaan pada bagian akar rambut untuk menyamarkan pertumbuhan rambut baru, menutupi uban, atau menyamakan kembali warna akar dengan warna rambut sebelumnya. Dilengkapi penataan rambut untuk menyempurnakan penampilan.", price: 120000, unit: "Sesi", cat: "Hair" },
  { name: "Semir Akar + Massage + Styling (Wanita) - Start From", desc: "Perawatan pewarnaan pada bagian akar rambut untuk menyamarkan pertumbuhan rambut baru, menutupi uban, atau menyamakan kembali warna akar dengan warna rambut sebelumnya. Dilengkapi pijatan relaksasi dan penataan rambut. Harga mulai dari Rp 150.000.", price: 150000, unit: "Sesi", cat: "Hair" },
  { name: "Semir Full + Styling (Wanita) - Start From", desc: "Perawatan pewarnaan pada seluruh bagian rambut untuk mengubah warna rambut, menyegarkan warna yang mulai pudar, atau menutupi uban agar warna rambut tampak lebih merata. Dilengkapi penataan rambut. Harga mulai dari Rp 130.000.", price: 130000, unit: "Sesi", cat: "Hair" },
  { name: "Semir Full + Massage + Styling (Wanita) - Start From", desc: "Perawatan pewarnaan pada seluruh bagian rambut untuk mengubah warna rambut, menyegarkan warna yang mulai pudar, atau menutupi uban agar warna rambut tampak lebih merata. Dilengkapi pijatan relaksasi dan penataan rambut. Harga mulai dari Rp 160.000.", price: 160000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Keratin - Start From", desc: "Perawatan rambut dengan keratin yang membantu membuat rambut lebih halus, lembut, dan mudah diatur, sekaligus mengurangi tampilan rambut mengembang agar terlihat lebih rapi dan sehat. Harga menyesuaikan panjang, ketebalan, dan kondisi rambut. Harga mulai dari Rp 350.000.", price: 350000, unit: "Sesi", cat: "Hair" },
  { name: "Cabut Uban 30 Menit", desc: "Perawatan untuk membantu menghilangkan rambut putih atau uban dengan cara mencabutnya satu per satu pada area yang diinginkan. Cocok untuk merapikan tampilan rambut agar terlihat lebih bersih. Durasi perawatan 30 menit dalam 1x sesi.", price: 45000, unit: "Sesi", cat: "Hair" },
  { name: "Garnier Color Naturals", desc: "Pewarna rambut untuk mengubah warna rambut sesuai pilihan sekaligus membantu menutupi uban, dengan hasil warna yang tampak natural dan merata.", price: 25000, unit: "Bungkus", cat: "Hair" },

  // ================= NAIL, FOOT & HAND =================
  { name: "Manicure", desc: "Perawatan tangan dan kuku untuk menjaga kebersihan dan kerapian kuku serta kulit tangan. Treatment meliputi pembersihan kuku, pemotongan dan pembentukan kuku, perawatan kutikula, pembersihan bagian bawah kuku, penghalusan permukaan kuku, serta penggunaan scrub untuk membantu mengangkat sel kulit mati dan pelembap untuk menjaga kulit tangan tetap lembut dan terawat.", price: 70000, unit: "Sesi", cat: "Nails" },
  { name: "Pedicure", desc: "Perawatan kaki dan kuku untuk menjaga kebersihan, kerapian, dan kenyamanan kaki. Treatment meliputi pembersihan kaki dan kuku, pemotongan dan pembentukan kuku, perawatan kutikula, pembersihan bagian bawah kuku, serta penggunaan scrub untuk membantu mengangkat sel kulit mati dan pelembap agar kulit kaki terasa lebih lembut dan terawat.", price: 90000, unit: "Sesi", cat: "Nails" },
  { name: "Manicure + Pedicure", desc: "Paket perawatan lengkap tangan, kaki, dan kuku yang menggabungkan treatment manicure dan pedicure dalam satu sesi. Meliputi pembersihan, pemotongan dan pembentukan kuku, perawatan kutikula, pembersihan bagian bawah kuku, penghalusan permukaan kuku, serta penggunaan scrub dan pelembap untuk membantu menjaga kulit tangan dan kaki tetap bersih, lembut, dan terawat.", price: 150000, unit: "Sesi", cat: "Nails" },
  { name: "Remove Kutek", desc: "Layanan penghapusan kutek pada kuku tangan atau kaki untuk membersihkan sisa warna atau lapisan kutek yang masih menempel pada kuku. Dapat dilakukan sebagai layanan mandiri tanpa dilanjutkan dengan treatment lain, maupun sebagai persiapan sebelum melakukan perawatan kuku berikutnya.", price: 3000, unit: "Jari", cat: "Nails" },
  { name: "Remove Kuku Palsu", desc: "Layanan pelepasan kuku palsu untuk membersihkan kuku dari aplikasi kuku tambahan yang masih menempel. Dapat dilakukan sebagai layanan mandiri tanpa dilanjutkan dengan treatment lain, maupun sebagai persiapan sebelum melakukan perawatan kuku berikutnya.", price: 35000, unit: "Sesi", cat: "Nails" },
  { name: "Kutek Gel Polish / Polos", desc: "Layanan aplikasi kutek gel polos (tanpa motif atau dekorasi) dengan pilihan warna sesuai preferensi. Cocok untuk memberikan tampilan kuku yang simpel, bersih, dan rapi dengan proses pengerjaan yang praktis.", price: 70000, unit: "Sesi", cat: "Nails" },
  { name: "Kutek Gel Flash / Cat Eye 9D / French Nail / Halal Gel", desc: "Layanan aplikasi kutek gel dengan berbagai pilihan jenis dan tampilan, mulai dari efek kilau (Flash), efek magnetik Cat Eye 9D, French Nail dengan tampilan ujung kuku yang khas, hingga pilihan Halal Gel. Memberikan tampilan kuku yang lebih cantik, rapi, dan tahan lama.", price: 85000, unit: "Sesi", cat: "Nails" },
  { name: "Nail Art - Start From", desc: "Layanan dekorasi kuku dengan berbagai pilihan teknik, motif, gambar atau desain sesuai gaya serta preferensi kamu. Cocok untuk mempercantik tampilan kuku dengan sentuhan kreativitas dan detail yang lebih personal. Harga menyesuaikan tingkat kerumitan desain. Harga mulai dari Rp 5.000 per jari.", price: 5000, unit: "Jari", cat: "Nails" },
  { name: "Fake Nail (Kuku Palsu)", desc: "Layanan pemasangan kuku palsu untuk memberikan tampilan kuku yang lebih panjang, rapi, dan cantik. Dapat disesuaikan dengan bentuk, panjang, serta desain kuku sesuai preferensi kamu.", price: 150000, unit: "Sesi", cat: "Nails" },
  { name: "Footspa", desc: "Layanan perawatan kaki yang berfokus pada relaksasi melalui pijatan kaki, eksfoliasi menggunakan scrub untuk membantu mengangkat sel kulit mati, serta aplikasi masker untuk membantu menjaga kelembapan dan kelembutan kulit kaki. Membantu kaki terasa lebih rileks, bersih, dan terawat.", price: 80000, unit: "Sesi", cat: "Nails" },
  { name: "Handspa", desc: "Layanan perawatan tangan yang berfokus pada relaksasi melalui pijatan tangan, eksfoliasi menggunakan scrub untuk membantu mengangkat sel kulit mati, serta aplikasi masker untuk membantu menjaga kelembapan dan kelembutan kulit tangan. Membantu tangan terasa lebih rileks, halus, dan terawat.", price: 65000, unit: "Sesi", cat: "Nails" },
  { name: "Callus", desc: "Layanan perawatan kaki yang berfokus pada penanganan kapalan (callus), yaitu penebalan kulit akibat gesekan atau tekanan berulang. Perawatan dilakukan dengan membantu mengangkat lapisan kulit mati yang menebal agar kulit kaki terasa lebih halus, lembut, dan nyaman.", price: 100000, unit: "Sesi", cat: "Nails" },

  // ================= EXPRESS TREATMENT =================
  { name: "Manicure (Express)", desc: "Perawatan tangan dan kuku dengan rangkaian yang lebih praktis untuk menjaga kebersihan dan kerapian kuku. Meliputi pemotongan dan pembentukan kuku, pembersihan kutikula, serta aplikasi pelembap agar tangan tetap lembut dan terawat.", price: 40000, unit: "Sesi", cat: "Nails" },
  { name: "Pedicure (Express)", desc: "Perawatan kaki dan kuku dengan rangkaian yang lebih praktis untuk menjaga kebersihan dan kerapian kuku. Meliputi pemotongan dan pembentukan kuku, pembersihan kutikula, serta aplikasi pelembap agar kaki tetap lembut dan terawat.", price: 75000, unit: "Sesi", cat: "Nails" },
  { name: "Hair Spa Choco Pudding (Express)", desc: "Perawatan rambut menggunakan varian Choco Pudding untuk membantu melembutkan dan memberikan kilau pada rambut. Dilengkapi aroma cokelat yang manis dan creamy, pijatan selama 15 menit dan styling rambut.", price: 100000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Spa Loreal (Express)", desc: "Perawatan rambut menggunakan produk L'Oréal untuk membantu menutrisi, menjaga kelembapan, dan merawat kondisi rambut. Dilengkapi pijatan selama 15 menit dan styling rambut.", price: 125000, unit: "Sesi", cat: "Hair" },
  { name: "Hair Mask Strawberry Yoghurt (Express)", desc: "Perawatan rambut menggunakan varian Strawberry Yoghurt untuk membantu menutrisi dan menjaga kelembapan rambut agar terasa lebih lembut, halus, dan tampak sehat berkilau. Dilengkapi aroma strawberry yoghurt yang manis dan menyegarkan, pijatan selama 15 menit dan styling rambut.", price: 145000, unit: "Sesi", cat: "Hair" },

  // ================= WAXING =================
  { name: "Waxing Underarm (Ketiak)", desc: "Perawatan penghilangan bulu menggunakan waxing pada area ketiak untuk membantu menjaga tampilan kulit ketiak tetap bersih dan halus.", price: 90000, unit: "Sesi", cat: "Waxing" },
  { name: "Waxing Half Arm (Siku ke Jari)", desc: "Perawatan penghilangan bulu menggunakan waxing pada area siku hingga jari tangan untuk membantu menjaga tampilan kulit tangan tetap bersih dan halus.", price: 100000, unit: "Sesi", cat: "Waxing" },
  { name: "Waxing Full Arm (Lengan ke Jari)", desc: "Perawatan penghilangan bulu menggunakan waxing pada seluruh area lengan hingga jari tangan untuk membantu menjaga tampilan kulit tangan tetap bersih dan halus.", price: 120000, unit: "Sesi", cat: "Waxing" },
  { name: "Waxing Half Leg (Lutut ke Betis)", desc: "Perawatan penghilangan bulu menggunakan waxing pada area lutut hingga betis untuk membantu menjaga tampilan kulit kaki tetap bersih dan halus.", price: 160000, unit: "Sesi", cat: "Waxing" },
  { name: "Waxing Full Leg (Paha ke Betis)", desc: "Perawatan penghilangan bulu menggunakan waxing pada area paha hingga betis untuk membantu menjaga tampilan kulit kaki tetap bersih dan halus.", price: 200000, unit: "Sesi", cat: "Waxing" },
  { name: "Waxing + IPL (Add On)", desc: "Penambahan treatment IPL setelah perawatan waxing pada area yang sama dan dilakukan secara langsung dalam satu sesi perawatan. Berlaku sebagai add-on untuk setiap area waxing yang dipilih customer.", price: 25000, unit: "Sesi", cat: "Waxing" },

  // ================= IPL =================
  { name: "IPL Underarm (Ketiak)", desc: "Perawatan menggunakan teknologi IPL (Intense Pulsed Light) pada area ketiak untuk membantu mengurangi pertumbuhan bulu secara bertahap melalui sesi perawatan berkala.", price: 100000, unit: "Sesi", cat: "Waxing" },
  { name: "IPL Half Arm (Siku ke Jari)", desc: "Perawatan menggunakan teknologi IPL (Intense Pulsed Light) pada area siku hingga jari tangan untuk membantu mengurangi pertumbuhan bulu secara bertahap melalui sesi perawatan berkala.", price: 110000, unit: "Sesi", cat: "Waxing" },
  { name: "IPL Full Arm (Lengan ke Jari)", desc: "Perawatan menggunakan teknologi IPL (Intense Pulsed Light) pada seluruh area lengan hingga jari tangan untuk membantu mengurangi pertumbuhan bulu secara bertahap melalui sesi perawatan berkala.", price: 130000, unit: "Sesi", cat: "Waxing" },
  { name: "IPL Half Leg (Lutut ke Betis)", desc: "Perawatan menggunakan teknologi IPL (Intense Pulsed Light) pada area lutut hingga betis untuk membantu mengurangi pertumbuhan bulu secara bertahap melalui sesi perawatan berkala.", price: 170000, unit: "Sesi", cat: "Waxing" },
  { name: "IPL Full Leg (Paha ke Betis)", desc: "Perawatan menggunakan teknologi IPL (Intense Pulsed Light) pada area paha hingga betis untuk membantu mengurangi pertumbuhan bulu secara bertahap melalui sesi perawatan berkala.", price: 210000, unit: "Sesi", cat: "Waxing" },

  // ================= BRIGHTENING =================
  { name: "Korean Brightening Armpit", desc: "Perawatan pencerah area ketiak menggunakan Korean Brightening Serum dengan teknologi alat khusus untuk membantu penyerapan serum ke kulit. Membantu mencerahkan sekaligus menjaga kelembapan kulit ketiak agar tampak lebih cerah, lembut, dan terawat.", price: 300000, unit: "Sesi", cat: "Body" },
  { name: "Intimate Blossom Pink Glow Treatment - Area Areola", desc: "Perawatan khusus area areola (area sekitar puting payudara) untuk membantu mencerahkan dan memberikan tampilan warna pink yang lebih merata. Menggunakan metode perawatan non-invasif tanpa jarum suntik maupun laser, sehingga area areola tampak lebih cerah dan terawat.", price: 3799000, unit: "Sesi", cat: "Body" },
  { name: "Intimate Blossom Pink Glow Treatment - Area Miss V", desc: "Perawatan khusus area intim kewanitaan untuk membantu mencerahkan dan memberikan tampilan warna pink yang lebih merata. Menggunakan metode perawatan non-invasif tanpa jarum suntik maupun laser, sehingga area intim tampak lebih cerah dan terawat.", price: 3999000, unit: "Sesi", cat: "Body" },

  // ================= BALINESE MASSAGE =================
  { name: "Balinese Massage (90 Menit)", desc: "Perawatan pijat tradisional Bali selama 1,5 jam dengan teknik kombinasi tekanan, usapan, dan gerakan pijat yang menyeluruh untuk membantu meredakan ketegangan otot, mengurangi rasa pegal, serta melancarkan sirkulasi darah. Memberikan sensasi relaksasi yang menenangkan sehingga tubuh terasa lebih rileks, ringan, dan nyaman.", price: 220000, unit: "Sesi", cat: "Body" },
  { name: "Scrub Full Tubuh (30 Menit)", desc: "Perawatan eksfoliasi seluruh tubuh menggunakan scrub untuk membantu mengangkat sel kulit mati dan membersihkan kotoran yang menempel pada permukaan kulit. Membantu menjadikan kulit terasa lebih bersih, halus dan lembut.", price: 80000, unit: "Sesi", cat: "Body" },

  // ================= MAKEUP & HAIRDO =================
  { name: "Makeup & Hairdo - Start From", desc: "Layanan tata rias wajah dan penataan rambut untuk melengkapi penampilan dalam berbagai acara, mulai dari acara formal, pesta, wisuda, hingga momen spesial lainnya. Makeup disesuaikan dengan karakter wajah dan preferensi pelanggan, begitu juga dengan hairdo yang dapat disesuaikan dengan gaya dan kebutuhan acara. Harga menyesuaikan jenis dan tingkat kerumitan makeup serta hairdo. Harga mulai dari Rp 550.000.", price: 550000, unit: "Sesi", cat: "Hair" },
  { name: "Hairdo - Start From", desc: "Layanan penataan rambut dan hijab untuk berbagai kebutuhan acara, mulai dari styling rambut, sanggul atau konde, kepang, hijab do, dll. Model penataan dapat disesuaikan dengan preferensi, outfit, dan tema acara untuk menciptakan tampilan yang rapi, elegan, dan menarik. Harga menyesuaikan model dan tingkat kerumitan penataan. Harga mulai dari Rp 150.000.", price: 150000, unit: "Orang", cat: "Hair" },
  { name: "Cukur Alis", desc: "Layanan merapikan bentuk alis dengan menghilangkan rambut-rambut halus yang tumbuh di luar garis alis. Membantu membentuk alis agar terlihat lebih bersih, rapi, dan sesuai dengan bentuk wajah.", price: 20000, unit: "Sesi", cat: "Brows" },

  // ================= EYELASH =================
  { name: "Korean Premium Lash", desc: "Layanan pemasangan eyelash extension dengan hasil akhir yang soft, ringan, dan natural untuk mempercantik tampilan mata tanpa terlihat berlebihan. Tersedia pilihan model Open Eyes untuk memberikan kesan mata lebih terbuka atau Cat Eyes untuk tampilan mata yang lebih memanjang. Panjang bulu mata dapat dipilih mulai dari 9–12 mm dengan pilihan lengkungan C-Curl dan D-Curl.", price: 200000, unit: "Sesi", cat: "Brows" },
  { name: "Japanese Bloom Lash", desc: "Layanan pemasangan eyelash extension dengan hasil akhir yang lebih penuh, tebal, dan bervolume untuk memberikan tampilan mata yang lebih tegas dan dramatis. Tersedia pilihan model Open Eyes untuk memberikan kesan mata lebih terbuka atau Cat Eyes untuk tampilan mata yang lebih memanjang. Panjang bulu mata dapat dipilih mulai dari 9–12 mm dengan pilihan lengkungan C-Curl dan D-Curl.", price: 300000, unit: "Sesi", cat: "Brows" },

  // ================= SULAM (EMBROIDERY) =================
  { name: "Ombre Brows", desc: "Perawatan sulam alis dengan teknik gradasi warna untuk menciptakan tampilan alis yang lebih penuh, rapi, dan terdefinisi. Menghasilkan warna yang lebih lembut pada bagian depan alis dan semakin intens ke bagian ekor, sehingga memberikan efek alis yang berdimensi dan tetap terlihat natural.", price: 4000000, unit: "Sesi", cat: "Brows" },
  { name: "Realistic Hairstroke Type 1, 2, 3", desc: "Perawatan sulam alis dengan teknik hairstroke yang membentuk guratan halus menyerupai rambut alis asli. Menghasilkan tampilan alis yang lebih natural, rapi, dan berdimensi dengan bentuk yang disesuaikan dengan karakter wajah. Tersedia pilihan teknik Type 1, 2, dan 3 sesuai hasil akhir yang diinginkan.", price: 5000000, unit: "Sesi", cat: "Brows" },
  { name: "Korean Eyeliner", desc: "Perawatan sulam eyeliner pada garis mata untuk memberikan definisi yang lebih tegas dan mempercantik tampilan mata. Membantu menciptakan kesan mata yang lebih hidup, rapi, dan terdefinisi tanpa perlu menggunakan eyeliner setiap hari.", price: 3500000, unit: "Sesi", cat: "Brows" },
  { name: "Dark Lips Correction", desc: "Perawatan koreksi pigmentasi bibir yang ditujukan untuk membantu menyamarkan tampilan warna bibir gelap atau tidak merata. Dilakukan melalui proses pigmentasi bertahap yang disesuaikan dengan kondisi dan warna dasar bibir untuk membantu menghasilkan warna bibir yang lebih merata dan segar.", price: 3500000, unit: "Sesi", cat: "Others" },
  { name: "Sakura / Velvet Flex Lips", desc: "Perawatan sulam bibir dengan teknik pigmentasi untuk membantu mempertegas warna alami bibir dan menciptakan tampilan bibir yang lebih segar, cerah, serta merata. Tersedia pilihan teknik Sakura Flex lips dan Velvet Flex dengan karakter hasil akhir yang dapat disesuaikan dengan preferensi warna dan tampilan yang diinginkan.", price: 4000000, unit: "Sesi", cat: "Others" }
];

let currentCategory = 'Semua';

function renderProducts() {
  const listContainer = document.getElementById('productList');
  const searchQuery = document.getElementById('searchInput').value.toLowerCase();

  const filteredProducts = products.filter(product => {
    const matchSearch = product.name.toLowerCase().includes(searchQuery) || product.desc.toLowerCase().includes(searchQuery);
    const matchCategory = currentCategory === 'Semua' || product.cat === currentCategory;
    return matchSearch && matchCategory;
  });

  filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

  if (filteredProducts.length === 0) {
    listContainer.innerHTML = '<div style="text-align:center; padding: 40px; grid-column: 1 / -1; color: var(--burgundy);">Perawatan tidak ditemukan. Coba kata kunci lain.</div>';
    return;
  }

  const cards = filteredProducts.map(product => {
    const formattedPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(product.price);

    // SVG Chevron
    const chevronSVG = `<svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

    // Pesan WhatsApp Otomatis
    const waMessage = encodeURIComponent(`Halo Admin ZHU, saya ingin bertanya tentang perawatan ${product.name}. Apakah ada jadwal yang tersedia?`);

    return `
      <div class="product-item">
        <button class="product-header" aria-expanded="false">
          <div class="product-name">
            ${chevronSVG}
            <span>${product.name}</span>
          </div>
          <div class="product-price">${formattedPrice} <span>/ ${product.unit}</span></div>
        </button>
        <div class="product-desc-container">
          <div class="product-desc-inner">
          <div class="product-desc">
            <p>${product.desc}</p>

            <!-- TOMBOL CTA TANYA / KONSULTASI -->
            <a href="https://wa.me/6281155504588?text=${waMessage}" target="_blank" class="btn-ask-wa">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Tanya Jadwal & Ketersediaan →
            </a>

          </div>
          </div>
        </div>
      </div>
    `;
  });

  // Dua kolom tetap: membuka satu kartu tidak memindahkan kartu ke kolom lain
  const half = Math.ceil(cards.length / 2);
  listContainer.innerHTML = [cards.slice(0, half), cards.slice(half)]
    .map(column => `<div class="product-column">${column.join('')}</div>`)
    .join('');
}

function filterProducts() {
  renderProducts();
}

function setCategory(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  btnElement.classList.add('active');
  renderProducts();
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
});

// Klik di bagian mana pun pada kartu akan membuka / menutup deskripsinya.
// Tombol di dalam kartu tetap bisa dipakai lewat keyboard (Enter / Spasi).
document.getElementById('productList').addEventListener('click', event => {
  const productItem = event.target.closest('.product-item');
  if (!productItem || event.target.closest('a')) return;

  // Jangan menutup kartu saat pengunjung sedang menyeleksi teks deskripsi
  const selection = window.getSelection();
  if (!selection.isCollapsed && event.target.closest('.product-desc')) return;

  const isExpanded = productItem.classList.toggle('active');
  productItem.querySelector('.product-header').setAttribute('aria-expanded', isExpanded);
});
