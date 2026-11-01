# JURAGANTANI

## 1. Deskripsi Proyek

JuraganTani merupakan aplikasi berbasis web yang dikembangkan untuk membantu proses pengelolaan data lahan pertanian secara digital. Aplikasi ini dirancang untuk memudahkan pengguna dalam mencatat, mengelola, memperbarui, serta memantau informasi lahan pertanian melalui antarmuka yang sederhana dan mudah digunakan.

Informasi yang dikelola meliputi nama lahan, luas lahan, jenis tanaman, dan status lahan. Dengan adanya aplikasi ini, pengelolaan data pertanian diharapkan menjadi lebih terstruktur dan efisien.

## 2. Latar Belakang

Pengelolaan data lahan pertanian merupakan salah satu aspek penting dalam kegiatan pertanian. Pencatatan data yang masih dilakukan secara manual dapat menyebabkan kesulitan dalam pencarian, pembaruan, dan pemantauan informasi lahan.

Oleh karena itu, JuraganTani dikembangkan sebagai solusi digital sederhana untuk membantu proses pengelolaan informasi lahan pertanian agar lebih praktis, terorganisasi, dan mudah diakses.

## 3. Tujuan Pengembangan

Tujuan pengembangan aplikasi JuraganTani adalah:
- Mempermudah proses pencatatan data lahan pertanian.
- Membantu pengguna dalam mengelola informasi lahan.
- Menyediakan fitur untuk menambah, melihat, mengubah, dan menghapus data.
- Mempermudah pencarian informasi berdasarkan nama lahan dan jenis tanaman.
- Menyediakan informasi lahan berdasarkan status pengelolaannya.

## 4. Fitur Aplikasi

Aplikasi JuraganTani memiliki beberapa fitur utama, yaitu:

### 4.1 Dashboard
Menampilkan informasi dan daftar data lahan pertanian yang telah tersimpan di dalam aplikasi.

### 4.2 Tambah Data Lahan
Memungkinkan pengguna menambahkan data lahan baru dengan mengisi nama lahan, luas lahan, jenis tanaman, dan status lahan.

### 4.3 Edit Data Lahan
Memungkinkan pengguna memperbarui informasi lahan yang telah tersimpan.

### 4.4 Hapus Data Lahan
Memungkinkan pengguna menghapus data lahan yang sudah tidak diperlukan.

### 4.5 Pencarian Data
Menyediakan fitur pencarian berdasarkan nama lahan dan jenis tanaman.

### 4.6 Katalog Lahan
Menampilkan informasi lahan dalam bentuk kartu agar data lebih mudah dibaca.

### 4.7 Filter Status Lahan
Memungkinkan pengguna menyaring data berdasarkan status lahan, seperti Siap Panen, Masa Tanam, dan Persiapan Lahan.

### 4.8 Validasi Formulir
Memastikan data yang dimasukkan pengguna memenuhi ketentuan sebelum disimpan.

## 5. Teknologi yang Digunakan

Teknologi yang digunakan dalam pengembangan aplikasi JuraganTani meliputi:

- **HTML5:** Digunakan untuk membangun struktur halaman aplikasi.
- **CSS3:** Digunakan untuk mengatur tampilan dan tata letak antarmuka.
- **JavaScript:** Digunakan untuk mengelola interaksi dan proses pengolahan data.
- **Local Storage:** Digunakan untuk menyimpan data pada penyimpanan lokal browser.

## 6. Struktur Proyek

Proyek JuraganTani memiliki struktur direktori sebagai berikut:

UTS/
├── assets/
│   ├── css/
│   │   ├── dashboard.css
│   │   ├── login.css
│   │   └── style.css
│   └── js/
│       ├── modules/
│       │   ├── dataService.js
│       │   ├── formValidator.js
│       │   └── uiRenderer.js
│       └── main.js
├── dashboard.html
├── index.html
├── katalog.html
└── README.md


### 7. Penjelasan Struktur Direktori

- **assets/css/**: Menyimpan file CSS yang digunakan untuk mengatur tampilan dan desain halaman aplikasi.
- **assets/js/**: Menyimpan file JavaScript utama yang mengatur proses dan interaksi aplikasi.
- **assets/js/modules/**: Menyimpan modul JavaScript yang memiliki fungsi khusus dalam pengelolaan data, validasi formulir, dan penampilan antarmuka.
- **dashboard.html**: Halaman dashboard untuk menampilkan dan mengelola informasi lahan.
- **index.html**: Halaman utama aplikasi.
- **katalog.html**: Halaman katalog untuk menampilkan informasi lahan pertanian.
- **README.md**: File dokumentasi yang berisi informasi mengenai proyek JuraganTani.

## 8. Pengembang

**Nama Proyek:** JuraganTani

**Jenis Proyek:** Aplikasi Pengelolaan Data Lahan Pertanian Berbasis Web

**Platform:** Web Application

**Penyimpanan:** Local Storage