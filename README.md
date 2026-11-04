# Sistem Manajemen Data Lahan dan Tanaman (RESTful API)
> **Proyek Ujian Tengah Semester (UTS) - Dasar Pemrograman Backend**  
> **Tema NIM Genap**

Aplikasi backend ini merupakan layanan RESTful API untuk mengelola data sektor pertanian yang mencakup pendataan pemilik (**Petani**), pemetaan area (**Lahan**), serta inventarisasi komoditas (**Tanaman**). Diberdayakan menggunakan framework **Flask** dan **MySQL** dengan menerapkan **Arsitektur Berlapis (Layered Architecture)** yang modular.

---

## Teknologi yang Digunakan
* **Bahasa Pemrograman**: Python 3.11
* **Framework Backend**: Flask (Flask Blueprint & Application Factory)
* **Database & ORM**: MySQL & SQLAlchemy ORM
* **API Testing Tool**: Thunder Client / Postman
* **Version Control**: Git & GitHub

---

## 📁 Struktur Folder Proyek
```text
BACKEND-MODULAR-APP/
│
├── app/
│   ├── __init__.py                # Application Factory & Registrasi Blueprint
│   ├── models/
│   │   └── lahan_model.py         # Skema Model SQLAlchemy (Petani, Lahan, Tanaman)
│   ├── repositories/
│   │   └── lahan_repo.py          # Layer Akses Database & Transaksi Commit/Rollback
│   ├── services/
│   │   └── lahan_service.py       # Layer Logika Bisnis & Validasi Input
│   ├── routes/
│   │   └── lahan_routes.py        # Layer Routing Flask Blueprint & Response
│   └── utils/
│       └── response_helper.py     # Helper Format JSON (success_response & error_response)
│
├── config.py                      # Konfigurasi Database URI MySQL
├── run.py                         # Berkas Utama Eksekusi Server Flask
├── requirements.txt               # Daftar Pustaka Dependensi Python
├── .gitignore                     # Daftar Berkas Abaikan Git (.venv, __pycache__)
├── db_lahan_tanaman.sql           # Skrip Pengeksporan Database MySQL
└── README.md                      # Dokumentasi Teknis Proyek