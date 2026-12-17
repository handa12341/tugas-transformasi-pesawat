# Tugas Transformasi Geometri 2D — Pesawat Sederhana (p5.js)
Nama: RAYHANDA SANJAYA | NIM: 24146103

Deskripsi: Program p5.js yang memvisualisasikan lima jenis transformasi geometri pada objek 2D pesawat sederhana dari kombinasi segitiga dan persegi panjang, dikendalikan interaktif via keyboard.

Cara Menjalankan: 1) Pastikan folder berisi index.html dan sketch.js. 2) Buka di VSCode. 3) Jalankan dengan Live Server (klik kanan index.html → Open with Live Server) atau python -m http.server 8000. 4) Buka browser ke http://localhost:8000.

Kontrol Keyboard: W = atas, S = bawah, A = kiri, D = kanan, R = rotasi, + / = = perbesar, - / _ = perkecil (min 0.25x), X = refleksi horizontal (toggle), H = shear, 0 = reset.

Cara Kerja: Program menyimpan state tx, ty (translasi), rot (rotasi), sc (skala), flip (refleksi), shear (kemiringan). Setiap frame di draw(), transformasi diterapkan berurutan: translate → rotate → scale → shear → drawPlane(). Translasi mengubah tx/ty tanpa mengubah bentuk. Rotasi menambah rot 0.045 rad tiap tekan R. Skala mengubah sc dengan batas minimum 0.25. Refleksi memakai flip = -1 pada scale() sehingga sumbu X dibalik. Shear memakai matriks horizontal shear yang memetakan (x,y) → (x + shear·y, y), dibatasi -0.7 sampai 0.7 lalu berbalik arah. drawPlane() menggambar pesawat dari primitif: badan rect(), sayap/ekor/hidung triangle(), kokpit dan jendela rect() kecil, baling-baling dua triangle() berputar. Semua primitif relatif terhadap (0,0) lokal sehingga transformasi di push()...pop() memengaruhi seluruh pesawat. Panel kiri atas menampilkan nilai transformasi real-time.

Struktur File: index.html (halaman utama + p5.js CDN + sketch.js), sketch.js (logika program), README.md (dokumentasi).