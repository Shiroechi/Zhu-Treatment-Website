# Zhu Treatment Website

Website statis ZHU Brows & House of Treatment.

Halaman HTML memakai file `.min.css` dan `.min.js`. **Jangan ubah file `.min` secara langsung**, ubah file sumbernya:

| Yang diubah | File sumber |
|---|---|
| Tampilan / warna | `style.css` |
| Daftar perawatan dan harga | `katalog.js` |
| Testimoni dan peta di beranda | `home.js` |
| Menu mobile | `menu.js` |

Setelah itu jalankan (butuh [Node.js](https://nodejs.org)):

```bash
./build.sh
```

Lalu commit file sumber beserta file `.min` yang baru. Jika langkah ini terlewat, perubahan tidak akan muncul di website.
